import { StatCard } from '../primitive/StatCard';
import type { HomeCopy } from '../../types';

interface StatsStripProps {
  copy: Pick<HomeCopy, 'statUnis' | 'statReviews' | 'statAnon'>;
}

export function StatsStrip({ copy }: StatsStripProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          value="40+"
          label={copy.statUnis}
          iconBgClass="bg-brand-indigo-soft"
          iconTextClass="text-brand-indigo"
          icon={
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-4h6v4" />
            </svg>
          }
        />
        <StatCard
          value="12,000+"
          label={copy.statReviews}
          iconBgClass="bg-brand-crimson-soft"
          iconTextClass="text-brand-crimson"
          icon={
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          }
        />
        <StatCard
          value="100%"
          label={copy.statAnon}
          iconBgClass="bg-rating-good-bg"
          iconTextClass="text-rating-good"
          icon={
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          }
        />
      </div>
    </div>
  );
}
