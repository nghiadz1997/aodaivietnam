import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';

export const ChristmasGreeting: React.FC = () => {
  const [visible, setVisible] = useState(true);

  const handleFireworks = () => {
    window.dispatchEvent(new Event('nova-firework'));
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, x: -40, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: -40, scale: 0.9 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="fixed bottom-5 left-5 z-40 max-w-xs overflow-hidden rounded-2xl border border-[#D4AF37]/70 bg-gradient-to-br from-[#A50021] via-[#8A001B] to-[#2A1810] p-4 text-[#FFF8EE] shadow-2xl"
        >
          <button
            onClick={() => setVisible(false)}
            aria-label="Đóng lời chúc Tết 2027"
            className="absolute right-2.5 top-2.5 rounded-full p-1 text-[#FFF8EE]/70 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>

          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/70 bg-[#D4AF37]/20 text-[#D4AF37]">
              <Sparkles className="h-5 w-5 animate-pulse" />
            </div>
            <div>
              <p className="text-[10px] font-bold tracking-[0.22em] text-[#D4AF37] uppercase">
                Happy New Year 2027
              </p>
              <h4 className="mt-0.5 font-serif text-base font-bold text-white">
                Chúc Mừng Năm Mới 2027
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-[#FFF8EE]/85">
                An Khang Thịnh Vượng – Vạn Sự Như Ý cùng NOVA ÁO DÀI.
              </p>
              <button
                onClick={handleFireworks}
                className="mt-2.5 inline-flex items-center gap-1 rounded-full bg-[#D4AF37] px-3 py-1 text-[11px] font-bold text-[#2A1810] transition hover:bg-[#F3E5AB]"
              >
                <Sparkles className="h-3 w-3" /> Bắn pháo hoa
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
