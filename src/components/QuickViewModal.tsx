import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, ShoppingBag, Sparkles } from 'lucide-react';
import type { Product } from '../types';
import { formatVND } from '../utils/format';
import { useStore } from '../context/StoreContext';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, onClose }) => {
  const { addToCart } = useStore();
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || '');
  const [selectedSize, setSelectedSize] = useState(product?.sizes[1] || 'M');

  if (!product) return null;

  const activeColor = selectedColor || product.colors[0] || 'Đỏ ruby';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="relative grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-[#FFF8EE] shadow-2xl md:grid-cols-2">
        <button
          onClick={onClose}
          aria-label="Đóng"
          className="absolute right-4 top-4 z-10 rounded-full bg-white/90 p-2 text-[#2A1810] shadow hover:bg-[#A50021] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="aspect-[3/4] bg-[#F5EBD9]">
          <img
            src={product.images[0]}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-between p-6">
          <div>
            <span className="inline-flex items-center gap-1 text-xs font-semibold tracking-widest text-[#A50021] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
              {product.categoryName}
            </span>
            <h3 className="mt-1 font-serif text-2xl font-bold text-[#2A1810]">
              {product.name}
            </h3>
            <p className="mt-1 text-xs text-[#6B5344]">SKU: {product.sku}</p>

            <div className="mt-3 flex items-baseline gap-3">
              <span className="text-2xl font-bold text-[#A50021]">
                {formatVND(product.salePrice)}
              </span>
              {product.originalPrice > product.salePrice && (
                <span className="text-sm text-[#6B5344] line-through">
                  {formatVND(product.originalPrice)}
                </span>
              )}
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#6B5344]">
              {product.description}
            </p>

            {/* Color */}
            <div className="mt-4">
              <p className="text-xs font-semibold text-[#2A1810]">Màu sắc: {activeColor}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c}
                    onClick={() => setSelectedColor(c)}
                    className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                      activeColor === c
                        ? 'border-[#A50021] bg-[#A50021] text-white'
                        : 'border-[#D4AF37]/40 bg-white text-[#2A1810]'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Size */}
            <div className="mt-4">
              <p className="text-xs font-semibold text-[#2A1810]">Kích thước: {selectedSize}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`h-8 w-10 rounded-lg border text-xs font-semibold transition ${
                      selectedSize === s
                        ? 'border-[#A50021] bg-[#A50021] text-white'
                        : 'border-[#D4AF37]/40 bg-white text-[#2A1810]'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2.5">
            <button
              onClick={() => {
                addToCart(product, activeColor, selectedSize, 1);
                onClose();
              }}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#A50021] py-3 text-sm font-semibold text-white transition hover:bg-[#D71920]"
            >
              <ShoppingBag className="h-4 w-4" />
              THÊM VÀO GIỎ HÀNG
            </button>
            <Link
              to={`/product/${product.id}`}
              onClick={onClose}
              className="text-center text-xs font-semibold text-[#A50021] underline-offset-4 hover:underline"
            >
              Xem chi tiết sản phẩm →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
