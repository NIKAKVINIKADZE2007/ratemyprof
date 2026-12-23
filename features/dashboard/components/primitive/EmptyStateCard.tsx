import type { ReactNode } from 'react';

interface EmptyStateCardProps {
  icon: ReactNode;
  title: string;
  body: string;
  ctaLabel: string;
  onCtaClick: () => void;
}

export function EmptyStateCard({
  icon,
  title,
  body,
  ctaLabel,
  onCtaClick,
}: EmptyStateCardProps) {
  return (
    <div className='rounded-2xl border-2 border-dashed border-slate-300 bg-white p-10 text-center'>
      <div className='mx-auto w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400'>
        {icon}
      </div>
      <h3 className='mt-4 text-base font-extrabold text-ink'>{title}</h3>
      <p className='mt-1.5 text-sm text-slate-500 max-w-md mx-auto'>{body}</p>
      <button
        type='button'
        onClick={onCtaClick}
        className='mt-5 h-10 px-6 rounded-full bg-crimson hover:bg-crimson-dark text-white text-xs font-bold transition cursor-pointer'
      >
        {ctaLabel}
      </button>
    </div>
  );
}
