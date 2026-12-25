import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  ShoppingBag,
  User,
  Menu,
  X,
  Heart,
  ShieldCheck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Header: React.FC = () => {
  const { cartCount, wishlist, user } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setSearchOpen(false);
    navigate(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
    setSearchQuery('');
  };

  const navLinks = [
    { label: 'Trang chủ', to: '/' },
    { label: 'Tất cả danh mục', to: '/shop' },
    { label: 'Áo dài nữ', to: '/shop?cat=ao-dai-nu' },
    { label: 'Áo dài nam', to: '/shop?cat=ao-dai-nam' },
    { label: 'Áo dài cách tân', to: '/shop?cat=ao-dai-cach-tan' },
    { label: 'Áo dài trẻ em', to: '/shop?cat=ao-dai-tre-em' },
    { label: 'Áo dài gia đình', to: '/shop?cat=ao-dai-gia-dinh' },
    { label: 'Thuê áo dài', to: '/rental' },
    { label: 'Liên hệ', to: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Announcement Bar */}
      <div className="bg-gradient-to-r from-[#A50021] via-[#D71920] to-[#A50021] px-4 py-2 text-center text-xs font-semibold tracking-[0.18em] text-[#FFF8EE]">
        <span>XUÂN 2027 – ƯU ĐÃI ĐÓN TẾT GIẢM ĐẾN 30%</span>
        <span className="mx-2 hidden text-[#D4AF37] sm:inline">•</span>
        <span className="hidden text-[#F3E5AB] sm:inline">
          MIỄN PHÍ GIAO HÀNG ĐƠN TỪ 2.000.000Đ
        </span>
      </div>

      {/* Main Navigation */}
      <div className="border-b border-[#D4AF37]/25 bg-[#FFF8EE]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-lg p-2 text-[#2A1810] hover:bg-[#F5EBD9] lg:hidden"
            aria-label="Mở menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>

          {/* Brand Logo */}
          <Link to="/" className="flex shrink-0 flex-col items-center lg:items-start">
            <span className="whitespace-nowrap font-serif text-xl font-bold tracking-[0.12em] text-[#A50021] sm:text-2xl">
              NOVA <span className="text-[#D4AF37]">ÁO DÀI</span>
            </span>
            <span className="hidden whitespace-nowrap text-[9px] font-medium tracking-[0.22em] text-[#6B5344] uppercase sm:block">
              Diện Áo Dài – Đón Xuân Sang
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-4 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className={
                  link.to === '/'
                    ? 'whitespace-nowrap rounded-full border-2 border-[#D4AF37] bg-[#A50021]/10 px-3.5 py-1.5 text-xs font-bold tracking-wide text-[#A50021] shadow-sm transition hover:bg-[#A50021] hover:text-white xl:text-sm'
                    : 'whitespace-nowrap text-xs font-semibold tracking-wide text-[#2A1810] transition hover:text-[#A50021] xl:text-sm'
                }
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">

            <button
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Tìm kiếm"
              className="rounded-full p-2 text-[#2A1810] transition hover:bg-[#F5EBD9] hover:text-[#A50021]"
            >
              <Search className="h-5 w-5" />
            </button>

            <Link
              to="/account?tab=wishlist"
              aria-label="Yêu thích"
              className="relative hidden rounded-full p-2 text-[#2A1810] transition hover:bg-[#F5EBD9] hover:text-[#A50021] sm:inline-flex"
            >
              <Heart className="h-5 w-5" />
              {wishlist.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#D4AF37] text-[10px] font-bold text-[#2A1810]">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link
              to="/account"
              aria-label="Tài khoản"
              className="flex items-center gap-1.5 rounded-full p-2 text-[#2A1810] transition hover:bg-[#F5EBD9] hover:text-[#A50021]"
            >
              <User className="h-5 w-5" />
              {user && (
                <span className="hidden max-w-[90px] truncate text-xs font-semibold md:inline">
                  {user.name}
                </span>
              )}
            </Link>

            <Link
              to="/cart"
              aria-label="Giỏ hàng"
              className="relative flex items-center gap-1.5 rounded-full bg-[#A50021] px-3.5 py-2 text-xs font-semibold text-[#FFF8EE] transition hover:bg-[#D71920]"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Giỏ hàng</span>
              <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#D4AF37] px-1 text-[11px] font-bold text-[#2A1810]">
                {cartCount}
              </span>
            </Link>

            <Link
              to="/admin"
              title="Trang quản trị Admin"
              className="hidden rounded-full border border-[#D4AF37]/50 p-2 text-[#A50021] transition hover:bg-[#D4AF37]/15 md:inline-flex"
            >
              <ShieldCheck className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="border-t border-[#D4AF37]/20 bg-[#FFF8EE] px-4 py-3">
            <form
              onSubmit={handleSearchSubmit}
              className="mx-auto flex max-w-2xl items-center gap-2"
            >
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm kiếm áo dài Hồng Đào, Gấm Hoàng Gia, lụa tơ tằm..."
                className="w-full rounded-full border border-[#D4AF37]/50 bg-white px-4 py-2 text-sm text-[#2A1810] outline-none focus:border-[#A50021]"
                autoFocus
              />
              <button
                type="submit"
                className="rounded-full bg-[#A50021] px-5 py-2 text-sm font-semibold text-white hover:bg-[#D71920]"
              >
                Tìm
              </button>
            </form>
          </div>
        )}

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-[#D4AF37]/20 bg-[#FFF8EE] px-4 py-4 lg:hidden">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-[#2A1810] hover:bg-[#F5EBD9]"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-[#A50021] hover:bg-[#F5EBD9]"
              >
                Quản trị Admin
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
