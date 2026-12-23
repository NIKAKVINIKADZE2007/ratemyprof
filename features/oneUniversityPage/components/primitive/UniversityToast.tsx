'use client';

interface UniversityToastProps {
  message: string | null;
}

export function UniversityToast({ message }: UniversityToastProps) {
  if (!message) return null;

  return (
    <div
      role='status'
      aria-live='polite'
      className='fixed top-20 right-4 z-[60] max-w-sm bg-slate-900 text-white text-xs font-semibold px-4 py-3 rounded-xl shadow-xl border border-slate-700'
    >
      {message}
    </div>
  );
}
