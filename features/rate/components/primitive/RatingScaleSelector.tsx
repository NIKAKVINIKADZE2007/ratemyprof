'use client';

interface RatingScaleSelectorProps {
  id: string;
  label: string;
  required?: boolean;
  value: number | null;
  onChange: (score: number) => void;
  tone: 'quality' | 'difficulty';
  scaleLabels: Record<number, string>;
  error?: string;
}

const SCORES = [1, 2, 3, 4, 5] as const;

function getActiveClasses(score: number, tone: 'quality' | 'difficulty') {
  if (tone === 'quality') {
    if (score >= 4)
      return 'bg-emerald-600 border-emerald-600 text-white shadow-sm';
    if (score === 3)
      return 'bg-amber-500 border-amber-500 text-white shadow-sm';
    return 'bg-brand-crimson border-brand-crimson text-white shadow-sm';
  }

  if (score >= 4)
    return 'bg-brand-crimson border-brand-crimson text-white shadow-sm';
  if (score === 3) return 'bg-amber-500 border-amber-500 text-white shadow-sm';
  return 'bg-emerald-600 border-emerald-600 text-white shadow-sm';
}

export function RatingScaleSelector({
  id,
  label,
  required = false,
  value,
  onChange,
  tone,
  scaleLabels,
  error,
}: RatingScaleSelectorProps) {
  return (
    <div>
      <div className='flex items-center justify-between gap-2 mb-2'>
        <span id={`${id}-label`} className='text-sm font-bold text-slate-900'>
          {label}
          {required && <span className='text-brand-crimson ml-0.5'>*</span>}
        </span>
        {value !== null && (
          <span className='text-xs font-bold text-slate-600'>
            {value} — {scaleLabels[value]}
          </span>
        )}
      </div>

      <div
        role='radiogroup'
        aria-labelledby={`${id}-label`}
        className='grid grid-cols-5 gap-2'
      >
        {SCORES.map((score) => {
          const selected = value === score;
          return (
            <button
              key={score}
              type='button'
              role='radio'
              aria-checked={selected}
              aria-label={`${score} - ${scaleLabels[score]}`}
              onClick={() => onChange(score)}
              className={`h-12 rounded-xl border text-base font-extrabold transition-all focus:outline-none focus:ring-2 focus:ring-brand-indigo/25 ${
                selected
                  ? getActiveClasses(score, tone)
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-white hover:border-slate-300'
              }`}
            >
              {score}
            </button>
          );
        })}
      </div>

      <div className='flex items-center justify-between text-[11px] font-medium text-slate-500 mt-1.5 px-0.5'>
        <span>1 — {scaleLabels[1]}</span>
        <span>5 — {scaleLabels[5]}</span>
      </div>

      {error && (
        <p
          role='alert'
          className='text-xs font-semibold text-brand-crimson mt-1.5'
        >
          {error}
        </p>
      )}
    </div>
  );
}
