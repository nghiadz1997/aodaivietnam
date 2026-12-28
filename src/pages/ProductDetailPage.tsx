import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ShoppingBag,
  Heart,
  Truck,
  RefreshCw,
  ShieldCheck,
  Star,
  Ruler,
  Minus,
  Plus,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatVND, normalizeImageUrl } from '../utils/format';
import { ProductCard } from '../components/ProductCard';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products, addToCart, toggleWishlist, wishlist, reviews, addReview, user } =
    useStore();

  const product = products.find((p) => p.id === id) || products[0];
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || 'Đỏ ruby');
  const [selectedSize, setSelectedSize] = useState('M');
  const [dadSize, setDadSize] = useState('L');
  const [momSize, setMomSize] = useState('M');
  const [boySize, setBoySize] = useState('4-5T');
  const [girlSize, setGirlSize] = useState('Không chọn');
  const [familyOption, setFamilyOption] = useState<'combo' | 'single'>('combo');
  const isFamily = product.category === 'ao-dai-gia-dinh';
  const effectivePrice =
    isFamily && familyOption === 'single'
      ? Math.round(product.salePrice * 0.45)
      : product.salePrice;
  const effectiveSize = isFamily
    ? `${familyOption === 'single' ? 'Mua lẻ 1 bộ' : 'Combo Gia Đình'} (${
        familyOption === 'single'
          ? `Bố: ${dadSize}`
          : `Bố: ${dadSize} | Mẹ: ${momSize}${boySize !== 'Không chọn' ? ` | Bé trai: ${boySize}` : ''}${girlSize !== 'Không chọn' ? ` | Bé gái: ${girlSize}` : ''}`
      })`
    : selectedSize;
  const [quantity, setQuantity] = useState(1);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewRating, setReviewRating] = useState(5);

  const isWishlisted = wishlist.includes(product.id);
  const productReviews = reviews.filter((r) => r.productId === product.id && r.approved);
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleBuyNow = () => {
    addToCart({ ...product, salePrice: effectivePrice }, selectedColor, effectiveSize, quantity);
    navigate('/checkout');
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;
    addReview({
      productId: product.id,
      productName: product.name,
      userName: user?.name || 'Khách hàng NOVA',
      rating: reviewRating,
      comment: reviewComment.trim(),
    });
    setReviewComment('');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav className="mb-6 text-xs text-[#6B5344]">
        <Link to="/" className="hover:text-[#A50021]">
          Trang chủ
        </Link>{' '}
        /{' '}
        <Link to={`/shop?cat=${product.category}`} className="hover:text-[#A50021]">
          {product.categoryName}
        </Link>{' '}
        / <span className="font-semibold text-[#2A1810]">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        {/* Gallery */}
        <div className="space-y-4">
          <div className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-[#D4AF37]/30 bg-[#F5EBD9]">
            <img
              src={normalizeImageUrl(product.images[selectedImage] || product.images[0] || '')}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>
          <div className="flex gap-3">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImage(idx)}
                className={`h-24 w-20 overflow-hidden rounded-xl border-2 transition ${
                  selectedImage === idx ? 'border-[#A50021]' : 'border-transparent opacity-70'
                }`}
              >
                <img src={img} alt="" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-[#A50021] uppercase">
            {product.categoryName} • SKU: {product.sku}
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold text-[#2A1810] sm:text-4xl">
            {product.name}
          </h1>

          <div className="mt-3 flex items-center gap-3">
            <div className="flex items-center gap-1 text-[#D4AF37]">
              <Star className="h-4 w-4 fill-current" />
              <span className="text-sm font-bold text-[#2A1810]">{product.rating}</span>
            </div>
            <span className="text-xs text-[#6B5344]">
              ({product.reviewCount} đánh giá)
            </span>
            <span className="text-xs font-semibold text-emerald-700">
              • Còn {product.stock} sản phẩm
            </span>
          </div>

          <div className="mt-5 flex items-baseline gap-4">
            <span className="text-3xl font-bold text-[#A50021]">
              {formatVND(effectivePrice)}
            </span>
            {product.originalPrice > product.salePrice && (
              <>
                <span className="text-lg text-[#6B5344] line-through">
                  {formatVND(product.originalPrice)}
                </span>
                <span className="rounded-full bg-[#A50021] px-2.5 py-0.5 text-xs font-bold text-white">
                  -{product.discountPercent}%
                </span>
              </>
            )}
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[#2A1810]/85">
            {product.description}
          </p>

          <div className="mt-4 rounded-xl bg-[#F5EBD9]/60 p-3 text-xs text-[#2A1810]">
            <strong>Chất liệu:</strong> {product.material}
          </div>

          {/* Color */}
          <div className="mt-6">
            <p className="text-xs font-semibold text-[#2A1810]">
              Màu sắc: <span className="text-[#A50021]">{selectedColor}</span>
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.colors.map((c) => (
                <button
                  key={c}
                  onClick={() => setSelectedColor(c)}
                  className={`rounded-full border px-4 py-1.5 text-xs font-medium transition ${
                    selectedColor === c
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
          <div className="mt-6">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-[#2A1810]">
                Kích thước: <span className="text-[#A50021]">{effectiveSize}</span>
              </p>
              <button
                onClick={() => setShowSizeGuide(!showSizeGuide)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#A50021] hover:underline"
              >
                <Ruler className="h-3.5 w-3.5" /> Bảng hướng dẫn chọn size
              </button>
            </div>

            {isFamily ? (
              <div className="mt-3 space-y-3">
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setFamilyOption('single')}
                    className={`rounded-xl border px-3 py-2 font-semibold transition ${
                      familyOption === 'single'
                        ? 'border-[#A50021] bg-[#A50021] text-white'
                        : 'border-[#D4AF37]/40 bg-white text-[#2A1810]'
                    }`}
                  >
                    Mua lẻ 1 bộ ({formatVND(Math.round(product.salePrice * 0.45))})
                  </button>
                  <button
                    type="button"
                    onClick={() => setFamilyOption('combo')}
                    className={`rounded-xl border px-3 py-2 font-semibold transition ${
                      familyOption === 'combo'
                        ? 'border-[#A50021] bg-[#A50021] text-white'
                        : 'border-[#D4AF37]/40 bg-white text-[#2A1810]'
                    }`}
                  >
                    Combo Gia Đình ({formatVND(product.salePrice)})
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-3 rounded-xl border border-[#D4AF37]/30 bg-white p-3.5 text-xs">
                <div>
                  <label className="font-semibold text-[#2A1810]">Size Bố</label>
                  <select
                    value={dadSize}
                    onChange={(e) => setDadSize(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#D4AF37]/40 px-2.5 py-1.5"
                  >
                    {['M', 'L', 'XL', 'XXL'].map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-semibold text-[#2A1810]">Size Mẹ</label>
                  <select
                    value={momSize}
                    onChange={(e) => setMomSize(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#D4AF37]/40 px-2.5 py-1.5"
                  >
                    {['S', 'M', 'L', 'XL'].map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-semibold text-[#2A1810]">Size Bé Trai</label>
                  <select
                    value={boySize}
                    onChange={(e) => setBoySize(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#D4AF37]/40 px-2.5 py-1.5"
                  >
                    {['Không chọn', '2-3T', '4-5T', '6-7T', '8-10T'].map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-semibold text-[#2A1810]">Size Bé Gái</label>
                  <select
                    value={girlSize}
                    onChange={(e) => setGirlSize(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#D4AF37]/40 px-2.5 py-1.5"
                  >
                    {['Không chọn', '2-3T', '4-5T', '6-7T', '8-10T'].map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>
              </div>
            ) : (
              <div className="mt-2 flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`h-10 w-12 rounded-xl border text-xs font-bold transition ${
                      selectedSize === s
                        ? 'border-[#A50021] bg-[#A50021] text-white'
                        : 'border-[#D4AF37]/40 bg-white text-[#2A1810]'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
            {showSizeGuide && (
              <div className="mt-3 rounded-xl border border-[#D4AF37]/40 bg-white p-4 text-xs">
                <p className="font-bold text-[#A50021]">Bảng Size Áo Dài Chuẩn NOVA</p>
                <p className="mt-1 text-[#6B5344]">
                  S (42-48kg) • M (49-54kg) • L (55-60kg) • XL (61-67kg) • XXL (68-75kg)
                </p>
              </div>
            )}
          </div>

          {/* Quantity & Actions */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-full border border-[#D4AF37]/50 bg-white">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="p-3 text-[#2A1810] hover:text-[#A50021]"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-10 text-center text-sm font-bold">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                className="p-3 text-[#2A1810] hover:text-[#A50021]"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              onClick={() =>
                addToCart(
                  { ...product, salePrice: effectivePrice },
                  selectedColor,
                  effectiveSize,
                  quantity
                )
              }
              disabled={product.stock <= 0}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#A50021] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-[#D71920] disabled:bg-gray-400"
            >
              <ShoppingBag className="h-4 w-4" />
              THÊM VÀO GIỎ HÀNG
            </button>

            <button
              onClick={handleBuyNow}
              disabled={product.stock <= 0}
              className="rounded-full bg-[#D4AF37] px-6 py-3.5 text-sm font-bold text-[#2A1810] shadow-lg transition hover:bg-[#F3E5AB]"
            >
              MUA NGAY
            </button>

            <button
              onClick={() => toggleWishlist(product.id)}
              aria-label="Yêu thích"
              className={`rounded-full border p-3.5 transition ${
                isWishlisted
                  ? 'border-[#A50021] bg-[#A50021] text-white'
                  : 'border-[#D4AF37]/50 bg-white text-[#2A1810]'
              }`}
            >
              <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Policies */}
          <div className="mt-8 grid grid-cols-1 gap-3 border-t border-[#D4AF37]/25 pt-6 sm:grid-cols-3">
            <div className="flex items-center gap-2.5 text-xs text-[#2A1810]">
              <Truck className="h-4 w-4 text-[#A50021]" />
              <span>Giao hỏa tốc 24h nội thành</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-[#2A1810]">
              <RefreshCw className="h-4 w-4 text-[#A50021]" />
              <span>Đổi size miễn phí trong 7 ngày</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-[#2A1810]">
              <ShieldCheck className="h-4 w-4 text-[#A50021]" />
              <span>Cam kết lụa gấm chính hãng</span>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <section className="mt-16 border-t border-[#D4AF37]/25 pt-12">
        <h2 className="font-serif text-2xl font-bold text-[#2A1810]">
          Đánh Giá Sản Phẩm
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            {productReviews.length === 0 ? (
              <p className="text-sm text-[#6B5344]">
                Chưa có đánh giá nào. Hãy là người đầu tiên nhận xét!
              </p>
            ) : (
              productReviews.map((r) => (
                <div
                  key={r.id}
                  className="rounded-2xl border border-[#D4AF37]/25 bg-white p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-[#2A1810]">{r.userName}</span>
                    <div className="flex text-[#D4AF37]">
                      {Array.from({ length: r.rating }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="mt-2 text-sm text-[#6B5344]">{r.comment}</p>
                </div>
              ))
            )}
          </div>

          <form
            onSubmit={handleReviewSubmit}
            className="rounded-2xl border border-[#D4AF37]/30 bg-white p-6"
          >
            <h3 className="font-serif text-lg font-bold text-[#2A1810]">
              Viết đánh giá của bạn
            </h3>
            <div className="mt-3 flex items-center gap-2">
              <span className="text-xs font-medium">Số sao:</span>
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  onClick={() => setReviewRating(star)}
                  className={star <= reviewRating ? 'text-[#D4AF37]' : 'text-gray-300'}
                >
                  <Star className="h-5 w-5 fill-current" />
                </button>
              ))}
            </div>
            <textarea
              rows={3}
              required
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
              placeholder="Chia sẻ cảm nhận của bạn về chất liệu, phom dáng..."
              className="mt-3 w-full rounded-xl border border-[#D4AF37]/40 p-3 text-sm outline-none focus:border-[#A50021]"
            />
            <button
              type="submit"
              className="mt-3 rounded-full bg-[#A50021] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#D71920]"
            >
              Gửi đánh giá
            </button>
          </form>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-16 border-t border-[#D4AF37]/25 pt-12">
          <h2 className="font-serif text-2xl font-bold text-[#2A1810]">
            Sản Phẩm Liên Quan
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
