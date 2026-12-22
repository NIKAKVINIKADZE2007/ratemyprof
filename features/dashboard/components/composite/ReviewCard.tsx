'use client';

import { useTranslations } from 'next-intl';
import type { Locale, Review, TagOption, University } from '../../types';
import {
  METRIC_LEFT,
  METRIC_RIGHT,
  computeCampusOverall,
  formatReviewDate,
} from '../../utils';
import { ScoreBadge } from '../primitive/ScoreBadge';
import { SegmentMeter } from '../primitive/SegmentMeter';
import { StatusBadge } from '../primitive/StatusBadge';

interface ReviewCardProps {
  review: Review;
  locale: Locale;
  university: University;
  availableTags: TagOption[];
  onEdit: (review: Review) => void;
  onDelete: (review: Review) => void;
}

export function ReviewCard({
  review,
  locale,
  university,
  availableTags,
  onEdit,
  onDelete,
}: ReviewCardProps) {
  const t = useTranslations('dashboard');

  const isCampus = review.type === 'campus';
  const isPending = review.status === 'under_review';
  const score = isCampus
    ? computeCampusOverall(review.metrics)
    : review.quality;

  return (
    <article
      className={`rounded-2xl bg-white border p-5 shadow-sm ${
        isPending
          ? 'border-amber-300 ring-1 ring-amber-200'
          : 'border-surface-border'
      }`}
    >
      {/* Header */}
      <div className='flex items-start justify-between gap-4'>
        <div className='flex items-start gap-3.5 min-w-0'>
          <ScoreBadge
            score={score}
            label={isCampus ? t('reviews.overall') : t('reviews.quality')}
          />

          <div className='min-w-0'>
            <div className='flex flex-wrap items-center gap-2'>
              <h3 className='text-base font-extrabold text-ink leading-snug'>
                {review.targetName[locale]}
              </h3>
              {isCampus ? (
                <span className='px-2 py-0.5 rounded-full bg-brand-indigo-soft border border-indigo-200 text-brand-indigo text-[11px] font-bold'>
                  {t('reviews.campusBadge')}
                </span>
              ) : null}
              <StatusBadge
                status={review.status}
                label={
                  isPending
                    ? t('reviews.statusUnderReview')
                    : t('reviews.statusPublished')
                }
              />
            </div>

            <p className='mt-1 text-xs font-medium text-slate-500'>
              {university.shortName}
              {!isCampus && review.courseCode
                ? ` · ${review.courseCode}`
                : ''}{' '}
              · {formatReviewDate(review.date, locale)}
            </p>
          </div>
        </div>
      </div>

      {/* Review Body */}
      <p className='mt-3.5 text-sm leading-relaxed text-slate-700'>
        {review.comment[locale]}
      </p>

      {/* Metrics or Professor Metadata */}
      {isCampus ? (
        <div className='mt-4 rounded-xl bg-surface border border-surface-border p-3.5'>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2'>
            <div className='space-y-2'>
              {METRIC_LEFT.map((key) => (
                <SegmentMeter
                  key={key}
                  label={t(`metrics.${key}`)}
                  value={review.metrics[key]}
                />
              ))}
            </div>
            <div className='space-y-2'>
              {METRIC_RIGHT.map((key) => (
                <SegmentMeter
                  key={key}
                  label={t(`metrics.${key}`)}
                  value={review.metrics[key]}
                />
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className='mt-3 flex flex-wrap items-center gap-2 text-xs'>
          <span className='px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-semibold'>
            {t('reviews.difficulty')}:{' '}
            <strong className='text-ink tabular-nums'>
              {review.difficulty.toFixed(1)} / 5
            </strong>
          </span>
          <span className='px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-semibold'>
            {t('reviews.wouldTakeAgain')}:{' '}
            <strong className='text-ink'>
              {review.wouldTakeAgain ? t('reviews.yes') : t('reviews.no')}
            </strong>
          </span>
          {review.tags.map((tagId) => {
            const tag = availableTags.find((item) => item.id === tagId);
            if (!tag) return null;
            return (
              <span
                key={tagId}
                className='px-2.5 py-0.5 rounded-full bg-brand-indigo-soft text-brand-indigo font-semibold'
              >
                {tag.label[locale]}
              </span>
            );
          })}
        </div>
      )}

      {/* Moderation Hint */}
      {isPending ? (
        <div className='mt-3 px-3 py-2 rounded-xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-900'>
          {t('reviews.modHint')}
        </div>
      ) : null}

      {/* Footer Actions */}
      <div className='mt-4 pt-3.5 border-t border-surface-border flex flex-wrap items-center justify-between gap-3'>
        <div className='flex flex-wrap items-center gap-3 text-xs text-slate-500'>
          <span className='inline-flex items-center gap-1 font-semibold text-slate-700'>
            <svg
              className='w-3.5 h-3.5 text-emerald-600'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
              aria-hidden='true'
            >
              <path d='M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3' />
            </svg>
            {t('reviews.helpfulCount', { count: review.helpful })}
          </span>
          <span className='inline-flex items-center gap-1'>
            <svg
              className='w-3.5 h-3.5 text-slate-400'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
              aria-hidden='true'
            >
              <rect x='3' y='11' width='18' height='11' rx='2' ry='2' />
              <path d='M7 11V7a5 5 0 0 1 10 0v4' />
            </svg>
            {t('reviews.anonymous')}
          </span>
        </div>

        <div className='flex items-center gap-2'>
          <button
            type='button'
            onClick={() => onEdit(review)}
            className='inline-flex items-center gap-1.5 h-8 px-3 rounded-lg border border-surface-border bg-white hover:bg-slate-50 text-xs font-bold text-ink transition cursor-pointer'
          >
            <svg
              className='w-3.5 h-3.5 text-brand-indigo'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
              aria-hidden='true'
            >
              <path d='M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7' />
              <path d='M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z' />
            </svg>
            {t('reviews.edit')}
          </button>

          <button
            type='button'
            onClick={() => onDelete(review)}
            className='inline-flex items-center gap-1.5 h-8 px-3 rounded-lg border border-surface-border bg-white hover:bg-rose-50 hover:border-rose-200 hover:text-crimson text-xs font-bold text-slate-600 transition cursor-pointer'
          >
            <svg
              className='w-3.5 h-3.5'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
              aria-hidden='true'
            >
              <polyline points='3 6 5 6 21 6' />
              <path d='M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6' />
            </svg>
            {t('reviews.delete')}
          </button>
        </div>
      </div>
    </article>
  );
}
