'use client';

import { useEffect } from 'react';
import { useTranslations } from 'next-intl';
import type { InfoModalType } from '../../types';

interface InfoModalProps {
  type: InfoModalType;
  onClose: () => void;
}

export function InfoModal({ type, onClose }: InfoModalProps) {
  const t = useTranslations('authPage');

  useEffect(() => {
    if (!type) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [type, onClose]);

  if (!type) return null;

  return (
    <div
      role='dialog'
      aria-modal='true'
      aria-labelledby='info-modal-title'
      onClick={onClose}
      className='fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm p-4 flex items-center justify-center'
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className='w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 animate-fade-in'
      >
        <div className='flex items-center justify-between mb-3'>
          <h3
            id='info-modal-title'
            className='text-lg font-extrabold text-slate-900 dark:text-white'
          >
            {type === 'privacy'
              ? t('modals.privacyTitle')
              : t('modals.guidelinesTitle')}
          </h3>
          <button
            type='button'
            onClick={onClose}
            aria-label={t('modals.close')}
            className='p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500'
          >
            <svg
              className='w-5 h-5'
              fill='none'
              stroke='currentColor'
              strokeWidth={2}
              viewBox='0 0 24 24'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                d='M6 18L18 6M6 6l12 12'
              />
            </svg>
          </button>
        </div>

        <div className='text-sm text-slate-600 dark:text-slate-300 leading-relaxed space-y-2.5'>
          {type === 'privacy' ? (
            <>
              <p>{t('modals.privacyP1')}</p>
              <p>{t('modals.privacyP2')}</p>
            </>
          ) : (
            <>
              <p>
                <strong className='text-slate-900 dark:text-white'>
                  {t('modals.guidelinesAllowedLabel')}
                </strong>{' '}
                {t('modals.guidelinesAllowed')}
              </p>
              <p>
                <strong className='text-slate-900 dark:text-white'>
                  {t('modals.guidelinesBlockedLabel')}
                </strong>{' '}
                {t('modals.guidelinesBlocked')}
              </p>
            </>
          )}
        </div>

        <button
          type='button'
          onClick={onClose}
          className='mt-5 w-full py-2.5 rounded-xl bg-slate-900 dark:bg-rose-600 text-white text-sm font-bold hover:opacity-90 transition-opacity'
        >
          {t('modals.gotIt')}
        </button>
      </div>
    </div>
  );
}
