'use client';

import { useEffect } from 'react';
import { useTranslations } from 'next-intl';

export type AuthModalMode = 'login' | 'signup' | null;

interface AuthModalProps {
  mode: AuthModalMode;
  onClose: () => void;
}

export function AuthModal({ mode, onClose }: AuthModalProps) {
  const t = useTranslations('auth');

  useEffect(() => {
    if (!mode) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mode, onClose]);

  if (!mode) return null;

  return (
    <div
      role='dialog'
      aria-modal='true'
      aria-labelledby='auth-modal-title'
      onClick={onClose}
      className='fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4'
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className='bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-md w-full p-6 sm:p-8 relative'
      >
        <button
          type='button'
          onClick={onClose}
          aria-label={t('close')}
          className='absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors'
        >
          <svg
            className='w-4 h-4'
            fill='none'
            stroke='currentColor'
            strokeWidth={2.5}
            viewBox='0 0 24 24'
          >
            <path d='M18 6 6 18M6 6l12 12' />
          </svg>
        </button>

        <div className='w-10 h-10 rounded-xl bg-brand-crimson text-white flex items-center justify-center mb-4'>
          <svg
            className='w-5 h-5'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth={2}
            strokeLinecap='round'
            strokeLinejoin='round'
          >
            <path d='M22 10v6M2 10l10-5 10 5-10 5z' />
            <path d='M6 12v5c3 3 9 3 12 0v-5' />
          </svg>
        </div>

        <h3
          id='auth-modal-title'
          className='text-2xl font-extrabold text-slate-900 mb-1'
        >
          {mode === 'login' ? t('loginTitle') : t('signupTitle')}
        </h3>
        <p className='text-sm text-slate-500 mb-6'>{t('subtitle')}</p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onClose();
          }}
          className='space-y-4'
        >
          <div>
            <label
              htmlFor='auth-email'
              className='block text-xs font-bold text-slate-700 mb-1'
            >
              {t('email')}
            </label>
            <input
              id='auth-email'
              type='email'
              placeholder={t('emailPlaceholder')}
              className='w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-indigo/20'
            />
          </div>

          <div>
            <label
              htmlFor='auth-password'
              className='block text-xs font-bold text-slate-700 mb-1'
            >
              {t('password')}
            </label>
            <input
              id='auth-password'
              type='password'
              placeholder='••••••••'
              className='w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-indigo/20'
            />
          </div>

          <button
            type='submit'
            className='w-full py-3 rounded-xl bg-brand-indigo hover:bg-blue-900 text-white font-bold text-sm transition-colors'
          >
            {t('continue')}
          </button>
        </form>
      </div>
    </div>
  );
}
