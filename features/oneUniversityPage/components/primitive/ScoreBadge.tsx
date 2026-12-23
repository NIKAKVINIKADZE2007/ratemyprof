import { scoreBoxClass } from '../../data';

interface ScoreBadgeProps {
  score: number;
  className?: string;
}

export function ScoreBadge({ score, className = '' }: ScoreBadgeProps) {
  return (
    <div
      className={`flex items-center justify-center font-extrabold tabular-nums ${scoreBoxClass(score)} ${className}`}
    >
      {score.toFixed(1)}
    </div>
  );
}
