'use client';

import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useLocale, useTranslations } from 'next-intl';
import {
  METRIC_LEFT,
  METRIC_RIGHT,
  computeOverall,
  formatReviewDate,
} from '../../data';
import { reportReviewSchema, type ReportReviewValues } from '../../schema';
import type {
  CampusReview,
  Faculty,
  LocaleCode,
  MetricKey,
  ReportReason,
  ReviewSortKey,
  VoteDirection,
} from '../../types';
import { ScoreBadge } from '../primitive/ScoreBadge';
import { SegmentBar } from '../primitive/SegmentBar';

interface CampusReviewsSectionProps {
  reviews: CampusReview[];
  faculties: Faculty[];
  selectedFacultyId: string | null;
  onRateClick: () => void;
  onFlagged: () => void;
}

const REPORT_REASONS: readonly ReportReason[] = [
  'spam',
  'offensive',
  'wrongSchool',
  'personalInfo',
];

const SORT_OPTIONS: ReadonlyArray<{
  key: ReviewSortKey;
  labelKey:
    | 'reviews.sortNewest'
    | 'reviews.sortHighest'
    | 'reviews.sortLowest'
    | 'reviews.sortHelpful';
}> = [
  { key: 'newest', labelKey: 'reviews.sortNewest' },
  { key: 'highest', labelKey: 'reviews.sortHighest' },
  { key: 'lowest', labelKey: 'reviews.sortLowest' },
  { key: 'helpful', labelKey: 'reviews.sortHelpful' },
];

interface InlineReportFormProps {
  reviewId: string;
  onCancel: () => void;
  onSubmitReason: (reason: ReportReason) => void;
}

function InlineReportForm({
  reviewId,
  onCancel,
  onSubmitReason,
}: InlineReportFormProps) {
  const t = useTranslations('universityDetail');
  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<ReportReviewValues>({
    resolver: zodResolver(reportReviewSchema),
    defaultValues: { reason: 'spam' },
  });

  return (
    <form
      onSubmit={handleSubmit((data) => onSubmitReason(data.reason))}
      className='mt-3 p-4 rounded-xl bg-rose-50/60 border border-rose-200 space-y-3'
    >
      <div className='text-xs font-extrabold text-slate-900'>
        {t('reviews.reportTitle')}
      </div>
      <div className='grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700'>
        {REPORT_REASONS.map((reason) => (
          <label
            key={reason}
            htmlFor={`reason-${reviewId}-${reason}`}
            className='flex items-center gap-2 cursor-pointer'
          >
            <input
              id={`reason-${reviewId}-${reason}`}
              type='radio'
              value={reason}
              {...register('reason')}
              className='accent-[#C81E3A]'
            />
            <span>{t(`reviews.reasons.${reason}`)}</span>
          </label>
        ))}
      </div>
      <div className='flex items-center justify-end gap-2 pt-1'>
        <button
          type='button'
          onClick={onCancel}
          className='h-8 px-3 rounded-lg border border-slate-200 bg-white text-xs font-bold text-slate-700 cursor-pointer'
        >
          {t('common.cancel')}
        </button>
        <button
          type='submit'
          disabled={isSubmitting}
          className='h-8 px-3.5 rounded-lg bg-[#C81E3A] hover:bg-[#A6162F] disabled:opacity-60 text-white text-xs font-bold cursor-pointer'
        >
          {t('reviews.reportSubmit')}
        </button>
      </div>
    </form>
  );
}

