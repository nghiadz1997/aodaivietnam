import React, { useState } from 'react';
import { Calendar, CheckCircle2, Sparkles, ShieldCheck, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { useStore } from '../context/StoreContext';
import { formatVND } from '../utils/format';

interface RentalBooking {
  id: string;
  code: string;
  productName: string;
  size: string;
  packageName: string;
  price: number;
  startDate: string;
  days: number;
  customerName: string;
  phone: string;
  note: string;
  createdAt: string;
}

const RENTAL_PACKAGES = [
  {
    id: 'pkg-1',
    name: 'Gói Chụp Ảnh Xuân (1 Ngày)',
    days: 1,
    price: 350000,
    deposit: 500000,
    perks: ['Miễn phí mấn đội đầu hoặc quạt lụa', 'Đã bao gồm giặt hấp cao cấp', 'Hỗ trợ chỉnh sửa nhẹ theo số đo'],
  },
  {
    id: 'pkg-3',
    name: 'Gói Du Xuân Trọn Vẹn (3 Ngày)',
    days: 3,
    price: 690000,
    deposit: 800000,
    popular: true,
    perks: ['Tặng kèm phụ kiện ngọc trai / trâm cài', 'Giặt ủi miễn phí sau khi trả', 'Đổi mẫu miễn phí trước 24h'],
  },
  {
    id: 'pkg-5',
    name: 'Gói Gia Đình Sum Vầy (5 Ngày)',
    days: 5,
    price: 1190000,
    deposit: 1200000,
    perks: ['Áp dụng cho áo dài gấm / thiết kế giới hạn', 'Giao nhận tận nơi nội thành', 'Bảo hiểm vết bẩn nhẹ ngày Tết'],
  },
];

export const RentalPage: React.FC = () => {
  const { products, showToast } = useStore();
  const [selectedProductId, setSelectedProductId] = useState(products[0]?.id || '');
  const [selectedPackageId, setSelectedPackageId] = useState('pkg-3');
  const [size, setSize] = useState('M');
  const [startDate, setStartDate] = useState('2027-01-28');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'BANK_TRANSFER'>('BANK_TRANSFER');
  const [confirmed, setConfirmed] = useState<RentalBooking | null>(null);

  const selectedPackage =
    RENTAL_PACKAGES.find((p) => p.id === selectedPackageId) || RENTAL_PACKAGES[1];
  const selectedProduct =
    products.find((p) => p.id === selectedProductId) || products[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const booking: RentalBooking = {
      id: `rent-${Date.now()}`,
      code: `RENT27-${Math.floor(100000 + Math.random() * 900000)}`,
      productName: selectedProduct?.name || 'Áo Dài NOVA',
      size,
      packageName: selectedPackage.name,
      price: selectedPackage.price,
      startDate,
      days: selectedPackage.days,
      customerName,
      phone,
      note,
      createdAt: new Date().toISOString(),
    };
    try {
      const prev = JSON.parse(localStorage.getItem('nova_2027_rentals') || '[]');
      localStorage.setItem('nova_2027_rentals', JSON.stringify([booking, ...prev]));
    } catch {
      // ignore storage errors
    }
    setConfirmed(booking);
    showToast(`Đặt lịch thuê thành công! Mã: ${booking.code}`, 'success');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl border border-[#D4AF37]/40 bg-gradient-to-r from-[#A50021] via-[#8A001B] to-[#2A1810] p-8 text-center text-[#FFF8EE] shadow-xl sm:p-12"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/60 bg-black/25 px-4 py-1 text-xs font-semibold tracking-[0.22em] text-[#D4AF37] uppercase">
          <Sparkles className="h-3.5 w-3.5" />
          Dịch Vụ Cao Cấp • Tết 2027
        </span>
        <h1 className="mt-4 font-serif text-3xl font-bold sm:text-5xl">
          Dịch Vụ Thuê Áo Dài Thiết Kế
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-[#FFF8EE]/85 sm:text-base">
          Trải nghiệm hơn 24+ thiết kế áo dài lụa tơ tằm và gấm hoàng gia với chi phí tối ưu cho chụp ảnh kỷ yếu, du xuân và lễ gia tiên.
        </p>
      </motion.div>

      {/* Packages */}
      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {RENTAL_PACKAGES.map((pkg) => (
          <div
            key={pkg.id}
            onClick={() => setSelectedPackageId(pkg.id)}
            className={`relative cursor-pointer rounded-2xl border-2 bg-white p-6 shadow-sm transition hover:-translate-y-1 ${
              selectedPackageId === pkg.id
                ? 'border-[#A50021] shadow-lg'
                : 'border-[#D4AF37]/30'
            }`}
          >
            {pkg.popular && (
              <span className="absolute -top-3 right-5 rounded-full bg-[#D4AF37] px-3 py-0.5 text-[11px] font-bold text-[#2A1810]">
                Phổ biến nhất
              </span>
            )}
            <h2 className="font-serif text-xl font-bold text-[#2A1810]">{pkg.name}</h2>
            <p className="mt-3 text-3xl font-bold text-[#A50021]">
              {formatVND(pkg.price)}
            </p>
            <p className="mt-1 text-xs text-[#6B5344]">
              Tiền cọc giữ áo: {formatVND(pkg.deposit)} (hoàn 100% khi trả áo)
            </p>
            <ul className="mt-4 space-y-2 border-t border-[#F5EBD9] pt-4 text-xs text-[#2A1810]">
              {pkg.perks.map((perk) => (
                <li key={perk} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A50021]" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Booking Form */}
      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-5">
        <div className="space-y-4 rounded-2xl border border-[#D4AF37]/30 bg-white p-6 lg:col-span-2">
          <h3 className="font-serif text-2xl font-bold text-[#2A1810]">
            Quy Trình Thuê Áo Dài
          </h3>
          <div className="space-y-4 text-sm text-[#6B5344]">
            <div className="flex items-start gap-3">
              <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-[#A50021]" />
              <div>
                <p className="font-bold text-[#2A1810]">1. Đặt lịch & Giữ mẫu</p>
                <p className="text-xs">Chọn mẫu áo dài yêu thích, size và ngày nhận áo.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#A50021]" />
              <div>
                <p className="font-bold text-[#2A1810]">2. Thử & Chỉnh số đo</p>
                <p className="text-xs">Hỗ trợ thử trực tiếp tại 47 Cao Lỗ hoặc giao tận nơi.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#A50021]" />
              <div>
                <p className="font-bold text-[#2A1810]">3. Trả áo & Hoàn cọc</p>
                <p className="text-xs">Không cần giặt trước, hoàn tiền cọc ngay khi nhận lại áo.</p>
              </div>
            </div>
          </div>
          {selectedProduct && (
            <div className="mt-4 overflow-hidden rounded-xl border border-[#D4AF37]/30">
              <img
                src={selectedProduct.images[0]}
                alt={selectedProduct.name}
                referrerPolicy="no-referrer"
                className="h-56 w-full object-cover"
              />
              <div className="bg-[#FFF8EE] p-3 text-xs">
                <p className="font-bold text-[#2A1810]">{selectedProduct.name}</p>
                <p className="text-[#6B5344]">{selectedProduct.material}</p>
              </div>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-[#D4AF37]/30 bg-white p-6 shadow-sm lg:col-span-3">
          {confirmed ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" />
              <h3 className="mt-4 font-serif text-2xl font-bold text-[#2A1810]">
                Đặt Lịch Thuê Thành Công!
              </h3>
              <p className="mt-2 font-mono text-base font-bold text-[#A50021]">
                Mã đặt lịch: {confirmed.code}
              </p>
              <p className="mt-2 text-sm text-[#6B5344]">
                {confirmed.productName} (Size {confirmed.size}) • {confirmed.packageName}
              </p>
              <p className="mt-1 text-sm text-[#6B5344]">
                Ngày nhận áo: <strong>{confirmed.startDate}</strong>
              </p>
              <button
                onClick={() => setConfirmed(null)}
                className="mt-6 rounded-full bg-[#A50021] px-7 py-2.5 text-xs font-bold text-white"
              >
                Đặt thêm lịch khác
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="font-serif text-2xl font-bold text-[#2A1810]">
                Đăng Ký Thuê Áo Dài
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold">Chọn mẫu Áo Dài *</label>
                  <select
                    value={selectedProductId}
                    onChange={(e) => setSelectedProductId(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#D4AF37]/40 px-4 py-2.5 text-sm"
                  >
                    {products.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} ({p.categoryName})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold">Size *</label>
                  <select
                    value={size}
                    onChange={(e) => setSize(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#D4AF37]/40 px-4 py-2.5 text-sm"
                  >
                    {['S', 'M', 'L', 'XL', 'XXL'].map((s) => (
                      <option key={s} value={s}>
                        Size {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold">Ngày nhận áo *</label>
                  <input
                    type="date"
                    required
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#D4AF37]/40 px-4 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold">Họ và tên *</label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Nguyễn Văn A"
                    className="mt-1 w-full rounded-xl border border-[#D4AF37]/40 px-4 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold">Số điện thoại *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0909 123 456"
                    className="mt-1 w-full rounded-xl border border-[#D4AF37]/40 px-4 py-2.5 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold">Ghi chú số đo / phụ kiện</label>
                  <textarea
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Chiều cao, cân nặng hoặc yêu cầu mấn đội đầu..."
                    className="mt-1 w-full rounded-xl border border-[#D4AF37]/40 px-4 py-2 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold">Phương thức thanh toán</label>
                  <div className="mt-1.5 grid grid-cols-2 gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('BANK_TRANSFER')}
                      className={`rounded-xl border px-3 py-2 font-semibold transition ${
                        paymentMethod === 'BANK_TRANSFER'
                          ? 'border-[#A50021] bg-[#FFF8EE] text-[#A50021]'
                          : 'border-[#D4AF37]/30'
                      }`}
                    >
                      Chuyển khoản QR MBBank
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('COD')}
                      className={`rounded-xl border px-3 py-2 font-semibold transition ${
                        paymentMethod === 'COD'
                          ? 'border-[#A50021] bg-[#FFF8EE] text-[#A50021]'
                          : 'border-[#D4AF37]/30'
                      }`}
                    >
                      Thanh toán tại cửa hàng
                    </button>
                  </div>
                  {paymentMethod === 'BANK_TRANSFER' && (
                    <div className="mt-3 flex flex-col items-center gap-4 rounded-xl border border-[#D4AF37]/50 bg-[#FFF8EE] p-4 sm:flex-row">
                      <img
                        src={`https://img.vietqr.io/image/MB-098999999-compact2.png?amount=${selectedPackage.price}&addInfo=THUEAODAI&accountName=LE%20THANH%20NHAN`}
                        alt="QR Thanh Toán Thuê Áo Dài MBBank"
                        className="h-36 w-36 rounded-lg border border-[#D4AF37]/40 bg-white p-1"
                      />
                      <div className="space-y-1 text-xs text-[#2A1810]">
                        <p className="font-bold text-[#A50021]">MBBank • STK: 098999999</p>
                        <p>Chủ tài khoản: <strong>LE THANH NHAN</strong></p>
                        <p>Số tiền: <strong className="text-[#A50021]">{formatVND(selectedPackage.price)}</strong></p>
                        <p className="text-[#6B5344]">Nội dung: <strong>THUEAODAI {phone || 'NOVA27'}</strong></p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-[#A50021] py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-[#D71920]"
              >
                XÁC NHẬN ĐẶT LỊCH THUÊ ({formatVND(selectedPackage.price)})
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
