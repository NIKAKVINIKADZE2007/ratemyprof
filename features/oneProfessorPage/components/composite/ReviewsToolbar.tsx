'use client';

import { useTranslations } from 'next-intl';
import type {
  ProfessorDetailTagKey,
  ProfessorReview,
  ReviewSortKey,
} from '../../types';

interface ReviewsToolbarProps {
  courses: string[];
  filteredReviews: ProfessorReview[];
  courseFilter: string;
  starFilter: number | null;
  tagFilter: ProfessorDetailTagKey | null;
  sortBy: ReviewSortKey;
  onCourseFilterChange: (value: string) => void;
  onStarFilterClear: () => void;
  onTagFilterClear: () => void;
  onClearAllFilters: () => void;
  onSortChange: (value: ReviewSortKey) => void;
}

export function ReviewsToolbar({
  courses,
  filteredReviews,
  courseFilter,
  starFilter,
  tagFilter,
  sortBy,
  onCourseFilterChange,
  onStarFilterClear,
  onTagFilterClear,
  onClearAllFilters,
  onSortChange,
}: ReviewsToolbarProps) {
  const t = useTranslations('professorDetail');

  const hasFilters =
    courseFilter !== 'all' || starFilter !== null || tagFilter !== null;

  const mandatoryPct = filteredReviews.length
    ? Math.round(
        (filteredReviews.filter((review) => review.attendanceMandatory)
          .length /
          filteredReviews.length) *
          100,
      )
    : 0;

  const gradeCounts: Record<string, number> = {};
  filteredReviews.forEach((review) => {
    if (review.grade) {
      gradeCounts[review.grade] = (gradeCounts[review.grade] || 0) + 1;
    }
  });
  const commonGrade =
    Object.entries(gradeCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? '—';

  return (
    <>
      <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-3'>
        <div className='flex flex-wrap items-center gap-2'>
          <h2 className='text-xl font-extrabold text-slate-900'>
            {t('toolbar.count', { count: filteredReviews.length })}
          </h2>

          {starFilter !== null && (
            <button
              type='button'
              onClick={onStarFilterClear}
              className='px-2.5 py-1 rounded-full bg-brand-indigo-soft text-brand-indigo text-xs font-bold cursor-pointer'
            >
              {t('toolbar.starChip', { star: starFilter })} ×
            </button>
          )}
          {courseFilter !== 'all' && (
            <button
              type='button'
              onClick={() => onCourseFilterChange('all')}
              className='px-2.5 py-1 rounded-full bg-brand-indigo-soft text-brand-indigo text-xs font-bold cursor-pointer'
            >
              {courseFilter} ×
            </button>
          )}
          {tagFilter !== null && (
            <button
              type='button'
              onClick={onTagFilterClear}
              className='px-2.5 py-1 rounded-full bg-brand-indigo-soft text-brand-indigo text-xs font-bold cursor-pointer'
            >
              {t(`tags.${tagFilter}`)} ×
            </button>
          )}
          {hasFilters && (
            <button
              type='button'
              onClick={onClearAllFilters}
              className='text-xs font-bold text-brand-crimson hover:underline px-1 cursor-pointer'
            >
              {t('toolbar.clearAll')}
            </button>
          )}
        </div>

        <div className='flex flex-wrap items-center gap-2'>
          <select
            value={courseFilter}
            onChange={(event) => onCourseFilterChange(event.target.value)}
            aria-label={t('toolbar.allCourses')}
            className='h-9 px-3 rounded-xl border border-surface-border bg-white text-xs font-bold text-slate-900 focus:outline-none focus:border-brand-indigo'
          >
            <option value='all'>{t('toolbar.allCourses')}</option>
            {courses.map((course) => (
              <option key={course} value={course}>
                {course}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(event) =>
              onSortChange(event.target.value as ReviewSortKey)
            }
            aria-label={t('toolbar.sortNewest')}
            className='h-9 px-3 rounded-xl border border-surface-border bg-white text-xs font-bold text-slate-900 focus:outline-none focus:border-brand-indigo'
          >
            <option value='newest'>{t('toolbar.sortNewest')}</option>
            <option value='highest'>{t('toolbar.sortHighest')}</option>
            <option value='lowest'>{t('toolbar.sortLowest')}</option>
            <option value='helpful'>{t('toolbar.sortHelpful')}</option>
          </select>
        </div>
      </div>

      {filteredReviews.length > 0 && (
        <div className='inline-flex flex-wrap items-center gap-4 px-4 py-2 rounded-xl bg-white border border-surface-border text-xs'>
          <span className='text-slate-500'>
            {t('toolbar.mandatoryPct')}:{' '}
            <strong className='text-slate-900 tabular-nums'>
              {mandatoryPct}%
            </strong>
          </span>
          <span className='text-slate-300'>|</span>
          <span className='text-slate-500'>
            {t('toolbar.commonGrade')}:{' '}
            <strong className='text-slate-900'>{commonGrade}</strong>
          </span>
        </div>
      )}
    </>
  );
}
