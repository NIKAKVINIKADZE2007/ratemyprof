'use client';

import { useLocale, useTranslations } from 'next-intl';
import type {
  LocaleCode,
  ProfessorReview,
  ReportReason,
  VoteDirection,
} from '../../types';
import {
  formatProfessorDate,
  REPORT_REASONS,
  toneBoxClass,
} from '../../data';

interface ProfessorReviewCardProps {
  review: ProfessorReview;
  vote?: VoteDirection;
  reported: boolean;
  reportOpen: boolean;
  reportReason: ReportReason;
  onToggleVote: (reviewId: string, direction: VoteDirection) => void;
  onToggleReport: (reviewId: string) => void;
  onSelectReportReason: (reason: ReportReason) => void;
  onSubmitReport: (reviewId: string) => void;
  onCancelReport: () => void;
}

export function ProfessorReviewCard({
  review,
  vote,
  reported,
  reportOpen,
  reportReason,
  onToggleVote,
  onToggleReport,
  onSelectReportReason,
  onSubmitReport,
  onCancelReport,
}: ProfessorReviewCardProps) {
  const t = useTranslations('professorDetail');
  const locale = (useLocale() === 'ka' ? 'ka' : 'en') as LocaleCode;

  const up = review.helpful + (vote === 'up' ? 1 : 0);
  const down = review.notHelpful + (vote === 'down' ? 1 : 0);

  return (
    <article className='rounded-2xl bg-white border border-surface-border p-5 sm:p-6 shadow-sm'>
      <div className='flex flex-col sm:flex-row gap-5'>
        {/* Left Score Stack */}
        <div className='flex flex-row sm:flex-col items-center gap-3 sm:gap-2 sm:w-20 shrink-0'>
          <div className='flex flex-col items-center'>
            <span className='text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1'>
              {t('review.quality')}
            </span>
            <div
              className={`w-16 h-14 rounded-xl flex items-center justify-center text-2xl font-extrabold tabular-nums ${toneBoxClass(
                review.quality,
              )}`}
            >
              {review.quality.toFixed(1)}
            </div>
          </div>
          <div className='flex flex-col items-center'>
            <span className='text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1'>
              {t('review.difficulty')}
            </span>
            <div className='w-16 h-11 rounded-xl bg-slate-100 border border-surface-border flex items-center justify-center text-lg font-extrabold text-slate-800 tabular-nums'>
              {review.difficulty.toFixed(1)}
            </div>
          </div>
        </div>

        {/* Right Review Body */}
        <div className='flex-1 min-w-0'>
          <div className='flex flex-wrap items-center justify-between gap-2'>
            <span className='px-2.5 py-1 rounded-lg bg-brand-indigo-soft text-brand-indigo text-xs font-extrabold'>
              {review.courseCode}
            </span>
            <time className='text-xs font-semibold text-slate-500'>
              {formatProfessorDate(review.date, locale)}
            </time>
          </div>

          <div className='mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-500'>
            <strong className='text-slate-900'>
              {review.wouldTakeAgain
                ? t('review.takeAgainYes')
                : t('review.takeAgainNo')}
            </strong>
            <span>
              {t('review.forCredit')}:{' '}
              <strong className='text-slate-900'>
                {review.forCredit ? t('review.yes') : t('review.no')}
              </strong>
            </span>
            <span>
              {t('review.attendance')}:{' '}
              <strong className='text-slate-900'>
                {review.attendanceMandatory
                  ? t('review.mandatory')
                  : t('review.optional')}
              </strong>
            </span>
            {review.grade && (
              <span>
                {t('review.grade')}:{' '}
                <strong className='text-slate-900'>{review.grade}</strong>
              </span>
            )}
          </div>

          <p className='mt-3 text-sm leading-relaxed text-slate-800'>
            {review.comment[locale]}
          </p>

          {review.tags.length > 0 && (
            <div className='mt-3 flex flex-wrap gap-1.5'>
              {review.tags.map((tagId) => (
                <span
                  key={tagId}
                  className='px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold'
                >
                  {t(`tags.${tagId}`)}
                </span>
              ))}
            </div>
          )}

          <div className='mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3'>
            <div className='flex items-center gap-2'>
              <span className='text-xs font-semibold text-slate-500'>
                {t('review.helpful')}
              </span>
              <button
                type='button'
                onClick={() => onToggleVote(review.id, 'up')}
                aria-label={`${t('review.helpful')} ${up}`}
                className={`inline-flex items-center gap-1 h-8 px-2.5 rounded-lg border text-xs font-bold transition cursor-pointer ${
                  vote === 'up'
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                    : 'border-surface-border text-slate-600 hover:bg-slate-50'
                }`}
              >
                <svg
                  className='w-3.5 h-3.5'
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth={2}
                  aria-hidden='true'
                >
                  <path d='M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3' />
                </svg>
                <span className='tabular-nums'>{up}</span>
              </button>
              <button
                type='button'
                onClick={() => onToggleVote(review.id, 'down')}
                aria-label={`${t('review.helpful')} ${down}`}
                className={`inline-flex items-center gap-1 h-8 px-2.5 rounded-lg border text-xs font-bold transition cursor-pointer ${
                  vote === 'down'
                    ? 'border-rose-300 bg-rose-50 text-brand-crimson'
                    : 'border-surface-border text-slate-600 hover:bg-slate-50'
                }`}
              >
                <svg
                  className='w-3.5 h-3.5'
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth={2}
                  aria-hidden='true'
                >
                  <path d='M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17' />
                </svg>
                <span className='tabular-nums'>{down}</span>
              </button>
            </div>

            {reported ? (
              <span className='text-xs font-bold text-amber-700'>
                {t('review.reportDone')}
              </span>
            ) : (
              <button
                type='button'
                onClick={() => onToggleReport(review.id)}
                title={t('review.reportAria')}
                aria-label={t('review.reportAria')}
                className='h-8 w-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-brand-crimson hover:bg-rose-50 transition cursor-pointer'
              >
                <svg
                  className='w-4 h-4'
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth={2}
                  aria-hidden='true'
                >
                  <path d='M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z' />
                  <line x1='4' y1='22' x2='4' y2='15' />
                </svg>
              </button>
            )}
          </div>

          {reportOpen && !reported && (
            <div className='mt-3 p-4 rounded-xl bg-slate-50 border border-surface-border space-y-3'>
              <p className='text-xs font-extrabold text-slate-900'>
                {t('review.reportTitle')}
              </p>
              <div className='grid grid-cols-1 sm:grid-cols-2 gap-1.5'>
                {REPORT_REASONS.map((reason) => (
                  <label
                    key={reason}
                    className='flex items-center gap-2 px-3 py-2 rounded-lg bg-white border border-surface-border text-xs font-medium text-slate-700 cursor-pointer hover:border-brand-crimson/40'
                  >
                    <input
                      type='radio'
                      name={`rep-${review.id}`}
                      checked={reportReason === reason}
                      onChange={() => onSelectReportReason(reason)}
                      className='accent-rose-600'
                    />
                    <span>{t(`review.reasons.${reason}`)}</span>
                  </label>
                ))}
              </div>
              <div className='flex justify-end gap-2'>
                <button
                  type='button'
                  onClick={onCancelReport}
                  className='h-8 px-3 rounded-lg border border-surface-border bg-white text-xs font-bold text-slate-600 cursor-pointer'
                >
                  {t('review.reportCancel')}
                </button>
                <button
                  type='button'
                  onClick={() => onSubmitReport(review.id)}
                  className='h-8 px-3.5 rounded-lg bg-brand-crimson text-white text-xs font-bold cursor-pointer'
                >
                  {t('review.reportSubmit')}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
