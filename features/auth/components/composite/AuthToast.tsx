'use client';

import type { ToastItem, ToastTone } from '../../types';

interface AuthToastProps {
  toasts: ToastItem[];
}

const TOAST_STYLES: Record<ToastTone, string> = {
  success:
    'bg-slate-900 dark:bg-emerald-600 text-white border-slate-800 dark:border-emerald-500',
  error: 'bg-rose-600 text-white border-rose-500',
  info: 'bg-amber-600 text-white border-amber-500',
};

export function AuthToast({ toasts }: AuthToastProps) {
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live='polite'
      className='fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none max-w-[90vw]'
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`pointer-events-auto px-4 py-3 rounded-2xl shadow-xl border text-xs sm:text-sm font-semibold animate-fade-in ${TOAST_STYLES[toast.tone]}`}
        >
          {toast.message}
        </div>
      ))}
    </div>
  );
}
