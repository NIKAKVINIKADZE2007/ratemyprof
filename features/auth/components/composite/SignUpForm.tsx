'use client';

import { useEffect, useMemo } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import {
  computeSha256,
  detectUniversity,
  generateRandomHandle,
} from '../../api';
import {
  signUpSchema,
  type AuthErrorKey,
  type SignUpValues,
} from '../../schema';
import { DomainDetectBanner } from '../primitive/DomainDetectBanner';
import { PasswordInput } from '../primitive/PasswordInput';
import type {
  AuthView,
  InfoModalType,
  UniversityDomainInfo,
} from '../../types';

interface SignUpFormProps {
  handle: string;
  onHandleChange: (nextHandle: string) => void;
  onDetectedSchoolChange: (school: string | null) => void;
  onSwitchView: (view: AuthView) => void;
  onOpenModal: (modal: Exclude<InfoModalType, null>) => void;
  onLaunchOtp: (email: string, uni: UniversityDomainInfo, hash: string) => void;
  onBasicSuccess: (email: string, hash: string) => void;
}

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

export function SignUpForm({
  handle,
  onHandleChange,
  onDetectedSchoolChange,
  onSwitchView,
  onOpenModal,
  onLaunchOtp,
  onBasicSuccess,
}: SignUpFormProps) {
  const t = useTranslations('authPage');
  const {
    register,
    control,
    setValue,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      handle,
      email: '',
      password: '',
      agreed: false,
    },
  });

  const watchedHandle = useWatch({ control, name: 'handle' }) ?? '';
  const watchedEmail = useWatch({ control, name: 'email' }) ?? '';
  const watchedPassword = useWatch({ control, name: 'password' }) ?? '';

  const detection = useMemo(
    () => detectUniversity(watchedEmail.trim()),
    [watchedEmail],
  );

  useEffect(() => {
    onHandleChange(watchedHandle);
  }, [watchedHandle, onHandleChange]);

  useEffect(() => {
    onDetectedSchoolChange(
      detection?.verifiedEligible ? detection.short : null,
    );
  }, [detection, onDetectedSchoolChange]);

  const strength = getStrengthScore(watchedPassword);
  const strengthLabels = [
    t('strengthWeak'),
    t('strengthFair'),
    t('strengthGood'),
    t('strengthStrong'),
  ];

  async function onSubmit(data: SignUpValues) {
    const hash = await computeSha256(data.email.toLowerCase());
    const uniResult = detectUniversity(data.email);

    if (uniResult?.verifiedEligible) {
      onLaunchOtp(
        data.email,
        {
          short: uniResult.short,
          nameEn: uniResult.nameEn,
          nameKa: uniResult.nameKa,
        },
        hash,
      );
    } else {
      onBasicSuccess(data.email, hash);
    }
  }

  return (
    <div className='animate-fade-in'>
      <div className='mb-5'>
        <h2 className='text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white'>
          {t('signupTitle')}
        </h2>
        <p className='text-sm text-slate-500 dark:text-slate-400 mt-1'>
          {t('signupSub')}
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className='space-y-4' noValidate>
        {/* Anonymous Handle + Shuffle */}
        <div>
          <div className='flex items-center justify-between mb-1.5'>
            <label
              htmlFor='signup-handle'
              className='text-xs font-bold text-slate-700 dark:text-slate-300'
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
              className='text-[11px] font-bold text-rose-600 dark:text-rose-400 hover:underline flex items-center gap-1'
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
              className='w-full pl-8 pr-3.5 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-500'
            />
          </div>
          {errors.handle?.message ? (
            <p className='text-[11px] font-semibold text-rose-600 dark:text-rose-400 mt-1'>
              {t(errors.handle.message as AuthErrorKey)}
            </p>
          ) : (
            <p className='text-[11px] text-slate-400 mt-1'>{t('handleHint')}</p>
          )}
        </div>

        {/* Email with Live Georgian University Detection */}
        <div>
          <label
            htmlFor='signup-email'
            className='block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5'
          >
            {t('labelEmailUni')}
          </label>
          <input
            id='signup-email'
            type='email'
            placeholder={t('signupEmailPlaceholder')}
            aria-invalid={Boolean(errors.email)}
            {...register('email')}
            className='w-full px-3.5 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-500'
          />
          <DomainDetectBanner detection={detection} />
          {errors.email?.message && (
            <p className='text-[11px] font-semibold text-rose-600 dark:text-rose-400 mt-1'>
              {t(errors.email.message as AuthErrorKey)}
            </p>
          )}
        </div>

        {/* Password + Strength Meter */}
        <div>
          <label
            htmlFor='signup-password'
            className='block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5'
          >
            {t('labelCreatePassword')}
          </label>
          <PasswordInput
            id='signup-password'
            placeholder={t('createPasswordPlaceholder')}
            autoComplete='new-password'
            aria-invalid={Boolean(errors.password)}
            {...register('password')}
          />
          <div className='mt-2 flex items-center gap-1.5'>
            {[1, 2, 3, 4].map((segment) => (
              <div
                key={segment}
                className={`h-1.5 flex-1 rounded-full transition-colors ${
                  watchedPassword.length > 0 && segment <= strength
                    ? STRENGTH_BAR_COLORS[Math.max(0, strength - 1)]
                    : 'bg-slate-200 dark:bg-slate-700'
                }`}
              />
            ))}
            <span
              className={`text-[10px] font-bold ml-1.5 w-16 text-right ${
                watchedPassword.length > 0
                  ? STRENGTH_TEXT_COLORS[Math.max(0, strength - 1)]
                  : 'text-slate-400'
              }`}
            >
              {watchedPassword.length > 0
                ? strengthLabels[Math.max(0, strength - 1)]
                : '—'}
            </span>
          </div>
          {errors.password?.message && (
            <p className='text-[11px] font-semibold text-rose-600 dark:text-rose-400 mt-1'>
              {t(errors.password.message as AuthErrorKey)}
            </p>
          )}
        </div>

        {/* Guidelines Consent */}
        <div>
          <label className='flex items-start gap-2.5 cursor-pointer select-none pt-1'>
            <input
              type='checkbox'
              {...register('agreed')}
              className='mt-0.5 w-4 h-4 rounded border-slate-300 dark:border-slate-600 accent-rose-600 shrink-0'
            />
            <span className='text-xs text-slate-600 dark:text-slate-400 leading-relaxed'>
              {t('agreePrefix')}{' '}
              <button
                type='button'
                onClick={() => onOpenModal('guidelines')}
                className='font-bold text-slate-900 dark:text-white underline hover:text-rose-600'
              >
                {t('agreeGuidelines')}
              </button>{' '}
              {t('agreeAnd')}{' '}
              <button
                type='button'
                onClick={() => onOpenModal('privacy')}
                className='font-bold text-slate-900 dark:text-white underline hover:text-rose-600'
              >
                {t('agreePrivacy')}
              </button>
              .
            </span>
          </label>
          {errors.agreed?.message && (
            <p className='text-[11px] font-semibold text-rose-600 dark:text-rose-400 mt-1'>
              {t(errors.agreed.message as AuthErrorKey)}
            </p>
          )}
        </div>

        <button
          type='submit'
          disabled={isSubmitting}
          className='w-full py-3.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white text-sm font-bold shadow-md shadow-rose-600/20 transition-all min-h-[48px]'
        >
          {t('btnSignUpSubmit')}
        </button>
      </form>

      <p className='text-center text-xs text-slate-500 dark:text-slate-400 mt-5'>
        {t('haveAccountText')}{' '}
        <button
          type='button'
          onClick={() => onSwitchView('signin')}
          className='font-bold text-rose-600 dark:text-rose-400 hover:underline'
        >
          {t('haveAccountLink')}
        </button>
      </p>
    </div>
  );
}
