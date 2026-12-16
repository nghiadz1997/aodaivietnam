import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, MapPin, Phone, Mail, CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatDateVN, formatVND } from '../utils/format';

export const AboutPage: React.FC = () => (
  <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
    <p className="text-xs font-semibold tracking-[0.25em] text-[#A50021] uppercase">
      Câu Chuyện Thương Hiệu
    </p>
    <h1 className="mt-2 font-serif text-4xl font-bold text-[#2A1810]">
      NOVA ÁO DÀI – Di Sản Việt Trong Nhịp Sống Hiện Đại
    </h1>
    <p className="mt-6 text-base leading-relaxed text-[#6B5344]">
      Ra đời với sứ mệnh tôn vinh tà áo dài truyền thống Việt Nam, NOVA ÁO DÀI kết hợp kỹ thuật cắt may haute couture chuẩn mực cùng chất liệu lụa tơ tằm Bảo Lộc, gấm dệt thủ công và nghệ thuật thêu tay tinh xảo.
    </p>
    <p className="mt-4 text-base leading-relaxed text-[#6B5344]">
      Chiến dịch <strong>TẾT SUM VẦY – XUÂN NHƯ Ý 2027</strong> mang đến những thiết kế rực rỡ sắc đỏ ruby, vàng kim và hồng đào, giúp mỗi gia đình Việt tự tin tỏa sáng trong khoảnh khắc đoàn viên.
    </p>
  </div>
);

export const ContactPage: React.FC = () => {
  const { showToast } = useStore();
  const [sent, setSent] = useState(false);

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <h1 className="font-serif text-4xl font-bold text-[#2A1810]">Liên Hệ NOVA ÁO DÀI</h1>
      <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="space-y-4 rounded-2xl border border-[#D4AF37]/30 bg-white p-6">
          <div className="flex items-start gap-3">
            <MapPin className="mt-1 h-5 w-5 text-[#A50021]" />
            <div>
              <p className="font-bold">Flagship Store</p>
              <p className="text-sm text-[#6B5344]">
                88 Đồng Khởi, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Phone className="mt-1 h-5 w-5 text-[#A50021]" />
            <div>
              <p className="font-bold">Hotline</p>
              <p className="text-sm text-[#6B5344]">1900 2027 (08:30 – 21:30)</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Mail className="mt-1 h-5 w-5 text-[#A50021]" />
            <div>
              <p className="font-bold">Email</p>
              <p className="text-sm text-[#6B5344]">cskh@novaaodai.vn</p>
            </div>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
            showToast('Đã gửi tin nhắn liên hệ thành công!', 'success');
          }}
          className="space-y-4 rounded-2xl border border-[#D4AF37]/30 bg-white p-6"
        >
          {sent ? (
            <div className="py-8 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
              <p className="mt-3 font-bold text-[#2A1810]">
                Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi sớm nhất.
              </p>
            </div>
          ) : (
            <>
              <input
                type="text"
                required
                placeholder="Họ và tên"
                className="w-full rounded-xl border border-[#D4AF37]/40 px-4 py-2.5 text-sm"
              />
              <input
                type="email"
                required
                placeholder="Email"
                className="w-full rounded-xl border border-[#D4AF37]/40 px-4 py-2.5 text-sm"
              />
              <textarea
                rows={3}
                required
                placeholder="Nội dung cần tư vấn..."
                className="w-full rounded-xl border border-[#D4AF37]/40 px-4 py-2.5 text-sm"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-[#A50021] py-3 text-sm font-bold text-white"
              >
                Gửi tin nhắn
              </button>
            </>
          )}
        </form>
      </div>
    </div>
  );
};

