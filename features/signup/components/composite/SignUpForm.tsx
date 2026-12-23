'use client';

import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { generateRandomHandle } from '@/features/auth/api';

import { signUpSchema, SignUpValues } from '../../schema';
import { AuthErrorKey } from '@/features/auth/schema';
import { PasswordInput } from '@/features/auth/components/primitive/PasswordInput';

function getStrengthScore(password: string): number {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  return score;
}

const STRENGTH_BAR_COLORS = [
  'bg-rose-500',
  'bg-amber-500',
  'bg-sky-500',
  'bg-emerald-500',
] as const;

const STRENGTH_TEXT_COLORS = [
  'text-rose-500',
  'text-amber-500',
  'text-sky-500',
  'text-emerald-500',
] as const;

export function SignUpForm() {
  const t = useTranslations('authPage');
  const {
    register,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      email: '',
      password: '',
      agreed: false,
    },
  });

  const strengthLabels = [
    t('strengthWeak'),
    t('strengthFair'),
    t('strengthGood'),
    t('strengthStrong'),
  ];
  const password = useWatch({ control, name: 'password' }) ?? '';
  const strength = getStrengthScore(password);

  return (
    <div className='animate-fade-in'>
      <div className='mb-7'>
        <div className='mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 ring-1 ring-rose-100' aria-hidden='true'>
          <svg className='h-5 w-5' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.8'>
            <path strokeLinecap='round' strokeLinejoin='round' d='M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m16 0v-2a4 4 0 0 0-3-3.87M14 3.13a4 4 0 0 1 0 7.75M14 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z' />
          </svg>
        </div>
        <h2 className='text-2xl font-extrabold tracking-tight text-slate-900 sm:text-[1.75rem]'>
          {t('signupTitle')}
        </h2>
        <p className='mt-1 text-sm leading-6 text-slate-500'>
          {t('signupSub')}
        </p>
      </div>

      <form className='space-y-5' noValidate>
        {/* Anonymous Handle + Shuffle */}
        <div>
          <div className='flex items-center justify-between mb-1.5'>
            <label
              htmlFor='signup-handle'
              className='text-xs font-bold text-slate-700'
            >
              {t('labelHandle')}
            </label>
            <button
              type='button'
              onClick={() =>
                setValue('handle', generateRandomHandle(), {
                  shouldValidate: true,
                  shouldDirty: true,
                })
              }
              className='flex items-center gap-1 text-[11px] font-bold text-rose-600 hover:underline'
            >
              <span>🎲</span>
              <span>{t('btnShuffle')}</span>
            </button>
          </div>
          <div className='relative'>
            <span className='absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm'>
              @
            </span>
            <input
              id='signup-handle'
              type='text'
              placeholder='VakeOwl42'
              aria-invalid={Boolean(errors.handle)}
              {...register('handle')}
              autoComplete='username'
              className='w-full rounded-xl border border-slate-200 bg-slate-50/80 py-3.5 pl-8 pr-4 text-sm font-semibold text-slate-900 shadow-sm shadow-slate-950/[0.02] outline-none transition duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-rose-400 focus:bg-white focus:ring-4 focus:ring-rose-500/10'
            />
          </div>
          {errors.handle?.message ? (
            <p className='mt-1 text-[11px] font-semibold text-rose-600'>
              {t(errors.handle.message as AuthErrorKey)}
            </p>
          ) : (
            <p className='mt-1 text-[11px] text-slate-400'>{t('handleHint')}</p>
          )}
        </div>

        {/* Email with Live Georgian University Detection */}
        <div>
          <label
            htmlFor='signup-email'
            className='mb-1.5 block text-xs font-bold text-slate-700'
          >
            {t('labelEmailUni')}
          </label>
          <input
            id='signup-email'
            type='email'
            placeholder={t('signupEmailPlaceholder')}
            aria-invalid={Boolean(errors.email)}
            autoComplete='email'
            {...register('email')}
            className='w-full rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3.5 text-sm text-slate-900 shadow-sm shadow-slate-950/[0.02] outline-none transition duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-rose-400 focus:bg-white focus:ring-4 focus:ring-rose-500/10'
          />
          {errors.email?.message && (
            <p className='mt-1 text-[11px] font-semibold text-rose-600'>
              {t(errors.email.message as AuthErrorKey)}
            </p>
          )}
        </div>

        {/* Password + Strength Meter */}
        <div>
          <label
            htmlFor='signup-password'
            className='mb-1.5 block text-xs font-bold text-slate-700'
          >
            {t('labelCreatePassword')}
          </label>
          <PasswordInput
            id='signup-password'
            placeholder={t('createPasswordPlaceholder')}
            autoComplete='new-password'
            aria-invalid={Boolean(errors.password)}
            className='w-full rounded-xl border border-slate-200 bg-slate-50/80 py-3.5 pl-4 pr-11 text-sm text-slate-900 shadow-sm shadow-slate-950/[0.02] outline-none transition duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-rose-400 focus:bg-white focus:ring-4 focus:ring-rose-500/10'
            {...register('password')}
          />
          {password.length > 0 && (
            <div className='mt-2.5 flex items-center gap-2' aria-live='polite'>
              <div className='flex flex-1 gap-1.5' aria-hidden='true'>
                {[1, 2, 3, 4].map((segment) => (
                  <div
                    key={segment}
                    className={`h-1.5 flex-1 rounded-full transition-colors ${segment <= strength ? STRENGTH_BAR_COLORS[strength - 1] : 'bg-slate-200'}`}
                  />
                ))}
              </div>
              <span className={`w-14 text-right text-[10px] font-bold ${STRENGTH_TEXT_COLORS[strength - 1]}`}>
                {strengthLabels[strength - 1]}
              </span>
            </div>
          )}
          {errors.password?.message && (
            <p className='mt-1 text-[11px] font-semibold text-rose-600'>
              {t(errors.password.message as AuthErrorKey)}
            </p>
          )}
        </div>

        {/* Guidelines Consent */}
        <div>
          <label className='flex cursor-pointer select-none items-start gap-2.5 rounded-xl bg-slate-50 px-3.5 py-3'>
            <input
              type='checkbox'
              {...register('agreed')}
              className='mt-0.5 h-4 w-4 shrink-0 accent-rose-600'
            />
            <span className='text-xs leading-relaxed text-slate-600'>
              {t('agreePrefix')}{' '}
              <button
                type='button'
                className='font-bold text-slate-900 underline decoration-slate-300 underline-offset-2 hover:text-rose-600'
              >
                {t('agreeGuidelines')}
              </button>{' '}
              {t('agreeAnd')}{' '}
              <button
                type='button'
                // onClick={() => onOpenModal('privacy')}
                className='font-bold text-slate-900 underline decoration-slate-300 underline-offset-2 hover:text-rose-600'
              >
                {t('agreePrivacy')}
              </button>
              .
            </span>
          </label>
          {errors.agreed?.message && (
            <p className='mt-1 text-[11px] font-semibold text-rose-600'>
              {t(errors.agreed.message as AuthErrorKey)}
            </p>
          )}
        </div>

        <button
          type='submit'
          disabled={isSubmitting}
          className='mt-1 min-h-[50px] w-full rounded-xl bg-rose-600 px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-rose-600/20 transition duration-200 hover:-translate-y-0.5 hover:bg-rose-700 hover:shadow-rose-600/30 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-rose-500/25 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0'
        >
          {t('btnSignUpSubmit')}
        </button>
      </form>

      <p className='mt-6 border-t border-slate-100 pt-5 text-center text-xs text-slate-500'>
        {t('haveAccountText')}{' '}
        <button
          type='button'
          // onClick={() => onSwitchView('signin')}
          className='font-bold text-rose-600 hover:underline'
        >
          {t('haveAccountLink')}
        </button>
      </p>
    </div>
  );
}
