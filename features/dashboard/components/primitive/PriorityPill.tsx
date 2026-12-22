import type { PriorityLevel } from '../../types';

const PRIORITY_STYLES: Record<PriorityLevel, string> = {
  top: 'bg-brand-indigo-soft text-brand-indigo border-indigo-200',
  spring: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  backup: 'bg-slate-100 text-slate-600 border-slate-200',
};

interface PriorityPillProps {
  priority: PriorityLevel;
  label: string;
  onClick?: () => void;
  title?: string;
}

export function PriorityPill({
  priority,
  label,
  onClick,
  title,
}: PriorityPillProps) {
  const classes = `inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-bold ${PRIORITY_STYLES[priority]}`;

  if (!onClick) {
    return <span className={classes}>{label}</span>;
  }

  return (
    <button
      type='button'
      onClick={onClick}
      title={title}
      className={`${classes} transition hover:opacity-85 cursor-pointer`}
    >
      <span>{label}</span>
      <svg
        className='w-3 h-3 opacity-60'
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='2.5'
        strokeLinecap='round'
        strokeLinejoin='round'
        aria-hidden='true'
      >
        <polyline points='23 4 23 10 17 10' />
        <path d='M20.49 15a9 9 0 1 1-2.12-9.36L23 10' />
      </svg>
    </button>
  );
}
