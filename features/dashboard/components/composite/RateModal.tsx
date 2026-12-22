'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import type { Locale } from '../../types';
import { ModalShell } from '../primitive/ModalShell';

interface RateNewModalProps {
  isOpen: boolean;
  locale: Locale;
  onClose: () => void;
}

export function RateNewModal({ isOpen, locale, onClose }: RateNewModalProps) {
  const t = useTranslations('dashboard');

  return (
    <ModalShell isOpen={isOpen} onClose={onClose} maxWidthClass='max-w-md'>
      <div className='p-6 space-y-4'>
        <div className='flex items-center justify-between'>
          <h3 className='text-lg font-extrabold text-ink'>
            {t('rateNewModal.title')}
          </h3>
          <button
            type='button'
            onClick={onClose}
            aria-label={t('common.close')}
            className='w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer'
          >
            <svg
              className='w-4 h-4'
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

        <div className='space-y-2.5'>
          <Link
            href={`/${locale}/professors`}
            onClick={onClose}
            className='block w-full text-left p-4 rounded-xl border border-surface-border hover:border-brand-indigo hover:bg-brand-indigo-soft transition'
          >
            <div className='text-sm font-extrabold text-ink'>
              {t('rateNewModal.profTitle')}
            </div>
            <div className='text-xs text-slate-500 mt-0.5'>
              {t('rateNewModal.profBody')}
            </div>
          </Link>

          <Link
            href={`/${locale}/universities`}
            onClick={onClose}
            className='block w-full text-left p-4 rounded-xl border border-surface-border hover:border-brand-indigo hover:bg-brand-indigo-soft transition'
          >
            <div className='text-sm font-extrabold text-ink'>
              {t('rateNewModal.uniTitle')}
            </div>
            <div className='text-xs text-slate-500 mt-0.5'>
              {t('rateNewModal.uniBody')}
            </div>
          </Link>
        </div>
      </div>
    </ModalShell>
  );
}
