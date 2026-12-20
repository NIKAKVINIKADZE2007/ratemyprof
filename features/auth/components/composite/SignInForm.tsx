'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { detectUniversity } from '../../api';

import { PasswordInput } from '../primitive/PasswordInput';
import type { AuthView, UniversityDomainInfo } from '../../types';
import { AuthErrorKey, signInSchema, SignInValues } from '../../schema';

interface SignInFormProps {
  onSwitchView: (view: AuthView) => void;
  onSuccess: (email: string, uni: UniversityDomainInfo | null) => void;
  onGoogleSuccess: () => void;
}

export function SignInForm({
  onSwitchView,
  onSuccess,
  onGoogleSuccess,
}: SignInFormProps) {
  const t = useTranslations('authPage');
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: '', password: '', rememberMe: true },
  });

  function onSubmit(data: SignInValues) {
    const detection = detectUniversity(data.email);
    onSuccess(
      data.email,
      detection?.verifiedEligible
        ? {
            short: detection.short,
            nameEn: detection.nameEn,
            nameKa: detection.nameKa,
          }
        : null,
    );
  }

  return (
    <div className='animate-fade-in'>
      <div className='mb-6'>
        <h2 className='text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white'>
          {t('signinTitle')}
        </h2>
        <p className='text-sm text-slate-500 dark:text-slate-400 mt-1'>
          {t('signinSub')}
        </p>
      </div>

      {/* Google OAuth Button */}
      <button
        type='button'
        onClick={onGoogleSuccess}
        className='w-full py-3 px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700/80 text-sm font-semibold text-slate-700 dark:text-slate-100 transition-all flex items-center justify-center gap-2.5 shadow-sm min-h-[46px]'
      >
        <svg className='w-4 h-4 shrink-0' viewBox='0 0 24 24'>
          <path
            fill='#4285F4'
            d='M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z'
          />
          <path
            fill='#34A853'
            d='M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z'
          />
          <path
            fill='#FBBC05'
            d='M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z'
          />
          <path
            fill='#EA4335'
            d='M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z'
          />
        </svg>
        <span>{t('btnGoogle')}</span>
      </button>

      {/* Divider */}
      <div className='relative my-5'>
        <div className='absolute inset-0 flex items-center'>
          <div className='w-full border-t border-slate-200 dark:border-slate-800' />
        </div>
        <div className='relative flex justify-center text-xs'>
          <span className='px-3 bg-white dark:bg-slate-900 text-slate-400 font-medium'>
            {t('orDivider')}
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className='space-y-4' noValidate>
        <div>
          <label
            htmlFor='signin-email'
            className='block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5'
          >
            {t('labelEmail')}
          </label>
          <input
            id='signin-email'
            type='email'
            autoComplete='email'
            placeholder={t('emailPlaceholder')}
            aria-invalid={Boolean(errors.email)}
            {...register('email')}
            className='w-full px-3.5 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-500 transition-shadow'
          />
          {errors.email?.message && (
            <p className='text-[11px] font-semibold text-rose-600 dark:text-rose-400 mt-1'>
              {t(errors.email.message as AuthErrorKey)}
            </p>
          )}
        </div>

        <div>
          <div className='flex items-center justify-between mb-1.5'>
            <label
              htmlFor='signin-password'
              className='text-xs font-bold text-slate-700 dark:text-slate-300'
            >
              {t('labelPassword')}
            </label>
            <button
              type='button'
              onClick={() => onSwitchView('forgot')}
              className='text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline'
            >
              {t('btnForgot')}
            </button>
          </div>
          <PasswordInput
            id='signin-password'
            placeholder={t('passwordPlaceholder')}
            autoComplete='current-password'
            aria-invalid={Boolean(errors.password)}
            {...register('password')}
          />
          {errors.password?.message && (
            <p className='text-[11px] font-semibold text-rose-600 dark:text-rose-400 mt-1'>
              {t(errors.password.message as AuthErrorKey)}
            </p>
          )}
        </div>

        <label className='flex items-center gap-2.5 cursor-pointer select-none pt-0.5'>
          <input
            type='checkbox'
            {...register('rememberMe')}
            className='w-4 h-4 rounded border-slate-300 dark:border-slate-600 accent-rose-600'
          />
          <span className='text-xs font-medium text-slate-600 dark:text-slate-400'>
            {t('labelRemember')}
          </span>
        </label>

        <button
          type='submit'
          disabled={isSubmitting}
          className='w-full py-3.5 px-4 rounded-xl bg-slate-900 dark:bg-rose-600 hover:bg-rose-600 dark:hover:bg-rose-500 disabled:opacity-60 text-white text-sm font-bold shadow-md transition-all min-h-[48px]'
        >
          {t('btnSignInSubmit')}
        </button>
      </form>

      <p className='text-center text-xs text-slate-500 dark:text-slate-400 mt-6'>
        {t('newHereText')}{' '}
        <button
          type='button'
          onClick={() => onSwitchView('signup')}
          className='font-bold text-rose-600 dark:text-rose-400 hover:underline'
        >
          {t('newHereLink')}
        </button>
      </p>
    </div>
  );
}
