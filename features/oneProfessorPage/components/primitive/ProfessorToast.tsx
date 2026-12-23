'use client';

interface ProfessorToastProps {
  message: string | null;
}

export function ProfessorToast({ message }: ProfessorToastProps) {
  if (!message) return null;

  return (
    <div
      role='status'
      aria-live='polite'
      className='fixed bottom-20 right-4 z-[60] max-w-sm bg-slate-900 text-white text-xs font-semibold px-4 py-3 rounded-xl shadow-2xl border border-slate-700 flex items-center gap-2.5'
    >
      <svg
        className='w-4 h-4 text-emerald-400 shrink-0'
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth={2.5}
        strokeLinecap='round'
        strokeLinejoin='round'
        aria-hidden='true'
      >
        <polyline points='20 6 9 17 4 12' />
      </svg>
      <span>{message}</span>
    </div>
  );
}
