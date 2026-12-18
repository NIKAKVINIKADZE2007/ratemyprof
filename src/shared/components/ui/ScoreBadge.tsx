interface ScoreBadgeProps {
  score: number;
  size?: 'sm' | 'md';
}

function toneFor(score: number): string {
  if (score >= 4.2) return 'border-emerald-200 bg-emerald-50 text-emerald-700';
  if (score >= 3.5) return 'border-amber-200 bg-amber-50 text-amber-700';
  return 'border-rose-200 bg-rose-50 text-rose-700';
}

export function ScoreBadge({ score, size = 'md' }: ScoreBadgeProps) {
  const dims =
    size === 'sm'
      ? 'h-10 w-10 rounded-lg text-sm'
      : 'h-12 w-12 rounded-xl text-base';

  return (
    <div
      className={`flex shrink-0 items-center justify-center border font-extrabold leading-none ${dims} ${toneFor(score)}`}
    >
      {score.toFixed(1)}
    </div>
  );
}
