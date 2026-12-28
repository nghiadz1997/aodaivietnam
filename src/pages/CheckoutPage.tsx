import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, CreditCard, Truck, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatVND } from '../utils/format';
import type { Order } from '../types';

export const CheckoutPage: React.FC = () => {
  const { cart, cartSubtotal, coupons, placeOrder, user, showToast } = useStore();
  const location = useLocation();
  const initialCoupon = (location.state as { couponCode?: string } | null)?.couponCode || '';

  const [customerName, setCustomerName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [email, setEmail] = useState(user?.email || '');
  const [address, setAddress] = useState(user?.address || '');
  const [province, setProvince] = useState('TP. Hồ Chí Minh');
  const [district, setDistrict] = useState('Quận 1');
  const [ward, setWard] = useState('Phường Bến Nghé');
  const [note, setNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'BANK_TRANSFER'>('COD');
  const [couponCode, setCouponCode] = useState(initialCoupon);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  const activeCoupon = coupons.find(
    (c) =>
      c.code.toUpperCase() === couponCode.trim().toUpperCase() &&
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = placeOrder({
      customerName,
      phone,
      email,
      address,
      province,
      district,
      ward,
      note,
      paymentMethod,
      couponCode: activeCoupon?.code,
    });
    if (!res.ok) {
      showToast(res.error || 'Có lỗi xảy ra khi đặt hàng.', 'error');
      return;
    }
    if (res.order) {
      setCompletedOrder(res.order);
    }
  };

  if (completedOrder) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="h-10 w-10" />
        </div>
        <h1 className="mt-6 font-serif text-3xl font-bold text-[#2A1810]">
          Đặt Hàng Thành Công!
        </h1>
        <p className="mt-2 text-sm text-[#6B5344]">
          Cảm ơn quý khách đã tin tưởng lựa chọn <strong>NOVA ÁO DÀI</strong> cho mùa Xuân 2027.
        </p>

        <div className="mt-8 rounded-2xl border border-[#D4AF37]/40 bg-white p-6 text-left shadow-sm">
          <div className="flex items-center justify-between border-b border-[#F5EBD9] pb-3">
            <span className="text-xs text-[#6B5344]">Mã đơn hàng</span>
            <span className="font-mono text-base font-bold text-[#A50021]">
              {completedOrder.orderCode}
            </span>
          </div>
          <div className="mt-4 space-y-2 text-sm">
            <p>
              <strong>Người nhận:</strong> {completedOrder.customerName} ({completedOrder.phone})
            </p>
            <p>
              <strong>Địa chỉ:</strong> {completedOrder.address}, {completedOrder.ward},{' '}
              {completedOrder.district}, {completedOrder.province}
            </p>
            <p>
              <strong>Thanh toán:</strong>{' '}
              {completedOrder.paymentMethod === 'COD'
                ? 'COD – Thanh toán khi nhận hàng'
                : 'Chuyển khoản ngân hàng'}
            </p>
            <p className="text-base font-bold text-[#A50021]">
              Tổng thanh toán: {formatVND(completedOrder.total)}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to={`/track-order?code=${completedOrder.orderCode}`}
            className="inline-flex items-center gap-2 rounded-full bg-[#A50021] px-7 py-3 text-sm font-bold text-white hover:bg-[#D71920]"
          >
            Theo dõi đơn hàng <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/shop"
            className="rounded-full border border-[#D4AF37] px-7 py-3 text-sm font-semibold text-[#2A1810] hover:bg-[#F5EBD9]"
          >
            Tiếp tục mua sắm
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-serif text-3xl font-bold text-[#2A1810]">Thanh Toán Đơn Hàng</h1>

      <form onSubmit={handleSubmit} className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="space-y-6 rounded-2xl border border-[#D4AF37]/25 bg-white p-6 shadow-sm lg:col-span-2">
          <h2 className="font-serif text-xl font-bold text-[#2A1810]">
            Thông Tin Giao Hàng
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-[#2A1810]">Họ và tên *</label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Nguyễn Văn A"
                className="mt-1 w-full rounded-xl border border-[#D4AF37]/40 px-4 py-2.5 text-sm outline-none focus:border-[#A50021]"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-[#2A1810]">Số điện thoại *</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0909 123 456"
                className="mt-1 w-full rounded-xl border border-[#D4AF37]/40 px-4 py-2.5 text-sm outline-none focus:border-[#A50021]"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-semibold text-[#2A1810]">Email *</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.com"
                className="mt-1 w-full rounded-xl border border-[#D4AF37]/40 px-4 py-2.5 text-sm outline-none focus:border-[#A50021]"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-semibold text-[#2A1810]">Địa chỉ cụ thể *</label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Số nhà, tên đường..."
                className="mt-1 w-full rounded-xl border border-[#D4AF37]/40 px-4 py-2.5 text-sm outline-none focus:border-[#A50021]"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-[#2A1810]">Tỉnh / Thành phố *</label>
              <input
                type="text"
                required
                value={province}
                onChange={(e) => setProvince(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#D4AF37]/40 px-4 py-2.5 text-sm outline-none focus:border-[#A50021]"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-[#2A1810]">Quận / Huyện *</label>
              <input
                type="text"
                required
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#D4AF37]/40 px-4 py-2.5 text-sm outline-none focus:border-[#A50021]"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-[#2A1810]">Phường / Xã *</label>
              <input
                type="text"
                required
                value={ward}
                onChange={(e) => setWard(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#D4AF37]/40 px-4 py-2.5 text-sm outline-none focus:border-[#A50021]"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-[#2A1810]">Mã giảm giá</label>
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                placeholder="TET2027"
                className="mt-1 w-full rounded-xl border border-[#D4AF37]/40 px-4 py-2.5 text-sm uppercase outline-none focus:border-[#A50021]"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-semibold text-[#2A1810]">Ghi chú đơn hàng</label>
              <textarea
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Giao giờ hành chính, gói quà Tết..."
                className="mt-1 w-full rounded-xl border border-[#D4AF37]/40 px-4 py-2 text-sm outline-none focus:border-[#A50021]"
              />
            </div>
          </div>

          <div className="border-t border-[#F5EBD9] pt-5">
            <h2 className="font-serif text-xl font-bold text-[#2A1810]">
              Phương Thức Thanh Toán
            </h2>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label
                className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${
                  paymentMethod === 'COD'
                    ? 'border-[#A50021] bg-[#FFF8EE]'
                    : 'border-[#D4AF37]/30'
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'COD'}
                  onChange={() => setPaymentMethod('COD')}
                  className="accent-[#A50021]"
                />
                <Truck className="h-5 w-5 text-[#A50021]" />
                <div>
                  <p className="text-sm font-bold">COD – Thanh toán khi nhận hàng</p>
                  <p className="text-xs text-[#6B5344]">Kiểm tra hàng trước khi thanh toán</p>
                </div>
              </label>

              <label
                className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${
                  paymentMethod === 'BANK_TRANSFER'
                    ? 'border-[#A50021] bg-[#FFF8EE]'
                    : 'border-[#D4AF37]/30'
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'BANK_TRANSFER'}
                  onChange={() => setPaymentMethod('BANK_TRANSFER')}
                  className="accent-[#A50021]"
                />
                <CreditCard className="h-5 w-5 text-[#A50021]" />
                <div>
                  <p className="text-sm font-bold">Chuyển khoản ngân hàng</p>
                  <p className="text-xs text-[#6B5344]">Quét mã QR VietQR (MBBank)</p>
                </div>
              </label>
            </div>

            {paymentMethod === 'BANK_TRANSFER' && (
              <div className="mt-4 flex flex-col items-center gap-4 rounded-2xl border border-[#D4AF37]/50 bg-[#FFF8EE] p-5 sm:flex-row">
                <img
                  src={`https://img.vietqr.io/image/MB-098999999-compact2.png?amount=${total}&addInfo=NOVA27&accountName=LE%20THANH%20NHAN`}
                  alt="QR Thanh Toán MBBank"
                  className="h-44 w-44 rounded-xl border border-[#D4AF37]/40 bg-white p-1.5 shadow-sm"
                />
                <div className="space-y-1.5 text-xs text-[#2A1810] sm:text-sm">
                  <p className="font-serif text-base font-bold text-[#A50021]">
                    Thông Tin Chuyển Khoản (Mô Phỏng VietQR)
                  </p>
                  <p>
                    <strong>Ngân hàng:</strong> MBBank (Ngân hàng Quân Đội)
                  </p>
                  <p>
                    <strong>Số tài khoản:</strong>{' '}
                    <span className="font-mono font-bold text-[#A50021]">098999999</span>
                  </p>
                  <p>
                    <strong>Chủ tài khoản:</strong>{' '}
                    <span className="font-bold">LE THANH NHAN</span>
                  </p>
                  <p>
                    <strong>Số tiền:</strong>{' '}
                    <span className="font-bold text-[#A50021]">{formatVND(total)}</span>
                  </p>
                  <p className="text-xs text-[#6B5344]">
                    Nội dung CK: <strong className="text-[#2A1810]">NOVA27 {phone || 'TETHCM'}</strong>
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Order Summary */}
        <div className="h-fit rounded-2xl border border-[#D4AF37]/30 bg-white p-6 shadow-sm">
          <h2 className="font-serif text-xl font-bold text-[#2A1810]">
            Đơn Hàng ({cart.length} sản phẩm)
          </h2>
          <div className="mt-4 max-h-64 space-y-3 overflow-y-auto pr-1">
            {cart.map((item) => (
              <div
                key={`${item.productId}-${item.color}-${item.size}`}
                className="flex items-center gap-3 text-xs"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-14 w-11 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <p className="font-semibold text-[#2A1810]">{item.name}</p>
                  <p className="text-[#6B5344]">
                    {item.color} / {item.size} × {item.quantity}
                  </p>
                </div>
                <span className="font-bold text-[#A50021]">
                  {formatVND(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 space-y-2.5 border-t border-[#F5EBD9] pt-4 text-sm">
            <div className="flex justify-between">
              <span className="text-[#6B5344]">Tạm tính</span>
              <span>{formatVND(cartSubtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-emerald-700">
                <span>Giảm giá ({activeCoupon?.code})</span>
                <span>-{formatVND(discount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-[#6B5344]">Phí vận chuyển</span>
              <span>{shippingFee === 0 ? 'Miễn phí' : formatVND(shippingFee)}</span>
            </div>
            <div className="flex justify-between border-t border-[#F5EBD9] pt-3 text-base font-bold text-[#A50021]">
              <span>Tổng cộng</span>
              <span>{formatVND(total)}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={cart.length === 0}
            className="mt-6 w-full rounded-full bg-[#A50021] py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-[#D71920] disabled:bg-gray-400"
          >
            XÁC NHẬN ĐẶT HÀNG
          </button>
        </div>
      </form>
    </div>
  );
};
