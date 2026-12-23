import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { ReservationForm } from './ReservationForm';
import { LomaLogo } from './LomaLogo';

interface ReservationModalProps {
  open: boolean;
  onClose: () => void;
}

export const ReservationModal: React.FC<ReservationModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reserve-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          onClick={onClose}
          className="fixed inset-0 z-[80] bg-espresso/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl bg-alabaster text-ink-dark border border-espresso/12 rounded-sm shadow-2xl p-6 sm:p-9 my-auto"
          >
            <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-espresso/12">
              <div>
                <LomaLogo tone="dark" size="sm" />
                <h2
                  id="reserve-modal-title"
                  className="font-serif text-[30px] leading-tight text-ink-dark mt-4"
                >
                  Reserve your <em className="italic text-terracotta-deep">table.</em>
                </h2>
                <p className="text-[13px] font-light text-ink-muted mt-1">
                  Open daily, 10:00 AM – 11:00 PM · Market Yard, Pune
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close reservation dialog"
                className="h-9 w-9 rounded-full border border-espresso/15 flex items-center justify-center text-espresso hover:bg-espresso/5 transition-colors shrink-0"
              >
                <X className="h-4 w-4 stroke-[1.5]" />
              </button>
            </div>

            <ReservationForm compact />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
