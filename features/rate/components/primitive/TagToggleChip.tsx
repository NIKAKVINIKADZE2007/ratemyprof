interface TagToggleChipProps {
  label: string;
  selected: boolean;
  onClick: () => void;
}

export function TagToggleChip({
  label,
  selected,
  onClick,
}: TagToggleChipProps) {
  return (
    <button
      type='button'
      aria-pressed={selected}
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border transition-all ${
        selected
          ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 hover:border-slate-300'
      }`}
    >
      {selected && (
        <svg
          className='w-3.5 h-3.5 shrink-0'
          fill='none'
          stroke='currentColor'
          strokeWidth={3}
          viewBox='0 0 24 24'
        >
          <path d='m5 12 5 5L20 7' />
        </svg>
      )}
      <span>{label}</span>
    </button>
  );
}
