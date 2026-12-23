'use client';

import { useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import type {
  Locale,
  Review,
  ReviewFilter,
  ReviewSort,
  TagOption,
  University,
} from '../../types';
import { computeCampusOverall, getUniversityBySlug } from '../../utils';
import { EmptyStateCard } from '../primitive/EmptyStateCard';
import { ReviewCard } from './ReviewCard';

interface ReviewsTabProps {
  reviews: Review[];
  locale: Locale;
  universities: University[];
  availableTags: TagOption[];
  onEditReview: (review: Review) => void;
  onDeleteReview: (review: Review) => void;
  onOpenRateNew: () => void;
}

export function ReviewsTab({
  reviews,
  locale,
  universities,
  availableTags,
  onEditReview,
  onDeleteReview,
  onOpenRateNew,
}: ReviewsTabProps) {
  const t = useTranslations('dashboard');
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const [sort, setSort] = useState<ReviewSort>('newest');

  const pendingReviews = useMemo(
    () => reviews.filter((r) => r.status === 'under_review'),
    [reviews],
  );

  const visibleReviews = useMemo(() => {
    const filtered = reviews.filter((r) =>
      filter === 'all' ? true : r.type === filter,
    );

    return [...filtered].sort((a, b) => {
      if (sort === 'highest') {
        const scoreA =
          a.type === 'campus' ? computeCampusOverall(a.metrics) : a.quality;
        const scoreB =
          b.type === 'campus' ? computeCampusOverall(b.metrics) : b.quality;
        return scoreB - scoreA;
      }
      if (sort === 'helpful') {
        return b.helpful - a.helpful;
      }
      return b.date.localeCompare(a.date);
    });
  }, [reviews, filter, sort]);

  const filterOptions: { id: ReviewFilter; label: string }[] = [
    { id: 'all', label: t('reviews.filterAll') },
    { id: 'professor', label: t('reviews.filterProf') },
    { id: 'campus', label: t('reviews.filterCampus') },
  ];

  const isFilteredEmpty = reviews.length > 0 && filter !== 'all';

  return (
    <div className='space-y-5'>
      {/* Moderation Banner */}
      {pendingReviews.length > 0 ? (
        <div className='rounded-2xl bg-amber-50 border border-amber-300 p-4 flex items-start gap-3'>
          <div className='w-9 h-9 rounded-xl bg-amber-100 border border-amber-200 flex items-center justify-center text-amber-700 shrink-0'>
            <svg
              className='w-5 h-5'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
              aria-hidden='true'
            >
              <path d='M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z' />
              <line x1='12' y1='9' x2='12' y2='13' />
              <line x1='12' y1='17' x2='12.01' y2='17' />
            </svg>
          </div>
          <div>
            <h3 className='text-sm font-extrabold text-amber-950'>
              {t('reviews.modAlertTitle', { count: pendingReviews.length })}
            </h3>
            <p className='text-xs text-amber-900/90 mt-0.5 leading-relaxed'>
              {t('reviews.modAlertBody', {
                name: pendingReviews[0].targetName[locale],
              })}
            </p>
          </div>
        </div>
      ) : null}

      {/* Filter & Sort Toolbar */}
      <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-3'>
        <div className='flex flex-wrap items-center gap-1.5'>
          {filterOptions.map((option) => (
            <button
              key={option.id}
              type='button'
              onClick={() => setFilter(option.id)}
              className={`h-8 px-3.5 rounded-full text-xs font-bold border transition cursor-pointer ${
                filter === option.id
                  ? 'bg-brand-indigo text-white border-brand-indigo'
                  : 'bg-white text-slate-600 border-surface-border hover:text-ink'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className='flex items-center gap-2'>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as ReviewSort)}
            aria-label={t('reviews.sortNewest')}
            className='h-9 px-3 rounded-xl border border-surface-border bg-white text-xs font-bold text-ink focus:outline-none focus:border-brand-indigo'
          >
            <option value='newest'>{t('reviews.sortNewest')}</option>
            <option value='highest'>{t('reviews.sortHighest')}</option>
            <option value='helpful'>{t('reviews.sortHelpful')}</option>
          </select>

          <button
            type='button'
            onClick={onOpenRateNew}
            className='h-9 px-4 rounded-full bg-crimson hover:bg-crimson-dark text-white text-xs font-bold transition shrink-0 cursor-pointer'
          >
            {t('reviews.rateNew')}
          </button>
        </div>
      </div>

      {/* Review List or Empty State */}
      {visibleReviews.length === 0 ? (
        <EmptyStateCard
          icon={
            <svg
              className='w-6 h-6'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
              aria-hidden='true'
            >
              <path d='M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z' />
            </svg>
          }
          title={t('reviews.emptyTitle')}
          body={t('reviews.emptyBody')}
          ctaLabel={
            isFilteredEmpty ? t('reviews.clearFilter') : t('reviews.emptyCta')
          }
          onCtaClick={isFilteredEmpty ? () => setFilter('all') : onOpenRateNew}
        />
      ) : (
        <div className='space-y-4'>
          {visibleReviews.map((review) => (
            <ReviewCard
              key={review.id}
              review={review}
              locale={locale}
              university={getUniversityBySlug(review.uniSlug, universities)}
              availableTags={availableTags}
              onEdit={onEditReview}
              onDelete={onDeleteReview}
            />
          ))}
        </div>
      )}
    </div>
  );
}
