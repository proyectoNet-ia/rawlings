import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';

export function ToastContainer() {
  const { toasts, dismissToast } = useSiteContent();

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed bottom-5 right-5 z-50 flex w-full max-w-sm flex-col gap-2.5 px-4 sm:px-0"
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const isSuccess = toast.type === 'success';
          const isError = toast.type === 'error';

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className={`pointer-events-auto flex items-start gap-3 rounded-lg border px-4 py-3 text-sm shadow-lg ${
                isSuccess
                  ? 'border-emerald-200 bg-white text-slate-900'
                  : isError
                    ? 'border-red-200 bg-white text-slate-900'
                    : 'border-slate-200 bg-navy-900 text-white'
              }`}
              role="status"
            >
              <span className="mt-0.5 shrink-0">
                {isSuccess ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                ) : isError ? (
                  <AlertCircle className="h-4 w-4 text-red-600" />
                ) : (
                  <Info className="h-4 w-4 text-gold-400" />
                )}
              </span>
              <p className="flex-1 leading-snug">{toast.message}</p>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                className={`rounded p-0.5 transition ${
                  isSuccess || isError
                    ? 'text-slate-400 hover:bg-slate-100 hover:text-slate-700'
                    : 'text-slate-300 hover:bg-navy-800 hover:text-white'
                }`}
                aria-label="Dismiss notification"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
