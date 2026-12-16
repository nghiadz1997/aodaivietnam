import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight, Tag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatVND } from '../utils/format';

export const CartPage: React.FC = () => {
  const {
    cart,
    cartSubtotal,
    updateCartQuantity,
    removeFromCart,
    coupons,
    showToast,
  } = useStore();
  const [couponInput, setCouponInput] = useState('');
  const [appliedCouponCode, setAppliedCouponCode] = useState('');
  const navigate = useNavigate();

  const activeCoupon = coupons.find(
    (c) =>
      c.code.toUpperCase() === appliedCouponCode.toUpperCase() &&
      c.active &&
      cartSubtotal >= c.minOrder
  );

  const discount = activeCoupon
    ? Math.min(
        Math.round((cartSubtotal * activeCoupon.discountPercent) / 100),
        activeCoupon.maxDiscount
      )
    : 0;

  const shippingFee = cartSubtotal >= 2000000 || cartSubtotal === 0 ? 0 : 35000;
  const total = Math.max(0, cartSubtotal - discount + shippingFee);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const found = coupons.find(
      (c) => c.code.toUpperCase() === couponInput.trim().toUpperCase() && c.active
    );
    if (!found) {
      showToast('Mã giảm giá không hợp lệ hoặc đã hết hạn.', 'error');
      return;
    }
    if (cartSubtotal < found.minOrder) {
      showToast(
        `Đơn hàng tối thiểu ${formatVND(found.minOrder)} để áp dụng mã ${found.code}.`,
        'error'
      );
      return;
    }
    setAppliedCouponCode(found.code);
    showToast(`Áp dụng thành công mã ${found.code}!`, 'success');
  };

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#F5EBD9] text-[#A50021]">
          <ShoppingBag className="h-9 w-9" />
        </div>
        <h1 className="mt-6 font-serif text-3xl font-bold text-[#2A1810]">
          Giỏ Hàng Của Bạn Đang Trống
        </h1>
        <p className="mt-2 text-sm text-[#6B5344]">
          Hãy khám phá bộ sưu tập Áo Dài Tết 2027 để chọn cho mình thiết kế ưng ý nhất.
        </p>
        <Link
          to="/shop"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#A50021] px-8 py-3.5 text-sm font-bold text-white transition hover:bg-[#D71920]"
        >
          TIẾP TỤC MUA SẮM <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-serif text-3xl font-bold text-[#2A1810]">Giỏ Hàng Của Bạn</h1>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Cart Items */}
        <div className="space-y-4 lg:col-span-2">
          {cart.map((item) => (
            <div
              key={`${item.productId}-${item.color}-${item.size}`}
              className="flex flex-col gap-4 rounded-2xl border border-[#D4AF37]/25 bg-white p-4 shadow-sm sm:flex-row sm:items-center"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-28 w-24 shrink-0 rounded-xl object-cover"
              />
              <div className="flex-1">
                <Link
                  to={`/product/${item.productId}`}
                  className="font-serif text-lg font-bold text-[#2A1810] hover:text-[#A50021]"
                >
                  {item.name}
                </Link>
                <p className="mt-1 text-xs text-[#6B5344]">
                  Màu: <strong className="text-[#2A1810]">{item.color}</strong> • Size:{' '}
                  <strong className="text-[#2A1810]">{item.size}</strong>
                </p>
                <p className="mt-1 text-sm font-bold text-[#A50021]">
                  {formatVND(item.price)}
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <div className="flex items-center rounded-full border border-[#D4AF37]/40 bg-[#FFF8EE]">
                  <button
                    onClick={() =>
                      updateCartQuantity(
                        item.productId,
                        item.color,
                        item.size,
                        item.quantity - 1
                      )
                    }
                    className="p-2 text-[#2A1810] hover:text-[#A50021]"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-8 text-center text-xs font-bold">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() =>
                      updateCartQuantity(
                        item.productId,
                        item.color,
                        item.size,
                        item.quantity + 1
                      )
                    }
                    className="p-2 text-[#2A1810] hover:text-[#A50021]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="w-28 text-right text-sm font-bold text-[#2A1810]">
                  {formatVND(item.price * item.quantity)}
                </div>

                <button
                  onClick={() => removeFromCart(item.productId, item.color, item.size)}
                  aria-label="Xóa sản phẩm"
                  className="rounded-full p-2 text-[#6B5344] hover:bg-red-50 hover:text-[#A50021]"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}

          <Link
            to="/shop"
            className="inline-block text-sm font-semibold text-[#A50021] hover:underline"
          >
            ← Tiếp tục mua sắm
          </Link>
        </div>

        {/* Summary */}
        <div className="h-fit rounded-2xl border border-[#D4AF37]/30 bg-white p-6 shadow-sm">
          <h2 className="font-serif text-xl font-bold text-[#2A1810]">
            Tóm Tắt Đơn Hàng
          </h2>

          <form onSubmit={handleApplyCoupon} className="mt-4 flex gap-2">
            <div className="relative flex-1">
              <Tag className="absolute left-3 top-2.5 h-4 w-4 text-[#6B5344]" />
              <input
                type="text"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                placeholder="Mã giảm giá (vd: TET2027)"
                className="w-full rounded-xl border border-[#D4AF37]/40 py-2 pl-9 pr-3 text-xs uppercase outline-none focus:border-[#A50021]"
              />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-[#2A1810] px-4 py-2 text-xs font-semibold text-[#D4AF37] hover:bg-[#A50021] hover:text-white"
            >
              Áp dụng
            </button>
          </form>

          <div className="mt-5 space-y-3 border-t border-[#F5EBD9] pt-4 text-sm">
            <div className="flex justify-between">
              <span className="text-[#6B5344]">Tạm tính</span>
              <span className="font-semibold">{formatVND(cartSubtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-emerald-700">
                <span>Giảm giá ({activeCoupon?.code})</span>
                <span>-{formatVND(discount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-[#6B5344]">Phí vận chuyển</span>
              <span className="font-semibold">
                {shippingFee === 0 ? 'Miễn phí' : formatVND(shippingFee)}
              </span>
            </div>
            <div className="flex justify-between border-t border-[#F5EBD9] pt-3 text-base font-bold text-[#A50021]">
              <span>Tổng thanh toán</span>
              <span>{formatVND(total)}</span>
            </div>
          </div>

          <button
            onClick={() =>
              navigate('/checkout', { state: { couponCode: activeCoupon?.code || '' } })
            }
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#A50021] py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-[#D71920]"
          >
            TIẾN HÀNH THANH TOÁN <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
