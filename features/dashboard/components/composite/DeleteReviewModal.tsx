'use client';

import { useTranslations } from 'next-intl';
import type { Locale, Review } from '../../types';
import { ModalShell } from '../primitive/ModalShell';

interface DeleteReviewModalProps {
  review: Review;
  locale: Locale;
  onClose: () => void;
  onConfirm: (reviewId: string) => void;
}

export function DeleteReviewModal({
  review,
  locale,
  onClose,
  onConfirm,
}: DeleteReviewModalProps) {
  const t = useTranslations('dashboard');

  return (
    <ModalShell isOpen onClose={onClose} maxWidthClass='max-w-md'>
      <div className='p-6 space-y-4'>
        <div className='w-11 h-11 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-center text-crimson'>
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
            <polyline points='3 6 5 6 21 6' />
            <path d='M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6' />
            <path d='M10 11v6' />
            <path d='M14 11v6' />
            <path d='M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2' />
          </svg>
        </div>

        <div>
          <h3 className='text-lg font-extrabold text-ink'>
            {t('deleteModal.title')}
          </h3>
          <p className='mt-1.5 text-sm text-slate-600 leading-relaxed'>
            {t('deleteModal.body', { name: review.targetName[locale] })}
          </p>
        </div>

        <div className='flex items-center justify-end gap-2.5 pt-2'>
          <button
            type='button'
            onClick={onClose}
            className='h-10 px-5 rounded-full border border-surface-border text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer'
          >
            {t('common.cancel')}
          </button>
          <button
            type='button'
            onClick={() => onConfirm(review.id)}
            className='h-10 px-5 rounded-full bg-crimson hover:bg-crimson-dark text-white text-xs font-bold cursor-pointer'
          >
            {t('deleteModal.confirm')}
          </button>
        </div>
      </div>
    </ModalShell>
  );
}
