'use client';

import { useState, type FormEvent } from 'react';
import { useTranslations } from 'next-intl';
import type {
  CampusMetricKey,
  CampusMetrics,
  CampusReview,
  EditCampusDraft,
  Locale,
} from '../../types';
import { ALL_METRICS, computeCampusOverall } from '../../utils';
import { ModalShell } from '../primitive/ModalShell';
import { ScoreBadge } from '../primitive/ScoreBadge';
import { SegmentMeter } from '../primitive/SegmentMeter';

interface EditCampusReviewModalProps {
  review: CampusReview;
  locale: Locale;
  onClose: () => void;
  onSave: (draft: EditCampusDraft) => void;
}

const MAX_COMMENT_LENGTH = 600;

export function EditCampusReviewModal({
  review,
  locale,
  onClose,
  onSave,
}: EditCampusReviewModalProps) {
  const t = useTranslations('dashboard');

  const [metrics, setMetrics] = useState<CampusMetrics>({ ...review.metrics });
  const [comment, setComment] = useState(review.comment[locale]);

  const liveOverall = computeCampusOverall(metrics);

  const handleMetricChange = (key: CampusMetricKey, value: number) => {
    setMetrics((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSave({
      id: review.id,
      metrics,
      comment: comment.trim(),
    });
  };

  return (
    <ModalShell isOpen onClose={onClose} maxWidthClass='max-w-2xl'>
      <div className='flex items-center justify-between px-6 py-4 border-b border-surface-border shrink-0'>
        <div>
          <h3 className='text-base sm:text-lg font-extrabold text-ink'>
            {t('editCampusModal.title')}
          </h3>
          <p className='text-xs text-slate-500 mt-0.5'>
            {review.targetName[locale]}
          </p>
        </div>

        <button
          type='button'
          onClick={onClose}
          aria-label={t('common.close')}
          className='w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer'
        >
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
            <line x1='18' y1='6' x2='6' y2='18' />
            <line x1='6' y1='6' x2='18' y2='18' />
          </svg>
        </button>
      </div>

      <form onSubmit={handleSubmit} className='overflow-y-auto p-6 space-y-5'>
        <div className='flex items-center gap-4 p-4 rounded-xl bg-surface border border-surface-border'>
          <ScoreBadge score={liveOverall} size='lg' />
          <div>
            <div className='text-[11px] font-bold uppercase tracking-wider text-slate-500'>
              {t('editCampusModal.liveOverall')}
            </div>
            <div className='text-xs text-slate-600 mt-0.5'>
              {t('editCampusModal.liveHint')}
            </div>
          </div>
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3'>
          {ALL_METRICS.map((key) => (
            <SegmentMeter
              key={key}
              label={t(`metrics.${key}`)}
              value={metrics[key]}
              interactive
              onChange={(nextVal) => handleMetricChange(key, nextVal)}
            />
          ))}
        </div>

        <div>
          <div className='flex items-center justify-between mb-1.5'>
            <label
              htmlFor='edit-campus-comment'
              className='text-xs font-bold text-slate-700'
            >
              {t('editProfModal.commentLabel')}
            </label>
            <span className='text-[11px] font-semibold text-slate-400 tabular-nums'>
              {comment.length} / {MAX_COMMENT_LENGTH}
            </span>
          </div>
          <textarea
            id='edit-campus-comment'
            rows={4}
            maxLength={MAX_COMMENT_LENGTH}
            required
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className='w-full rounded-xl border border-surface-border p-3 text-sm text-ink focus:outline-none focus:border-brand-indigo focus:ring-2 focus:ring-brand-indigo/15'
          />
        </div>

        <div className='flex items-center justify-end gap-2.5 pt-3 border-t border-surface-border'>
          <button
            type='button'
            onClick={onClose}
            className='h-10 px-5 rounded-full border border-surface-border text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer'
          >
            {t('common.cancel')}
          </button>
          <button
            type='submit'
            className='h-10 px-6 rounded-full bg-crimson hover:bg-crimson-dark text-white text-xs font-bold cursor-pointer'
          >
            {t('common.saveChanges')}
          </button>
        </div>
      </form>
    </ModalShell>
  );
}
