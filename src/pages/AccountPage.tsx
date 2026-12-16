import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { User, Package, Heart, LogOut, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatDateVN, formatVND } from '../utils/format';
import { ProductCard } from '../components/ProductCard';

export const AccountPage: React.FC = () => {
  const {
    user,
    login,
    register,
    resetPassword,
    logout,
    updateProfile,
    orders,
    cancelOrder,
    products,
    wishlist,
  } = useStore();
  const [searchParams] = useSearchParams();
  const [tab, setTab] = useState<'profile' | 'orders' | 'wishlist'>(
    (searchParams.get('tab') as 'profile' | 'orders' | 'wishlist') || 'profile'
  );
  const [authMode, setAuthMode] = useState<'login' | 'register' | 'forgot'>('login');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');

  const wishlistedProducts = products.filter((p) => wishlist.includes(p.id));
  const myOrders = user
    ? orders.filter((o) => o.userId === user.id || o.email === user.email)
    : [];

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (authMode === 'login') {
      await login(email, password);
    } else if (authMode === 'register') {
      await register(name, email, password, phone);
    } else {
      const ok = await resetPassword(email);
      if (ok) setAuthMode('login');
    }
  };

  if (!user) {
    return (
      <div className="mx-auto max-w-md px-4 py-14">
        <div className="rounded-3xl border border-[#D4AF37]/35 bg-white p-8 shadow-lg">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-[0.25em] text-[#A50021] uppercase">
              NOVA ÁO DÀI
            </p>
            <h1 className="mt-1 font-serif text-3xl font-bold text-[#2A1810]">
              {authMode === 'login'
                ? 'Đăng Nhập'
                : authMode === 'register'
                ? 'Đăng Ký Tài Khoản'
                : 'Quên Mật Khẩu'}
            </h1>
          </div>

          <form onSubmit={handleAuth} className="mt-6 space-y-4">
            {authMode === 'register' && (
              <>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Họ và tên"
                  className="w-full rounded-xl border border-[#D4AF37]/40 px-4 py-2.5 text-sm outline-none focus:border-[#A50021]"
                />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Số điện thoại"
                  className="w-full rounded-xl border border-[#D4AF37]/40 px-4 py-2.5 text-sm outline-none focus:border-[#A50021]"
                />
              </>
            )}
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="w-full rounded-xl border border-[#D4AF37]/40 px-4 py-2.5 text-sm outline-none focus:border-[#A50021]"
            />
            {authMode !== 'forgot' && (
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Mật khẩu"
                className="w-full rounded-xl border border-[#D4AF37]/40 px-4 py-2.5 text-sm outline-none focus:border-[#A50021]"
              />
            )}
            <button
              type="submit"
              className="w-full rounded-full bg-[#A50021] py-3 text-sm font-bold text-white transition hover:bg-[#D71920]"
            >
              {authMode === 'login'
                ? 'ĐĂNG NHẬP'
                : authMode === 'register'
                ? 'ĐĂNG KÝ'
                : 'GỬI YÊU CẦU'}
            </button>
          </form>

          <div className="mt-5 flex justify-between text-xs text-[#A50021]">
            <button
              onClick={() =>
                setAuthMode(authMode === 'login' ? 'register' : 'login')
              }
              className="hover:underline"
            >
              {authMode === 'login' ? 'Chưa có tài khoản? Đăng ký' : 'Đã có tài khoản? Đăng nhập'}
            </button>
            {authMode === 'login' && (
              <button onClick={() => setAuthMode('forgot')} className="hover:underline">
                Quên mật khẩu?
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D4AF37]/30 pb-6">
        <div>
          <h1 className="font-serif text-3xl font-bold text-[#2A1810]">
            Xin chào, {user.name}
          </h1>
          <p className="text-sm text-[#6B5344]">{user.email}</p>
        </div>
        <div className="flex items-center gap-3">
          {user.role === 'admin' && (
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#2A1810] px-4 py-2 text-xs font-semibold text-[#D4AF37]"
            >
              <ShieldCheck className="h-4 w-4" /> Trang Admin
            </Link>
          )}
          <button
            onClick={logout}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#A50021]/40 px-4 py-2 text-xs font-semibold text-[#A50021] hover:bg-[#A50021] hover:text-white"
          >
            <LogOut className="h-4 w-4" /> Đăng xuất
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex gap-2">
        <button
          onClick={() => setTab('profile')}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-bold transition ${
            tab === 'profile' ? 'bg-[#A50021] text-white' : 'bg-white text-[#2A1810]'
          }`}
        >
          <User className="h-4 w-4" /> Thông tin cá nhân
        </button>
        <button
          onClick={() => setTab('orders')}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-bold transition ${
            tab === 'orders' ? 'bg-[#A50021] text-white' : 'bg-white text-[#2A1810]'
          }`}
        >
          <Package className="h-4 w-4" /> Đơn hàng ({myOrders.length})
        </button>
        <button
          onClick={() => setTab('wishlist')}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-bold transition ${
            tab === 'wishlist' ? 'bg-[#A50021] text-white' : 'bg-white text-[#2A1810]'
          }`}
        >
          <Heart className="h-4 w-4" /> Yêu thích ({wishlistedProducts.length})
        </button>
      </div>

      <div className="mt-8">
        {tab === 'profile' && (
          <div className="max-w-xl rounded-2xl border border-[#D4AF37]/30 bg-white p-6">
            <h2 className="font-serif text-xl font-bold text-[#2A1810]">
              Cập Nhật Thông Tin
            </h2>
            <div className="mt-4 space-y-4">
              <div>
                <label className="text-xs font-semibold">Họ tên</label>
                <input
                  type="text"
                  defaultValue={user.name}
                  onBlur={(e) => updateProfile({ name: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#D4AF37]/40 px-4 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-semibold">Số điện thoại</label>
                <input
                  type="tel"
                  defaultValue={user.phone || ''}
                  onBlur={(e) => updateProfile({ phone: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#D4AF37]/40 px-4 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-semibold">Địa chỉ mặc định</label>
                <input
                  type="text"
                  defaultValue={user.address || ''}
                  onBlur={(e) => updateProfile({ address: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#D4AF37]/40 px-4 py-2 text-sm"
                />
              </div>
            </div>
          </div>
        )}

        {tab === 'orders' && (
          <div className="space-y-4">
            {myOrders.length === 0 ? (
              <p className="text-sm text-[#6B5344]">Bạn chưa có đơn hàng nào.</p>
            ) : (
              myOrders.map((o) => (
                <div
                  key={o.id}
                  className="rounded-2xl border border-[#D4AF37]/30 bg-white p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F5EBD9] pb-3">
                    <div>
                      <span className="font-mono text-sm font-bold text-[#A50021]">
                        {o.orderCode}
                      </span>
                      <span className="ml-3 text-xs text-[#6B5344]">
                        {formatDateVN(o.createdAt)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-[#FFF8EE] px-3 py-1 text-xs font-bold text-[#A50021] uppercase">
                        {o.status}
                      </span>
                      {(o.status === 'pending' || o.status === 'confirmed') && (
                        <button
                          onClick={() => cancelOrder(o.id)}
                          className="rounded-full border border-red-300 px-3 py-1 text-xs font-semibold text-red-600 hover:bg-red-50"
                        >
                          Hủy đơn
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-sm">
                    <span>{o.items.length} sản phẩm</span>
                    <span className="font-bold text-[#A50021]">
                      Tổng: {formatVND(o.total)}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {tab === 'wishlist' && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {wishlistedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
