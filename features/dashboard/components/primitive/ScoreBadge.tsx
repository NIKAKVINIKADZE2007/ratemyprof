import { getScoreBoxClass } from '../../utils';

interface ScoreBadgeProps {
  score: number;
  label?: string;
  size?: 'md' | 'lg';
}

export function ScoreBadge({ score, label, size = 'md' }: ScoreBadgeProps) {
  const sizeClass = size === 'lg' ? 'w-16 h-16 text-2xl' : 'w-14 h-14 text-lg';

  return (
    <div className='flex flex-col items-center shrink-0'>
      <div
        className={`${sizeClass} rounded-xl flex items-center justify-center font-extrabold tabular-nums ${getScoreBoxClass(score)}`}
      >
        {score.toFixed(1)}
      </div>
      {label ? (
        <span className='mt-1 text-[10px] font-bold uppercase tracking-wider text-slate-400'>
          {label}
        </span>
      ) : null}
    </div>
  );
}
