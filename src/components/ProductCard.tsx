import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Heart, ShoppingBag, Star } from 'lucide-react';
import type { Product } from '../types';
import { formatVND, normalizeImageUrl } from '../utils/format';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const [hovered, setHovered] = useState(false);
  const isWishlisted = wishlist.includes(product.id);

  const primaryImg = normalizeImageUrl(product.images[0] || '');
  const secondaryImg = normalizeImageUrl(product.images[1] || product.images[0] || '');
  const FALLBACK_IMAGES = [
    'https://cdn.hstatic.net/products/1000136076/ad_van_suong_hong_ung_1_7cb33e8cd3fa4f7da7a2dca9923188eb.png',
    'https://cdn.hstatic.net/products/1000136076/ad_van_suong_vang_1_c23e56cf3c5a4eb6af90e2133a9a2f3a.png',
    'https://cdn.hstatic.net/products/1000136076/ad_van_hoa_do_1_ad7e52e35c994669bda3b32a5e6f38b7.png',
    'https://cdn.hstatic.net/products/1000136076/ad_van_kieu_hong_dao_1_e13f6c0d0b98482ea945ca3ef2f0f669.png',
    'https://cdn.hstatic.net/products/1000136076/ad_van_kieu_trang_kem_1_bcc4a40685b14690b86c1bc60999a4d0.png',
    'https://cdn.hstatic.net/products/1000136076/ad_van_dinh_kem_hoa_nhieu_mau_1_90ced1f8dcb04582a0137d8defb9648a.png',
    'https://cdn.hstatic.net/products/1000136076/ad_van_suong_xanh_ngoc_nhat_1_b29b7d2caad4479385a0f834e1088989.png',
    'https://cdn.hstatic.net/products/1000136076/ad_van_hoa_tim_1_f16dfdb398ff4e3bbe4727c64b4d4a37.png',
  ];
  const hash = product.id.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const fallbackImg = FALLBACK_IMAGES[hash % FALLBACK_IMAGES.length];

  return (
    <div
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#D4AF37]/20 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/60 hover:shadow-xl"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F5EBD9]">
        <Link to={`/product/${product.id}`} className="block h-full w-full">
          <img
            src={hovered ? secondaryImg : primaryImg}
            alt={product.name}
            referrerPolicy="no-referrer"
            onError={(e) => {
              const target = e.currentTarget;
              const match = target.src.match(/drive\.google\.com\/thumbnail\?id=([a-zA-Z0-9_-]+)/);
              if (match && match[1]) {
                target.src = `https://lh3.googleusercontent.com/d/${match[1]}=w1000`;
                return;
              }
              if (target.src !== fallbackImg) target.src = fallbackImg;
            }}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </Link>

        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {product.discountPercent > 0 && (
            <span className="rounded-full bg-[#A50021] px-2.5 py-1 text-[11px] font-bold text-[#FFF8EE] shadow">
              -{product.discountPercent}%
            </span>
          )}
          {product.isLimited && (
            <span className="rounded-full bg-[#2A1810] px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[#D4AF37] uppercase">
              Giới hạn
            </span>
          )}
          {product.isNew && !product.isLimited && (
            <span className="rounded-full bg-[#D4AF37] px-2.5 py-1 text-[10px] font-bold text-[#2A1810] uppercase">
              Mới 2027
            </span>
          )}
        </div>

        {/* Wishlist button */}
        <button
          onClick={() => toggleWishlist(product.id)}
          aria-label="Yêu thích"
          className={`absolute right-3 top-3 rounded-full p-2 shadow-md transition ${
            isWishlisted
              ? 'bg-[#A50021] text-white'
              : 'bg-white/90 text-[#2A1810] hover:bg-[#A50021] hover:text-white'
          }`}
        >
          <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Quick Actions Bar */}
        <div className="absolute inset-x-3 bottom-3 flex translate-y-3 gap-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <button
            onClick={() =>
              addToCart(product, product.colors[0] || 'Đỏ ruby', product.sizes[1] || 'M', 1)
            }
            disabled={product.stock <= 0}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#A50021] px-3 py-2.5 text-xs font-semibold text-white shadow-lg transition hover:bg-[#D71920] disabled:bg-gray-400"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>{product.stock > 0 ? 'Thêm nhanh' : 'Hết hàng'}</span>
          </button>
          {onQuickView && (
            <button
              onClick={() => onQuickView(product)}
              aria-label="Xem nhanh"
              className="flex items-center justify-center rounded-full bg-white/95 p-2.5 text-[#2A1810] shadow-lg transition hover:bg-[#D4AF37]"
            >
              <Eye className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-center justify-between text-[11px] font-medium text-[#6B5344]">
            <span>{product.categoryName}</span>
            <span className="flex items-center gap-0.5 text-[#D4AF37]">
              <Star className="h-3 w-3 fill-current" />
              <span className="text-[#2A1810]">{product.rating}</span>
            </span>
          </div>
          <Link to={`/product/${product.id}`}>
            <h3 className="mt-1 font-serif text-lg font-semibold text-[#2A1810] transition group-hover:text-[#A50021]">
              {product.name}
            </h3>
          </Link>
        </div>

        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-base font-bold text-[#A50021]">
            {formatVND(product.salePrice)}
          </span>
          {product.originalPrice > product.salePrice && (
            <span className="text-xs text-[#6B5344] line-through">
              {formatVND(product.originalPrice)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
