'use client';

import type { ToastState } from '../../types';

interface ToastNotificationProps {
  toast: ToastState;
  onDismiss: () => void;
}

export function ToastNotification({
  toast,
  onDismiss,
}: ToastNotificationProps) {
  if (!toast) return null;

  const handleUndo = () => {
    toast.onUndo?.();
    onDismiss();
  };

  return (
    <div
      className='fixed bottom-6 right-4 z-[60] max-w-sm bg-ink text-white text-xs font-semibold px-4 py-3 rounded-xl shadow-2xl border border-slate-700 flex items-center gap-3'
      role='status'
      aria-live='polite'
    >
      <span>{toast.message}</span>
      {toast.onUndo && toast.undoLabel ? (
        <button
          type='button'
          onClick={handleUndo}
          className='px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-amber-300 font-extrabold transition cursor-pointer shrink-0'
        >
          {toast.undoLabel}
        </button>
      ) : null}
    </div>
  );
}
