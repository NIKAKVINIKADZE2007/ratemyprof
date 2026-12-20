'use client';

import { useTranslations } from 'next-intl';
import {
  METRIC_LEFT,
  METRIC_RIGHT,
  computeAggregateMetrics,
  computeOverall,
} from '../../data';
import type { CampusReview, MetricKey } from '../../types';
import { ScoreBadge } from '../primitive/ScoreBadge';
import { SegmentBar } from '../primitive/SegmentBar';

interface ScoreSummaryCardProps {
  reviews: CampusReview[];
  totalReviewCount: number;
  onRateClick: () => void;
}

export function ScoreSummaryCard({
  reviews,
  totalReviewCount,
  onRateClick,
}: ScoreSummaryCardProps) {
  const t = useTranslations('universityDetail');
  const aggregate = computeAggregateMetrics(reviews);
  const overall = aggregate ? computeOverall(aggregate) : null;

  if (!aggregate || overall === null) {
    return (
      <section aria-label={t('summary.breakdownTitle')}>
        <div className='rounded-2xl bg-white border border-slate-200 p-8 sm:p-10 shadow-sm text-center'>
          <div className='mx-auto w-20 h-20 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-2xl font-extrabold text-slate-400 tabular-nums'>
            —
          </div>
          <h2 className='mt-4 text-lg font-extrabold text-slate-900'>
            {t('summary.noReviewsYet')}
          </h2>
          <p className='mt-1.5 text-sm text-slate-500 max-w-md mx-auto'>
            {t('reviews.emptyBody')}
          </p>
          <button
            type='button'
            onClick={onRateClick}
            className='mt-5 h-10 px-6 rounded-full bg-[#C81E3A] hover:bg-[#A6162F] text-white text-sm font-bold transition cursor-pointer'
          >
            {t('reviews.rateFirst')}
          </button>
        </div>
      </section>
    );
  }

  function renderColumn(keys: readonly MetricKey[]) {
    return keys.map((key) => {
      const value = aggregate![key];
      return (
        <div key={key} className='flex items-center justify-between gap-3 py-1'>
          <span className='text-sm font-semibold text-slate-900 truncate'>
            {t(`metrics.${key}`)}
          </span>
          <div className='flex items-center gap-2.5 shrink-0'>
            <SegmentBar value={value} />
            <span className='w-7 text-right text-sm font-extrabold text-slate-900 tabular-nums'>
              {value.toFixed(1)}
            </span>
          </div>
        </div>
      );
    });
  }

  return (
    <section aria-label={t('summary.breakdownTitle')}>
      <div className='rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm'>
        <div className='flex flex-col lg:flex-row gap-8 lg:gap-10'>
          {/* Left: Overall Score Box */}
          <div className='flex flex-row lg:flex-col items-center lg:justify-center gap-5 lg:gap-3 lg:w-52 shrink-0 lg:border-r lg:border-slate-200 lg:pr-8'>
            <div className='flex flex-col items-center'>
              <span className='text-[11px] font-extrabold uppercase tracking-widest text-slate-500 mb-2'>
                {t('summary.overall')}
              </span>
              <ScoreBadge
                score={overall}
                className='w-24 h-24 sm:w-28 sm:h-28 rounded-2xl text-4xl sm:text-5xl shadow-xs'
              />
            </div>

            <div className='text-left lg:text-center'>
              <p className='text-xs font-bold text-slate-700'>
                {t('summary.basedOn', { count: totalReviewCount })}
              </p>
              <div className='mt-2.5 flex flex-col lg:flex-row flex-wrap items-start lg:items-center lg:justify-center gap-x-2.5 gap-y-1 text-[11px] font-medium text-slate-500'>
                <span className='inline-flex items-center gap-1'>
                  <span className='w-2.5 h-2.5 rounded-sm bg-rose-400' />
                  {t('summary.legendLow')}
                </span>
                <span className='inline-flex items-center gap-1'>
                  <span className='w-2.5 h-2.5 rounded-sm bg-amber-300' />
                  {t('summary.legendMixed')}
                </span>
                <span className='inline-flex items-center gap-1'>
                  <span className='w-2.5 h-2.5 rounded-sm bg-emerald-400' />
                  {t('summary.legendGreat')}
                </span>
              </div>
            </div>
          </div>

          {/* Right: 2-Column 5-Segment Breakdown */}
          <div className='flex-1 min-w-0'>
            <h2 className='text-lg font-extrabold text-slate-900 mb-4'>
              {t('summary.breakdownTitle')}
            </h2>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-2.5'>
              <div className='space-y-2.5'>{renderColumn(METRIC_LEFT)}</div>
              <div className='space-y-2.5'>{renderColumn(METRIC_RIGHT)}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
