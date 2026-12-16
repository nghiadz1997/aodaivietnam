import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Copy, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useStore } from '../context/StoreContext';

const VOUCHERS = [
  { title: 'GIẢM 15%', code: 'TET2027', note: 'đơn từ 1,5tr' },
  { title: 'GIẢM 30%', code: 'NOVA30', note: 'đơn từ 4tr' },
  { title: 'GIẢM 10%', code: 'XUANNHUY', note: 'mọi đơn hàng' },
];

export const TetPopup: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const navigate = useNavigate();
  const { showToast } = useStore();

  useEffect(() => {
    const shown = sessionStorage.getItem('nova_tet_popup_shown');
    if (!shown) {
      const timer = setTimeout(() => {
        setOpen(true);
        sessionStorage.setItem('nova_tet_popup_shown', '1');
      }, 600);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleCopy = (code: string) => {
    navigator.clipboard?.writeText(code);
    setCopied(code);
    showToast(`Đã sao chép mã ${code}`, 'success');
    setTimeout(() => setCopied(null), 1800);
  };

  const handleExplore = () => {
    setOpen(false);
    navigate('/shop?promo=true');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 10 }}
            transition={{ duration: 0.35 }}
            className="relative w-full max-w-xl overflow-hidden rounded-3xl border-2 border-[#D4AF37] bg-gradient-to-br from-[#FFF8EE] via-[#FDE8EC] to-[#F5EBD9] p-7 text-center text-[#2A1810] shadow-2xl sm:p-9"
          >
            <button
              onClick={() => setOpen(false)}
              aria-label="Đóng thông báo ưu đãi"
              className="absolute right-4 top-4 rounded-full border border-[#A50021]/25 bg-white/80 p-1.5 text-[#A50021] transition hover:bg-[#A50021] hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <p className="text-[11px] font-bold tracking-[0.2em] text-[#2A1810]/80 uppercase">
              ĐẶT HÀNG TRÊN NOVAAODAI.VN
              <br />
              TỪ NAY ĐẾN HẾT TẾT 2027
            </p>

            <p className="mt-3 font-serif text-3xl italic text-[#A50021] sm:text-4xl">
              Ưu đãi
            </p>
            <h2 className="font-serif text-4xl font-bold tracking-tight text-[#A50021] sm:text-5xl">
              chỉ có tại website
            </h2>

            {/* 3 Voucher Tickets */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {VOUCHERS.map((v) => (
                <div key={v.code} className="flex flex-col items-center">
                  <button
                    onClick={() => handleCopy(v.code)}
                    className="group relative w-full rounded-xl border-2 border-dashed border-[#A50021] bg-gradient-to-b from-[#F4B6C2]/55 to-[#FFF8EE] px-3 py-3 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <p className="text-xs font-extrabold text-[#A50021]">{v.title}</p>
                    <p className="mt-0.5 flex items-center justify-center gap-1 font-mono text-sm font-bold text-[#2A1810]">
                      {v.code}
                      {copied === v.code ? (
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="h-3 w-3 opacity-60 group-hover:opacity-100" />
                      )}
                    </p>
                  </button>
                  <span className="mt-1.5 text-xs font-semibold text-[#2A1810]/80">
                    {v.note}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-1 text-xs font-semibold text-[#2A1810] sm:text-sm">
              <p>Tặng bao lì xì lụa NOVA cho mỗi đơn áo dài</p>
              <p>Miễn phí giao hàng toàn quốc cho đơn từ 2.000.000đ</p>
            </div>

            <p className="mt-3 text-[11px] text-[#6B5344]">
              Bấm vào mã để sao chép và áp dụng tại bước Thanh toán
            </p>

            <button
              onClick={handleExplore}
              className="mt-5 rounded-full bg-[#A50021] px-8 py-3 text-sm font-bold tracking-wider text-white shadow-lg transition hover:bg-[#D71920]"
            >
              xem chi tiết ưu đãi
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
