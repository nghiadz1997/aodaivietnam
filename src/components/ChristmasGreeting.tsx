import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ChristmasGreeting: React.FC = () => {
  const [visible, setVisible] = useState(true);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, x: -40, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: -40, scale: 0.9 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="fixed bottom-5 left-5 z-40 max-w-xs overflow-hidden rounded-2xl border border-[#D4AF37]/60 bg-gradient-to-br from-[#163020] via-[#1E3F2B] to-[#0F2417] p-4 text-[#FFF8EE] shadow-2xl"
        >
          <button
            onClick={() => setVisible(false)}
            aria-label="Đóng lời chúc Giáng Sinh"
            className="absolute right-2.5 top-2.5 rounded-full p-1 text-[#FFF8EE]/70 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>

          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[#D4AF37]/20 text-[#D4AF37]">
              <Sparkles className="h-5 w-5 animate-pulse" />
            </div>
            <div>
              <p className="text-[10px] font-bold tracking-[0.22em] text-[#D4AF37] uppercase">
                Merry Christmas 2026
              </p>
              <h4 className="mt-0.5 font-serif text-base font-bold text-white">
                Giáng Sinh An Lành
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-[#FFF8EE]/80">
                Đón mùa lễ hội rực rỡ &amp; sắm sớm Áo Dài Tết 2027 giảm đến 30%.
              </p>
              <Link
                to="/shop"
                className="mt-2.5 inline-block text-[11px] font-bold text-[#D4AF37] underline-offset-4 hover:underline"
              >
                Khám phá ngay →
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
