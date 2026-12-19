interface RatingBadgeProps {
  score: number;
  suffix?: string;
  className?: string;
}

export function RatingBadge({ score, suffix, className = '' }: RatingBadgeProps) {
  const toneClass =
    score >= 4.0
      ? 'bg-rating-good-bg text-emerald-800'
      : score >= 3.0
        ? 'bg-rating-mid-bg text-amber-800'
        : 'bg-rating-bad-bg text-rose-800';

  return (
    <span
      className={`px-2.5 py-1 rounded-lg text-xs font-extrabold whitespace-nowrap ${toneClass} ${className}`}
    >
      {score.toFixed(1)}
      {suffix ? ` ${suffix}` : ''}
    </span>
  );
}
