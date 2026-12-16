import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, AlertCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ToastContainer: React.FC = () => {
  const { toasts } = useStore();

  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-50 flex flex-col gap-2">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className={`pointer-events-auto flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium shadow-xl backdrop-blur-md ${
              t.type === 'success'
                ? 'border-[#D4AF37]/50 bg-[#2A1810]/95 text-[#FFF8EE]'
                : t.type === 'error'
                ? 'border-red-400 bg-[#A50021] text-white'
                : 'border-[#D4AF37]/40 bg-[#FFF8EE]/95 text-[#2A1810]'
            }`}
          >
            {t.type === 'success' && <CheckCircle2 className="h-4 w-4 text-[#D4AF37]" />}
            {t.type === 'error' && <AlertCircle className="h-4 w-4 text-white" />}
            {t.type === 'info' && <Info className="h-4 w-4 text-[#A50021]" />}
            <span>{t.text}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
