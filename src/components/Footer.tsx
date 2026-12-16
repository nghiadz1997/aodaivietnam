import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#D4AF37]/30 bg-[#1F110B] text-[#FFF8EE]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-2xl font-bold tracking-[0.14em] text-[#D4AF37]">
              NOVA ÁO DÀI
            </h3>
            <p className="mt-2 text-xs font-semibold tracking-[0.2em] text-[#F4B6C2] uppercase">
              Diện Áo Dài – Đón Xuân Sang
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#FFF8EE]/75">
              Thương hiệu áo dài thời trang Tết cao cấp, tôn vinh nét đẹp di sản Việt Nam qua từng đường kim mũi chỉ và chất liệu lụa gấm thượng hạng.
            </p>
          </div>

          {/* Collections */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-[#D4AF37]">
              Bộ Sưu Tập 2027
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FFF8EE]/80">
              <li>
                <Link to="/shop?cat=ao-dai-nu" className="hover:text-[#D4AF37]">
                  Áo dài nữ truyền thống
                </Link>
              </li>
              <li>
                <Link to="/shop?cat=ao-dai-nam" className="hover:text-[#D4AF37]">
                  Áo dài nam lịch lãm
                </Link>
              </li>
              <li>
                <Link to="/shop?cat=ao-dai-gia-dinh" className="hover:text-[#D4AF37]">
                  Áo dài gia đình sum vầy
                </Link>
              </li>
              <li>
                <Link to="/shop?cat=ao-dai-cach-tan" className="hover:text-[#D4AF37]">
                  Áo dài cách tân hiện đại
                </Link>
              </li>
              <li>
                <Link to="/shop?cat=ao-dai-tre-em" className="hover:text-[#D4AF37]">
                  Áo dài trẻ em
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-[#D4AF37]">
              Chính Sách & Hỗ Trợ
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FFF8EE]/80">
              <li>
                <Link to="/about" className="hover:text-[#D4AF37]">
                  Về NOVA ÁO DÀI
                </Link>
              </li>
              <li>
                <Link to="/size-guide" className="hover:text-[#D4AF37]">
                  Hướng dẫn chọn size
                </Link>
              </li>
              <li>
                <Link to="/track-order" className="hover:text-[#D4AF37]">
                  Theo dõi đơn hàng
                </Link>
              </li>
              <li>
                <Link to="/shipping-policy" className="hover:text-[#D4AF37]">
                  Chính sách giao hàng
                </Link>
              </li>
              <li>
                <Link to="/return-policy" className="hover:text-[#D4AF37]">
                  Chính sách đổi trả
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-[#D4AF37]">
                  Chính sách bảo mật
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-[#D4AF37]">
              Flagship Store
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-[#FFF8EE]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>47 Cao Lỗ, Phường Chánh Hưng, TP. Hồ Chí Minh</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>1900 2027 (Hotline Tết)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>thanhnhan@nsg.edu.vn</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>08:30 – 21:30 (Mở cửa xuyên Tết)</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-center gap-4 border-t border-[#D4AF37]/20 pt-8 text-xs text-[#FFF8EE]/60 sm:flex-row">
          <p>© 2027 NOVA ÁO DÀI. Chiến dịch Tết Sum Vầy – Xuân Như Ý.</p>
        </div>
      </div>
    </footer>
  );
};
