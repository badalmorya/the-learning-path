import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { EASE_EDITORIAL } from './Motion';

export const ToastStack: React.FC = () => {
  const { toasts, dismissToast } = useProgress();

  return (
    <div
      className="no-print pointer-events-none fixed bottom-5 left-1/2 z-50 flex w-[calc(100%-2.5rem)] max-w-xs -translate-x-1/2 flex-col gap-2"
      aria-live="polite"
    >
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
            className="pointer-events-auto flex items-start justify-between gap-3 rounded-2xl border border-parchment-border bg-white px-4 py-3 text-ink shadow-paper"
          >
            <div className="min-w-0">
              <div className="text-xs font-semibold leading-snug">{t.title}</div>
              {t.subtitle && (
                <div className="mt-0.5 text-[11px] text-ink-muted">{t.subtitle}</div>
              )}
            </div>
            <button
              onClick={() => dismissToast(t.id)}
              aria-label="Dismiss notification"
              className="rounded p-0.5 text-ink-subtle hover:bg-parchment-warm hover:text-ink"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
