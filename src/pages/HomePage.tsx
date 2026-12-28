import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Sparkles,
  Star,
  Copy,
  Check,
  Flame,
  Crown,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { QuickViewModal } from '../components/QuickViewModal';
import type { Product } from '../types';

export const HomePage: React.FC = () => {
  const { products, categories, coupons, reviews, banners, lookbookImages, showToast } =
    useStore();
  const heroBanner = banners[0];
  const heroSlides = [
    heroBanner?.image ||
      'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=1800&q=85',
    'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=1800&q=85',
    'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1800&q=85',
  ];
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const aoDaiNu = products.filter((p) => p.category === 'ao-dai-nu').slice(0, 4);
  const aoDaiNam = products.filter((p) => p.category === 'ao-dai-nam').slice(0, 2);
  const aoDaiGiaDinh = products.filter((p) => p.category === 'ao-dai-gia-dinh').slice(0, 2);
  const aoDaiCachTan = products.filter((p) => p.category === 'ao-dai-cach-tan').slice(0, 4);
  const bestsellers = products.filter((p) => p.bestseller).slice(0, 4);
  const newest = products.filter((p) => p.isNew).slice(0, 4);
  const limited = products.filter((p) => p.isLimited).slice(0, 4);

  const handleCopyCoupon = (code: string) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    showToast(`Đã sao chép mã ${code}`, 'success');
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    showToast('Đăng ký nhận ưu đãi Tết 2027 thành công!', 'success');
    setNewsletterEmail('');
  };

  const triggerFireworks = () => {
    window.dispatchEvent(new Event('nova-firework'));
    showToast('Chúc Mừng Năm Mới 2027 – Vạn Sự Như Ý!', 'success');
  };

  return (
    <div className="overflow-x-hidden">
      {/* HERO BANNER */}
      <section className="relative flex min-h-[82vh] items-center justify-center overflow-hidden bg-[#2A1810] text-[#FFF8EE]">
        <AnimatePresence mode="wait">
          <motion.img
            key={heroSlides[slideIndex]}
            src={heroSlides[slideIndex]}
            alt="NOVA ÁO DÀI Tết 2027"
            referrerPolicy="no-referrer"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.6, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: 'easeInOut' }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-[#3B0A14]/85 via-[#A50021]/30 to-[#2A1810]/45" />

        {/* Carousel Controls */}
        <button
          onClick={() =>
            setSlideIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
          }
          aria-label="Banner trước"
          className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full border border-[#D4AF37]/50 bg-black/35 p-2.5 text-[#D4AF37] backdrop-blur-sm transition hover:bg-[#D4AF37] hover:text-[#2A1810] sm:left-6"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={() => setSlideIndex((prev) => (prev + 1) % heroSlides.length)}
          aria-label="Banner tiếp theo"
          className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full border border-[#D4AF37]/50 bg-black/35 p-2.5 text-[#D4AF37] backdrop-blur-sm transition hover:bg-[#D4AF37] hover:text-[#2A1810] sm:right-6"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Carousel Dots */}
        <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setSlideIndex(idx)}
              aria-label={`Chuyển banner ${idx + 1}`}
              className={`h-2 rounded-full transition-all ${
                slideIndex === idx ? 'w-8 bg-[#D4AF37]' : 'w-2 bg-white/45 hover:bg-white'
              }`}
            />
          ))}
        </div>

        {/* Swaying Luxury Lanterns Left & Right */}
        <div className="pointer-events-none absolute left-4 top-0 z-20 hidden animate-lantern md:block lg:left-14">
          <div className="mx-auto h-16 w-0.5 bg-gradient-to-b from-[#D4AF37] to-[#F3E5AB]" />
          <div className="mx-auto h-2.5 w-8 rounded-t-md border border-[#D4AF37] bg-[#2A1810]" />
          <div className="relative flex h-24 w-16 flex-col items-center justify-center rounded-full border-2 border-[#D4AF37] bg-gradient-to-b from-[#D71920] via-[#A50021] to-[#7A0018] shadow-[0_0_35px_rgba(212,175,55,0.65)]">
            <div className="absolute inset-1.5 rounded-full border border-[#D4AF37]/45" />
            <span className="font-serif text-sm font-bold tracking-widest text-[#F3E5AB] drop-shadow">
              XUÂN
            </span>
          </div>
          <div className="mx-auto h-2 w-8 rounded-b-md border border-[#D4AF37] bg-[#2A1810]" />
          <div className="mx-auto flex justify-center gap-1 pt-0.5">
            <span className="h-10 w-0.5 bg-gradient-to-b from-[#D4AF37] to-transparent" />
            <span className="h-12 w-0.5 bg-gradient-to-b from-[#F3E5AB] to-transparent" />
            <span className="h-10 w-0.5 bg-gradient-to-b from-[#D4AF37] to-transparent" />
          </div>
        </div>

        <div className="pointer-events-none absolute right-4 top-0 z-20 hidden animate-lantern-delay md:block lg:right-14">
          <div className="mx-auto h-16 w-0.5 bg-gradient-to-b from-[#D4AF37] to-[#F3E5AB]" />
          <div className="mx-auto h-2.5 w-8 rounded-t-md border border-[#D4AF37] bg-[#2A1810]" />
          <div className="relative flex h-24 w-16 flex-col items-center justify-center rounded-full border-2 border-[#D4AF37] bg-gradient-to-b from-[#D71920] via-[#A50021] to-[#7A0018] shadow-[0_0_35px_rgba(212,175,55,0.65)]">
            <div className="absolute inset-1.5 rounded-full border border-[#D4AF37]/45" />
            <span className="font-serif text-sm font-bold tracking-widest text-[#F3E5AB] drop-shadow">
              2027
            </span>
          </div>
          <div className="mx-auto h-2 w-8 rounded-b-md border border-[#D4AF37] bg-[#2A1810]" />
          <div className="mx-auto flex justify-center gap-1 pt-0.5">
            <span className="h-10 w-0.5 bg-gradient-to-b from-[#D4AF37] to-transparent" />
            <span className="h-12 w-0.5 bg-gradient-to-b from-[#F3E5AB] to-transparent" />
            <span className="h-10 w-0.5 bg-gradient-to-b from-[#D4AF37] to-transparent" />
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-4 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/70 bg-[#2A1810]/70 px-5 py-2 text-xs font-bold tracking-[0.22em] text-[#F3E5AB] uppercase shadow-lg backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
              CHÚC MỪNG NĂM MỚI – AN KHANG THỊNH VƯỢNG
            </span>

            <h1 className="mt-6 font-serif text-4xl font-bold leading-tight tracking-wide text-white sm:text-6xl lg:text-7xl">
              {heroBanner?.title ? (
                heroBanner.title
              ) : (
                <>
                  XUÂN GÕ CỬA
                  <span className="gold-shimmer-text mt-2 block">SẮC ÁO VIỆT RẠNG NGỜI</span>
                </>
              )}
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#FFF8EE]/90 sm:text-lg">
              {heroBanner?.subtitle ||
                'Khơi dậy vẻ đẹp truyền thống, tỏa sáng phong cách riêng trong mùa xuân mới.'}
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/shop"
                className="rounded-full bg-[#D4AF37] px-8 py-3.5 text-sm font-bold tracking-wider text-[#2A1810] shadow-xl transition hover:bg-[#F3E5AB]"
              >
                KHÁM PHÁ BỘ SƯU TẬP
              </Link>
              <Link
                to="/shop?promo=true"
                className="rounded-full border-2 border-[#FFF8EE] bg-[#A50021]/80 px-8 py-3.5 text-sm font-bold tracking-wider text-white backdrop-blur-sm transition hover:bg-[#D71920]"
              >
                MUA SẮM NGAY
              </Link>
              <button
                onClick={triggerFireworks}
                className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/60 bg-black/35 px-5 py-3.5 text-xs font-semibold text-[#D4AF37] backdrop-blur-sm transition hover:bg-[#D4AF37]/20"
              >
                <Sparkles className="h-4 w-4" />
                Chúc Mừng Năm Mới
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 1. BỘ SƯU TẬP TẾT 2027 */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.25em] text-[#A50021] uppercase">
            Bộ Sưu Tập Tết 2027
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-[#2A1810] sm:text-4xl">
            Tinh Hoa Di Sản Việt
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/shop?cat=${cat.slug}`}
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-[#D4AF37]/30 bg-[#2A1810]"
            >
              <img
                src={cat.image}
                alt={cat.name}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  const target = e.currentTarget;
                  const fb =
                    'https://cdn.hstatic.net/products/1000136076/ad_van_suong_hong_ung_1_7cb33e8cd3fa4f7da7a2dca9923188eb.png';
                  if (target.src !== fb) target.src = fb;
                }}
                className="h-full w-full object-cover opacity-85 transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1F110B] via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-[#FFF8EE]">
                <h3 className="font-serif text-xl font-bold">{cat.name}</h3>
                <p className="mt-1 line-clamp-2 text-xs text-[#FFF8EE]/75">{cat.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 2. ÁO DÀI NỮ */}
      <section className="bg-[#F5EBD9]/55 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.25em] text-[#A50021] uppercase">
                Nét Duyên Xuân Thì
              </p>
              <h2 className="mt-1 font-serif text-3xl font-bold text-[#2A1810] sm:text-4xl">
                Áo Dài Nữ Cao Cấp
              </h2>
            </div>
            <Link
              to="/shop?cat=ao-dai-nu"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A50021] hover:underline"
            >
              Xem tất cả <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {aoDaiNu.map((p) => (
              <ProductCard key={p.id} product={p} onQuickView={setQuickViewProduct} />
            ))}
          </div>
        </div>
      </section>

      {/* 3 & 4. ÁO DÀI NAM & GIA ĐÌNH (Asymmetric Split) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          {/* Áo dài nam */}
          <div className="rounded-3xl border border-[#D4AF37]/30 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold tracking-widest text-[#A50021] uppercase">
                  Phong Thái Quý Ông
                </p>
                <h2 className="mt-1 font-serif text-2xl font-bold text-[#2A1810]">
                  Áo Dài Nam
                </h2>
              </div>
              <Link
                to="/shop?cat=ao-dai-nam"
                className="text-xs font-semibold text-[#A50021] hover:underline"
              >
                Xem thêm →
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {aoDaiNam.map((p) => (
                <ProductCard key={p.id} product={p} onQuickView={setQuickViewProduct} />
              ))}
            </div>
          </div>

          {/* Áo dài gia đình */}
          <div className="rounded-3xl border border-[#D4AF37]/30 bg-gradient-to-br from-[#FFF8EE] to-[#F5EBD9] p-6 shadow-sm sm:p-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold tracking-widest text-[#A50021] uppercase">
                  Tết Đoàn Viên
                </p>
                <h2 className="mt-1 font-serif text-2xl font-bold text-[#2A1810]">
                  Áo Dài Gia Đình
                </h2>
              </div>
              <Link
                to="/shop?cat=ao-dai-gia-dinh"
                className="text-xs font-semibold text-[#A50021] hover:underline"
              >
                Xem thêm →
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {aoDaiGiaDinh.map((p) => (
                <ProductCard key={p.id} product={p} onQuickView={setQuickViewProduct} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. ÁO DÀI CÁCH TÂN */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.25em] text-[#A50021] uppercase">
              Hiện Đại & Thanh Lịch
            </p>
            <h2 className="mt-1 font-serif text-3xl font-bold text-[#2A1810]">
              Áo Dài Cách Tân
            </h2>
          </div>
          <Link
            to="/shop?cat=ao-dai-cach-tan"
            className="text-sm font-semibold text-[#A50021] hover:underline"
          >
            Khám phá →
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {aoDaiCachTan.map((p) => (
            <ProductCard key={p.id} product={p} onQuickView={setQuickViewProduct} />
          ))}
        </div>
      </section>

      {/* 6. SẢN PHẨM BÁN CHẠY */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-[#A50021]">
            <Flame className="h-5 w-5" />
            <span className="text-xs font-bold tracking-[0.25em] uppercase">
              Được Yêu Thích Nhất
            </span>
          </div>
          <h2 className="mt-1 font-serif text-3xl font-bold text-[#2A1810]">
            Sản Phẩm Bán Chạy
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {bestsellers.map((p) => (
              <ProductCard key={p.id} product={p} onQuickView={setQuickViewProduct} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. SẢN PHẨM MỚI NHẤT */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.25em] text-[#A50021] uppercase">
            New Arrivals 2027
          </p>
          <h2 className="mt-1 font-serif text-3xl font-bold text-[#2A1810]">
            Sản Phẩm Mới Nhất
          </h2>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {newest.map((p) => (
            <ProductCard key={p.id} product={p} onQuickView={setQuickViewProduct} />
          ))}
        </div>
      </section>

      {/* 8. BỘ SƯU TẬP GIỚI HẠN (Luxury Dark Ruby Section) */}
      <section className="bg-gradient-to-b from-[#2A1810] to-[#1F110B] py-16 text-[#FFF8EE]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.25em] text-[#D4AF37] uppercase">
                <Crown className="h-4 w-4" />
                Limited Edition 2027
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-white sm:text-4xl">
                Bộ Sưu Tập Giới Hạn
              </h2>
            </div>
            <Link
              to="/shop"
              className="rounded-full border border-[#D4AF37] px-5 py-2 text-xs font-semibold text-[#D4AF37] transition hover:bg-[#D4AF37] hover:text-[#2A1810]"
            >
              Xem toàn bộ
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {limited.map((p) => (
              <ProductCard key={p.id} product={p} onQuickView={setQuickViewProduct} />
            ))}
          </div>
        </div>
      </section>

      {/* 9. CHƯƠNG TRÌNH KHUYẾN MÃI */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#D4AF37]/40 bg-gradient-to-r from-[#A50021] via-[#8A001B] to-[#A50021] p-8 text-[#FFF8EE] shadow-xl sm:p-12">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-[0.25em] text-[#D4AF37] uppercase">
              Lì Xì Đầu Xuân
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold sm:text-4xl">
              Mã Ưu Đãi Độc Quyền Tết 2027
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {coupons.filter((c) => c.active).map((c) => (
              <div
                key={c.id}
                className="flex flex-col justify-between rounded-2xl border border-[#D4AF37]/50 bg-[#2A1810]/50 p-5 backdrop-blur-sm"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-lg font-bold text-[#D4AF37]">
                      {c.code}
                    </span>
                    <span className="rounded-full bg-[#D4AF37] px-2.5 py-0.5 text-xs font-bold text-[#2A1810]">
                      -{c.discountPercent}%
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#FFF8EE]/80">
                    {c.description}
                  </p>
                </div>
                <button
                  onClick={() => handleCopyCoupon(c.code)}
                  className="mt-4 flex items-center justify-center gap-1.5 rounded-full border border-[#D4AF37]/60 py-2 text-xs font-semibold text-[#D4AF37] transition hover:bg-[#D4AF37] hover:text-[#2A1810]"
                >
                  {copiedCode === c.code ? (
                    <>
                      <Check className="h-3.5 w-3.5" /> Đã sao chép
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> Sao chép mã
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. LOOKBOOK THỜI TRANG */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.25em] text-[#A50021] uppercase">
            Editorial Lookbook
          </p>
          <h2 className="mt-1 font-serif text-3xl font-bold text-[#2A1810]">
            Khoảnh Khắc Xuân 2027
          </h2>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {lookbookImages.map((src, i) => {
            const lookbookFallbacks = [
              'https://cdn.hstatic.net/products/1000136076/ad_van_suong_hong_ung_1_7cb33e8cd3fa4f7da7a2dca9923188eb.png',
              'https://cdn.hstatic.net/products/1000136076/ad_van_suong_vang_1_c23e56cf3c5a4eb6af90e2133a9a2f3a.png',
              'https://cdn.hstatic.net/products/1000136076/ad_van_hoa_do_1_ad7e52e35c994669bda3b32a5e6f38b7.png',
              'https://cdn.hstatic.net/products/1000136076/ad_van_kieu_trang_kem_1_bcc4a40685b14690b86c1bc60999a4d0.png',
            ];
            return (
              <div
                key={i}
                className="group aspect-[3/4] overflow-hidden rounded-2xl border border-[#D4AF37]/25"
              >
                <img
                  src={src}
                  alt={`Lookbook ${i + 1}`}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const target = e.currentTarget;
                    const fb = lookbookFallbacks[i % lookbookFallbacks.length];
                    if (target.src !== fb) target.src = fb;
                  }}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            );
          })}
        </div>
      </section>

      {/* 11. KHÁCH HÀNG ĐÁNH GIÁ */}
      <section className="bg-[#F5EBD9]/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-[0.25em] text-[#A50021] uppercase">
              Cảm Nhận Khách Hàng
            </p>
            <h2 className="mt-1 font-serif text-3xl font-bold text-[#2A1810]">
              Khách Hàng Nói Về NOVA ÁO DÀI
            </h2>
          </div>
          <div className="mt-10 overflow-hidden">
            <motion.div
              className="flex gap-6"
              animate={{ x: ['0%', '-50%'] }}
              transition={{ repeat: Infinity, duration: 32, ease: 'linear' }}
            >
              {[
                ...reviews.filter((r) => r.approved),
                ...reviews.filter((r) => r.approved),
              ].map((r, idx) => (
                <div
                  key={`${r.id}-${idx}`}
                  className="w-80 shrink-0 rounded-2xl border border-[#D4AF37]/30 bg-white p-6 shadow-sm sm:w-96"
                >
                  <div className="flex gap-1 text-[#D4AF37]">
                    {Array.from({ length: r.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm italic leading-relaxed text-[#2A1810]">
                    "{r.comment}"
                  </p>
                  <div className="mt-4 border-t border-[#F5EBD9] pt-3">
                    <p className="text-sm font-bold text-[#A50021]">{r.userName}</p>
                    <p className="text-xs text-[#6B5344]">Đã mua: {r.productName}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 12. NEWSLETTER */}
      <section className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
        <h2 className="font-serif text-3xl font-bold text-[#2A1810]">
          Đăng Ký Nhận Ưu Đãi Xuân 2027
        </h2>
        <p className="mt-2 text-sm text-[#6B5344]">
          Nhận thông báo sớm nhất về bộ sưu tập giới hạn và voucher giảm 15% cho đơn hàng đầu tiên.
        </p>
        <form
          onSubmit={handleNewsletter}
          className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row"
        >
          <input
            type="email"
            required
            value={newsletterEmail}
            onChange={(e) => setNewsletterEmail(e.target.value)}
            placeholder="Nhập email của bạn..."
            className="flex-1 rounded-full border border-[#D4AF37]/50 bg-white px-5 py-3 text-sm outline-none focus:border-[#A50021]"
          />
          <button
            type="submit"
            className="rounded-full bg-[#A50021] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#D71920]"
          >
            ĐĂNG KÝ
          </button>
        </form>
      </section>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
};