export function CampusReviewsSection({
  reviews,
  faculties,
  selectedFacultyId,
  onRateClick,
  onFlagged,
}: CampusReviewsSectionProps) {
  const t = useTranslations('universityDetail');
  const locale = (useLocale() === 'ka' ? 'ka' : 'en') as LocaleCode;

  const [sort, setSort] = useState<ReviewSortKey>('newest');
  const [votes, setVotes] = useState<Record<string, VoteDirection | null>>({});
  const [openReportId, setOpenReportId] = useState<string | null>(null);
  const [flaggedReviews, setFlaggedReviews] = useState<
    Record<string, ReportReason>
  >({});

  const visibleReviews = useMemo(() => {
    const base = selectedFacultyId
      ? reviews.filter((r) => r.facultyId === selectedFacultyId)
      : reviews;

    return [...base].sort((a, b) => {
      if (sort === 'highest') {
        return computeOverall(b.metrics) - computeOverall(a.metrics);
      }
      if (sort === 'lowest') {
        return computeOverall(a.metrics) - computeOverall(b.metrics);
      }
      if (sort === 'helpful') {
        return b.helpful - a.helpful;
      }
      return b.date.localeCompare(a.date);
    });
  }, [reviews, selectedFacultyId, sort]);

  function toggleVote(reviewId: string, direction: VoteDirection) {
    setVotes((prev) => ({
      ...prev,
      [reviewId]: prev[reviewId] === direction ? null : direction,
    }));
  }

  function renderMeterColumn(
    keys: readonly MetricKey[],
    metrics: CampusReview['metrics'],
  ) {
    return keys.map((key) => (
      <div key={key} className='flex items-center justify-between gap-2'>
        <span className='text-xs font-semibold text-slate-900 truncate'>
          {t(`metrics.${key}`)}
        </span>
        <SegmentBar value={metrics[key]} />
      </div>
    ));
  }

  return (
    <section
      id='reviews-section'
      aria-label={t('reviews.title', { count: visibleReviews.length })}
      className='scroll-mt-24'
    >
      <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5'>
        <h2 className='text-xl sm:text-2xl font-extrabold text-slate-900'>
          {t('reviews.title', { count: visibleReviews.length })}
        </h2>

        <div className='flex flex-wrap items-center gap-1.5'>
          {SORT_OPTIONS.map((option) => (
            <button
              key={option.key}
              type='button'
              onClick={() => setSort(option.key)}
              className={`h-8 px-3 rounded-full text-xs font-bold border transition cursor-pointer ${
                sort === option.key
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-600 border-slate-200 hover:text-slate-900'
              }`}
            >
              {t(option.labelKey)}
            </button>
          ))}
        </div>
      </div>

      {!visibleReviews.length ? (
        <div className='rounded-2xl border-2 border-dashed border-slate-300 bg-white p-10 text-center'>
          <p className='text-base font-extrabold text-slate-900'>
            {t('reviews.emptyTitle')}
          </p>
          <p className='mt-1.5 text-sm text-slate-500 max-w-md mx-auto'>
            {t('reviews.emptyBody')}
          </p>
          <button
            type='button'
            onClick={onRateClick}
            className='mt-5 h-10 px-6 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition cursor-pointer'
          >
            {t('reviews.rateFirst')}
          </button>
        </div>
      ) : (
        <div className='space-y-4'>
          {visibleReviews.map((review) => {
            const overall = computeOverall(review.metrics);
            const faculty = faculties.find((f) => f.id === review.facultyId);
            const vote = votes[review.id] ?? null;
            const upCount = review.helpful + (vote === 'up' ? 1 : 0);
            const downCount = review.notHelpful + (vote === 'down' ? 1 : 0);
            const isFlagged = Boolean(flaggedReviews[review.id]);
            const isReportOpen = openReportId === review.id && !isFlagged;

            return (
              <article
                key={review.id}
                className='rounded-2xl bg-white border border-slate-200 p-5 sm:p-7 shadow-xs'
              >
                <div className='flex flex-col sm:flex-row gap-5 sm:gap-7'>
                  {/* Left: Overall Score Square */}
                  <div className='flex flex-row sm:flex-col items-center gap-3 sm:gap-1.5 shrink-0 sm:w-24'>
                    <span className='text-[11px] font-extrabold uppercase tracking-wider text-slate-500'>
                      {t('reviews.overall')}
                    </span>
                    <ScoreBadge
                      score={overall}
                      className='w-16 h-16 sm:w-20 sm:h-20 rounded-xl text-2xl sm:text-3xl'
                    />
                  </div>

                  {/* Right: Content + 11 Segmented Bars */}
                  <div className='flex-1 min-w-0'>
                    <div className='flex flex-wrap items-center justify-between gap-2 mb-3'>
                      <div className='flex items-center gap-2'>
                        {faculty && (
                          <span className='px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-[11px] font-bold text-slate-700'>
                            {faculty.name[locale]}
                          </span>
                        )}
                        {isFlagged && (
                          <span className='px-2 py-0.5 rounded-full bg-rose-50 border border-rose-200 text-[11px] font-bold text-rose-700'>
                            {t('reviews.flaggedBadge')}
                          </span>
                        )}
                      </div>
                      <time className='text-xs font-bold text-slate-500 tabular-nums'>
                        {formatReviewDate(review.date, locale)}
                      </time>
                    </div>

                    <p className='text-sm sm:text-[15px] leading-relaxed text-slate-800'>
                      {review.comment[locale]}
                    </p>

                    <div className='mt-5 rounded-xl bg-slate-50 border border-slate-200 p-4'>
                      <div className='grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5'>
                        <div className='space-y-2.5'>
                          {renderMeterColumn(METRIC_LEFT, review.metrics)}
                        </div>
                        <div className='space-y-2.5'>
                          {renderMeterColumn(METRIC_RIGHT, review.metrics)}
                        </div>
                      </div>
                    </div>

                    {/* Footer: Helpful Votes + Report Flag */}
                    <div className='mt-4 pt-4 border-t border-slate-200 flex items-center justify-between gap-3'>
                      <div className='flex items-center gap-2'>
                        <span className='text-xs font-semibold text-slate-500 mr-1'>
                          {t('reviews.helpful')}
                        </span>
                        <button
                          type='button'
                          onClick={() => toggleVote(review.id, 'up')}
                          aria-pressed={vote === 'up'}
                          className={`inline-flex items-center gap-1.5 h-8 px-3 rounded-lg border text-xs font-bold transition cursor-pointer tabular-nums ${
                            vote === 'up'
                              ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <svg
                            className='w-3.5 h-3.5'
                            viewBox='0 0 24 24'
                            fill='none'
                            stroke='currentColor'
                            strokeWidth={2}
                            strokeLinecap='round'
                            strokeLinejoin='round'
                          >
                            <path d='M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3' />
                          </svg>
                          {upCount}
                        </button>
                        <button
                          type='button'
                          onClick={() => toggleVote(review.id, 'down')}
                          aria-pressed={vote === 'down'}
                          className={`inline-flex items-center gap-1.5 h-8 px-3 rounded-lg border text-xs font-bold transition cursor-pointer tabular-nums ${
                            vote === 'down'
                              ? 'border-rose-300 bg-rose-50 text-rose-700'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <svg
                            className='w-3.5 h-3.5'
                            viewBox='0 0 24 24'
                            fill='none'
                            stroke='currentColor'
                            strokeWidth={2}
                            strokeLinecap='round'
                            strokeLinejoin='round'
                          >
                            <path d='M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17' />
                          </svg>
                          {downCount}
                        </button>
                      </div>

                      <button
                        type='button'
                        onClick={() =>
                          setOpenReportId((prev) =>
                            prev === review.id ? null : review.id,
                          )
                        }
                        title={t('reviews.reportTitle')}
                        aria-label={t('reviews.reportTitle')}
                        className={`w-8 h-8 rounded-lg border flex items-center justify-center transition cursor-pointer ${
                          isFlagged
                            ? 'text-rose-600 border-rose-200 bg-rose-50'
                            : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-500'
                        }`}
                      >
                        <svg
                          className='w-4 h-4'
                          viewBox='0 0 24 24'
                          fill='none'
                          stroke='currentColor'
                          strokeWidth={2}
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        >
                          <path d='M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z' />
                          <line x1='4' y1='22' x2='4' y2='15' />
                        </svg>
                      </button>
                    </div>

                    {isReportOpen && (
                      <InlineReportForm
                        reviewId={review.id}
                        onCancel={() => setOpenReportId(null)}
                        onSubmitReason={(reason) => {
                          setFlaggedReviews((prev) => ({
                            ...prev,
                            [review.id]: reason,
                          }));
                          setOpenReportId(null);
                          onFlagged();
                        }}
                      />
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
