'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';

import { SignInFormProps } from '../../types';
import { PasswordInput } from '@/features/auth/components/primitive/PasswordInput';
import { detectUniversity } from '@/features/auth/api';
import { SignInValues, signInSchema } from '../../schema';
import { AuthErrorKey } from '@/features/auth/schema';

export function SignInForm() {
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
  }

  return (
    <div className='animate-fade-in'>
      <div className='mb-7'>
        <div
          className='mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 ring-1 ring-rose-100 '
          aria-hidden='true'
        >
          <svg
            className='h-5 w-5'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='1.8'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              d='M15.75 6.75a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.5 20.1a7.5 7.5 0 0 1 15 0A17.9 17.9 0 0 1 12 21.75c-2.65 0-5.17-.57-7.5-1.65Z'
            />
          </svg>
        </div>
        <h2 className='text-2xl font-extrabold tracking-tight text-slate-900 sm:text-[1.75rem]'>
          {t('signinTitle')}
        </h2>
        <p className='text-sm text-slate-500 mt-1'>
          {t('signinSub')}
        </p>
      </div>

      {/* Google OAuth Button */}
      <button
        type='button'
        className='flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition duration-200 hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-slate-500/10'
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
      <div className='relative my-6'>
        <div className='absolute inset-0 flex items-center'>
          <div className='w-full border-t border-slate-200' />
        </div>
        <div className='relative flex justify-center text-xs'>
          <span className='px-3 bg-white text-slate-400 font-medium'>
            {t('orDivider')}
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className='space-y-5' noValidate>
        <div>
          <label
            htmlFor='signin-email'
            className='block text-xs font-bold text-slate-700 mb-1.5'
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
            className='w-full rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3.5 text-sm text-slate-900 shadow-sm shadow-slate-950/[0.02] outline-none transition duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-rose-400 focus:bg-white focus:ring-4 focus:ring-rose-500/10'
          />
          {errors.email?.message && (
            <p className='text-[11px] font-semibold text-rose-600 mt-1'>
              {t(errors.email.message as AuthErrorKey)}
            </p>
          )}
        </div>

        <div>
          <div className='flex items-center justify-between mb-1.5'>
            <label
              htmlFor='signin-password'
              className='text-xs font-bold text-slate-700'
            >
              {t('labelPassword')}
            </label>
            <button
              type='button'
              className='text-xs font-semibold text-rose-600 hover:underline'
            >
              {t('btnForgot')}
            </button>
          </div>
          <PasswordInput
            id='signin-password'
            placeholder={t('passwordPlaceholder')}
            autoComplete='current-password'
            aria-invalid={Boolean(errors.password)}
            className='w-full rounded-xl border border-slate-200 bg-slate-50/80 py-3.5 pl-4 pr-11 text-sm text-slate-900 shadow-sm shadow-slate-950/[0.02] outline-none transition duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-rose-400 focus:bg-white focus:ring-4 focus:ring-rose-500/10'
            {...register('password')}
          />
          {errors.password?.message && (
            <p className='text-[11px] font-semibold text-rose-600 mt-1'>
              {t(errors.password.message as AuthErrorKey)}
            </p>
          )}
        </div>

        <label className='flex items-center gap-2.5 cursor-pointer select-none pt-0.5'>
          <input
            type='checkbox'
            {...register('rememberMe')}
            className='w-4 h-4 rounded border-slate-300 accent-rose-600'
          />
          <span className='text-xs font-medium text-slate-600'>
            {t('labelRemember')}
          </span>
        </label>

        <button
          type='submit'
          disabled={isSubmitting}
          className='mt-1 min-h-[50px] w-full rounded-xl bg-rose-600 px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-rose-600/20 transition duration-200 hover:-translate-y-0.5 hover:bg-rose-700 hover:shadow-rose-600/30 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-rose-500/25 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0'
        >
          {t('btnSignInSubmit')}
        </button>
      </form>

      <p className='text-center text-xs text-slate-500 mt-6'>
        {t('newHereText')}{' '}
        <button
          type='button'
          className='font-bold text-rose-600 hover:underline'
        >
          {t('newHereLink')}
        </button>
      </p>
    </div>
  );
}