export const PolicyPage: React.FC<{ title: string; content: string[] }> = ({
  title,
  content,
}) => (
  <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
    <h1 className="font-serif text-3xl font-bold text-[#2A1810] sm:text-4xl">{title}</h1>
    <div className="mt-6 space-y-4 rounded-2xl border border-[#D4AF37]/30 bg-white p-8 text-sm leading-relaxed text-[#6B5344]">
      {content.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  </div>
);

export const SizeGuidePage: React.FC = () => (
  <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
    <h1 className="font-serif text-3xl font-bold text-[#2A1810]">
      Hướng Dẫn Chọn Size Áo Dài
    </h1>
    <div className="mt-6 overflow-x-auto rounded-2xl border border-[#D4AF37]/30 bg-white">
      <table className="w-full text-left text-sm">
        <thead className="bg-[#FFF8EE] text-xs font-bold text-[#A50021] uppercase">
          <tr>
            <th className="p-4">Size</th>
            <th className="p-4">Cân nặng</th>
            <th className="p-4">Vòng ngực</th>
            <th className="p-4">Vòng eo</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#F5EBD9]">
          <tr><td className="p-4 font-bold">S</td><td className="p-4">42 - 48 kg</td><td className="p-4">82 - 85 cm</td><td className="p-4">64 - 67 cm</td></tr>
          <tr><td className="p-4 font-bold">M</td><td className="p-4">49 - 54 kg</td><td className="p-4">86 - 89 cm</td><td className="p-4">68 - 71 cm</td></tr>
          <tr><td className="p-4 font-bold">L</td><td className="p-4">55 - 60 kg</td><td className="p-4">90 - 93 cm</td><td className="p-4">72 - 75 cm</td></tr>
          <tr><td className="p-4 font-bold">XL</td><td className="p-4">61 - 67 kg</td><td className="p-4">94 - 98 cm</td><td className="p-4">76 - 80 cm</td></tr>
          <tr><td className="p-4 font-bold">XXL</td><td className="p-4">68 - 75 kg</td><td className="p-4">99 - 104 cm</td><td className="p-4">81 - 86 cm</td></tr>
        </tbody>
      </table>
    </div>
  </div>
);

export const TrackOrderPage: React.FC = () => {
  const { orders } = useStore();
  const [searchParams] = useSearchParams();
  const [code, setCode] = useState(searchParams.get('code') || '');
  const found = orders.find(
    (o) => o.orderCode.toUpperCase() === code.trim().toUpperCase()
  );

  return (
    <div className="mx-auto max-w-2xl px-4 py-14">
      <h1 className="text-center font-serif text-3xl font-bold text-[#2A1810]">
        Theo Dõi Đơn Hàng
      </h1>
      <div className="mt-6 flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-[#6B5344]" />
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Nhập mã đơn hàng (vd: NOVA27-881201)"
            className="w-full rounded-full border border-[#D4AF37]/50 bg-white py-2.5 pl-10 pr-4 text-sm uppercase outline-none focus:border-[#A50021]"
          />
        </div>
      </div>

      {code.trim() && (
        <div className="mt-6 rounded-2xl border border-[#D4AF37]/30 bg-white p-6">
          {found ? (
            <div className="space-y-2 text-sm">
              <p className="font-mono text-base font-bold text-[#A50021]">
                {found.orderCode}
              </p>
              <p>
                <strong>Trạng thái:</strong>{' '}
                <span className="rounded-full bg-[#FFF8EE] px-2.5 py-0.5 text-xs font-bold text-[#A50021] uppercase">
                  {found.status}
                </span>
              </p>
              <p>
                <strong>Khách hàng:</strong> {found.customerName}
              </p>
              <p>
                <strong>Ngày đặt:</strong> {formatDateVN(found.createdAt)}
              </p>
              <p className="font-bold text-[#A50021]">
                Tổng tiền: {formatVND(found.total)}
              </p>
            </div>
          ) : (
            <p className="text-center text-sm text-[#6B5344]">
              Không tìm thấy đơn hàng với mã này.
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export const NotFoundPage: React.FC = () => (
  <div className="mx-auto max-w-xl px-4 py-24 text-center">
    <h1 className="font-serif text-6xl font-bold text-[#A50021]">404</h1>
    <p className="mt-3 font-serif text-2xl font-semibold text-[#2A1810]">
      Không tìm thấy trang
    </p>
    <Link
      to="/"
      className="mt-6 inline-block rounded-full bg-[#A50021] px-7 py-3 text-sm font-bold text-white"
    >
      Quay về trang chủ
    </Link>
  </div>
);
