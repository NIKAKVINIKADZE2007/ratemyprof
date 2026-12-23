import type { ReviewStatus } from '../../types';

interface StatusBadgeProps {
  status: ReviewStatus;
  label: string;
}

export function StatusBadge({ status, label }: StatusBadgeProps) {
  const styles =
    status === 'under_review'
      ? 'bg-amber-50 border-amber-200 text-amber-800'
      : 'bg-emerald-50 border-emerald-200 text-emerald-700';

  return (
    <span
      className={`px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${styles}`}
    >
      {label}
    </span>
  );
}
