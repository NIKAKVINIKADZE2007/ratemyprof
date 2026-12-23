'use client';

import { useEffect } from 'react';
import { useTranslations } from 'next-intl';
import {
  ALL_METRICS,
  computeAggregateMetrics,
  computeOverall,
} from '../../data';
import type { University } from '../../types';
import { ScoreBadge } from '../primitive/ScoreBadge';
import { SegmentBar } from '../primitive/SegmentBar';

interface CompareUniversitiesModalProps {
  first: University;
  second: University;
  onClose: () => void;
}

export function CompareUniversitiesModal({
  first,
  second,
  onClose,
}: CompareUniversitiesModalProps) {
  const t = useTranslations('universityDetail');

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const firstAgg = computeAggregateMetrics(first.reviews);
  const secondAgg = computeAggregateMetrics(second.reviews);
  const firstOverall = firstAgg ? computeOverall(firstAgg) : null;
  const secondOverall = secondAgg ? computeOverall(secondAgg) : null;

  return (
    <div
      role='dialog'
      aria-modal='true'
      aria-labelledby='compare-modal-title'
      onClick={onClose}
      className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs'
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className='bg-white w-full max-w-3xl max-h-[90vh] rounded-2xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden'
      >
        <div className='flex items-center justify-between px-6 py-4 border-b border-slate-200 shrink-0'>
          <div>
            <h3
              id='compare-modal-title'
              className='text-lg font-extrabold text-slate-900'
            >
              {t('compareModal.title')}
            </h3>
            <p className='text-xs text-slate-500 mt-0.5'>
              {t('compareModal.subtitle', {
                first: first.shortName,
                second: second.shortName,
              })}
            </p>
          </div>
          <button
            type='button'
            onClick={onClose}
            aria-label={t('compareModal.close')}
            className='w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer'
          >
            <svg
              className='w-5 h-5'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth={2}
              strokeLinecap='round'
              strokeLinejoin='round'
            >
              <line x1='18' y1='6' x2='6' y2='18' />
              <line x1='6' y1='6' x2='18' y2='18' />
            </svg>
          </button>
        </div>

        <div className='overflow-y-auto p-6'>
          <table className='w-full text-left border-collapse'>
            <thead>
              <tr>
                <th className='pb-4 text-xs font-bold uppercase tracking-wider text-slate-400'>
                  {t('compareModal.category')}
                </th>
                {[
                  { uni: first, overall: firstOverall },
                  { uni: second, overall: secondOverall },
                ].map(({ uni, overall }) => (
                  <th key={uni.slug} className='pb-4 text-center px-2'>
                    <div className='flex flex-col items-center gap-1.5'>
                      {overall !== null ? (
                        <ScoreBadge
                          score={overall}
                          className='w-14 h-14 rounded-xl text-xl'
                        />
                      ) : (
                        <div className='w-14 h-14 rounded-xl bg-slate-100 flex items-center justify-center text-xl font-extrabold text-slate-400'>
                          —
                        </div>
                      )}
                      <span className='text-sm font-extrabold text-slate-900'>
                        {uni.shortName}
                      </span>
                      <span className='text-[11px] font-medium text-slate-500'>
                        {uni.baseReviewCount} {t('compareModal.reviewsLabel')} ·{' '}
                        {uni.faculties.length}{' '}
                        {t('compareModal.facultiesLabel')}
                      </span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ALL_METRICS.map((key) => {
                const a = firstAgg?.[key] ?? null;
                const b = secondAgg?.[key] ?? null;
                return (
                  <tr key={key} className='border-t border-slate-200'>
                    <td className='py-3 pr-3 text-xs sm:text-sm font-bold text-slate-900'>
                      {t(`metrics.${key}`)}
                    </td>
                    <td className='py-3 px-2'>
                      <div className='flex items-center gap-2 justify-center'>
                        {a !== null ? (
                          <>
                            <div className='hidden sm:block'>
                              <SegmentBar value={a} />
                            </div>
                            <span className='text-xs sm:text-sm font-extrabold tabular-nums text-slate-900'>
                              {a.toFixed(1)}
                            </span>
                          </>
                        ) : (
                          <span className='text-xs text-slate-400'>—</span>
                        )}
                      </div>
                    </td>
                    <td className='py-3 pl-2'>
                      <div className='flex items-center gap-2 justify-center'>
                        {b !== null ? (
                          <>
                            <div className='hidden sm:block'>
                              <SegmentBar value={b} />
                            </div>
                            <span className='text-xs sm:text-sm font-extrabold tabular-nums text-slate-900'>
                              {b.toFixed(1)}
                            </span>
                          </>
                        ) : (
                          <span className='text-xs text-slate-400'>—</span>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
