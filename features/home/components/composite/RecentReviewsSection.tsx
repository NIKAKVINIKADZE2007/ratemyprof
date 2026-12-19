import Link from 'next/link';
import { RatingBadge } from '../primitive/RatingBadge';
import type { HomeCopy, RecentReviewCardData } from '../../types';

interface RecentReviewsSectionProps {
  reviews: RecentReviewCardData[];
  copy: Pick<HomeCopy, 'recentReviewsTitle' | 'recentReviewsSub' | 'writeReviewBtn'>;
}

export function RecentReviewsSection({
  reviews,
  copy,
}: RecentReviewsSectionProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {copy.recentReviewsTitle}
          </h2>
          <p className="text-sm text-slate-600 mt-1">{copy.recentReviewsSub}</p>
        </div>
        <Link
          href="/rate"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-crimson text-white text-sm font-bold hover:bg-brand-crimson-dark transition-colors w-fit"
        >
          <span>{copy.writeReviewBtn}</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {reviews.map((review) => (
          <Link
            key={review.id}
            href={`/professors/${review.professorId}`}
            className="bg-white rounded-2xl border border-surface-border p-5 shadow-card hover:shadow-card-hover transition-all flex flex-col h-full"
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-bold">
                  {review.uniCode}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-brand-indigo-soft text-brand-indigo text-[11px] font-bold">
                  {review.course}
                </span>
              </div>
              <RatingBadge score={review.quality} suffix="/ 5" />
            </div>

            <h3 className="text-sm font-extrabold text-slate-900 mb-1">
              {review.professorName}
            </h3>

            <p className="text-xs text-slate-600 leading-relaxed flex-1 mb-4">
              &ldquo;{review.comment}&rdquo;
            </p>

            <div className="flex flex-wrap gap-1.5 mt-auto">
              {review.tags.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-semibold"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
