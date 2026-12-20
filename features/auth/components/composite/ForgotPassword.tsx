'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import {
  forgotPasswordSchema,
  type AuthErrorKey,
  type ForgotPasswordValues,
} from '../../schema';

interface ForgotPasswordFormProps {
  onBack: () => void;
  onSent: () => void;
}

export function ForgotPasswordForm({
  onBack,
  onSent,
}: ForgotPasswordFormProps) {
  const t = useTranslations('authPage');
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  });

  function onSubmit() {
    onSent();
  }

  return (
    <div className='animate-fade-in'>
      <button
        type='button'
        onClick={onBack}
        className='inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white mb-4 transition-colors'
      >
        ← <span>{t('btnBackSignin')}</span>
      </button>

      <div className='mb-6'>
        <h2 className='text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white'>
          {t('forgotTitle')}
        </h2>
        <p className='text-sm text-slate-500 dark:text-slate-400 mt-1'>
          {t('forgotSub')}
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className='space-y-4' noValidate>
        <div>
          <label
            htmlFor='forgot-email'
            className='block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5'
          >
            {t('labelEmail')}
          </label>
          <input
            id='forgot-email'
            type='email'
            placeholder={t('forgotPlaceholder')}
            aria-invalid={Boolean(errors.email)}
            {...register('email')}
            className='w-full px-3.5 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500'
          />
          {errors.email?.message && (
            <p className='text-[11px] font-semibold text-rose-600 dark:text-rose-400 mt-1'>
              {t(errors.email.message as AuthErrorKey)}
            </p>
          )}
        </div>

        <button
          type='submit'
          disabled={isSubmitting}
          className='w-full py-3.5 px-4 rounded-xl bg-slate-900 dark:bg-rose-600 hover:bg-rose-600 dark:hover:bg-rose-500 disabled:opacity-60 text-white text-sm font-bold transition-all min-h-[48px]'
        >
          {t('btnSendReset')}
        </button>
      </form>

      {isSubmitSuccessful && (
        <div className='mt-5 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 text-xs text-emerald-800 dark:text-emerald-200 leading-relaxed'>
          {t('forgotSent')}
        </div>
      )}
    </div>
  );
}
