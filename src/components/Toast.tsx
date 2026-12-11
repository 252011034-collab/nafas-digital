"use client";

import { AnimatePresence, motion } from "framer-motion";

interface ToastProps {
  message: string;
  visible: boolean;
}

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function Toast({ message, visible }: ToastProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
          className="fixed bottom-6 right-6 z-50 bg-[#16211A] text-white px-6 py-4 shadow-2xl border border-white/10 rounded-sm flex items-center gap-3"
        >
          <span className="material-symbols-outlined text-[#2E4A36] text-xl shrink-0" aria-hidden="true">
            verified
          </span>
          <span className="font-headline text-sm font-bold tracking-tight">
            {message}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
