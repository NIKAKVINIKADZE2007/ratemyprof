'use client';

import { useEffect, useMemo, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { QUICK_DEMO_EMAILS, computeSha256, detectUniversity } from '../../api';
import {
  verifyEmailSchema,
  type AuthErrorKey,
  type VerifyEmailValues,
} from '../../schema';
import { DomainDetectBanner } from '../primitive/DomainDetectBanner';
import type { InfoModalType, UniversityDomainInfo } from '../../types';

interface VerifyEmailFormProps {
  initialEmail?: string;
  onDetectedSchoolChange: (school: string | null) => void;
  onOpenModal: (modal: Exclude<InfoModalType, null>) => void;
  onLaunchOtp: (email: string, uni: UniversityDomainInfo, hash: string) => void;
}

export function VerifyEmailForm({
  initialEmail = '',
  onDetectedSchoolChange,
  onOpenModal,
  onLaunchOtp,
}: VerifyEmailFormProps) {
  const t = useTranslations('authPage');
  const [liveHash, setLiveHash] = useState('');

  const {
    register,
    control,
    setValue,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<VerifyEmailValues>({
    resolver: zodResolver(verifyEmailSchema),
    defaultValues: { email: initialEmail },
  });

  const watchedEmail = useWatch({ control, name: 'email' }) ?? '';
  const detection = useMemo(
    () => detectUniversity(watchedEmail.trim()),
    [watchedEmail],
  );

  useEffect(() => {
    onDetectedSchoolChange(
      detection?.verifiedEligible ? detection.short : null,
    );
  }, [detection, onDetectedSchoolChange]);

  useEffect(() => {
    let active = true;
    const trimmed = watchedEmail.trim();

    if (trimmed && trimmed.includes('@')) {
      computeSha256(trimmed.toLowerCase()).then((digest) => {
        if (active) setLiveHash(digest);
      });
    } else {
      setLiveHash('');
    }

    return () => {
      active = false;
    };
  }, [watchedEmail]);

  async function onSubmit(data: VerifyEmailValues) {
    const uniResult = detectUniversity(data.email);
    if (!uniResult?.verifiedEligible) return;

    const digest = liveHash || (await computeSha256(data.email.toLowerCase()));
    onLaunchOtp(
      data.email,
      {
        short: uniResult.short,
        nameEn: uniResult.nameEn,
        nameKa: uniResult.nameKa,
      },
      digest,
    );
  }

  return (
    <div className='animate-fade-in'>
      <div className='mb-5'>
        <div className='inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold mb-3'>
          <span>✓</span>
          <span>{t('verifyBadgeLabel')}</span>
        </div>
        <h2 className='text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white'>
          {t('verifyTitle')}
        </h2>
        <p className='text-sm text-slate-500 dark:text-slate-400 mt-1'>
          {t('verifySub')}
        </p>
      </div>

      {/* Quick-Fill Demo Campus Buttons */}
      <div className='mb-4'>
        <div className='text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2'>
          {t('quickDemoLabel')}
        </div>
        <div className='flex flex-wrap gap-1.5'>
          {QUICK_DEMO_EMAILS.map((demoEmail) => (
            <button
              key={demoEmail}
              type='button'
              onClick={() =>
                setValue('email', demoEmail, {
                  shouldValidate: true,
                  shouldDirty: true,
                })
              }
              className='px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-emerald-500/15 hover:text-emerald-700 dark:hover:text-emerald-300 border border-slate-200 dark:border-slate-700 transition-colors'
            >
              @{demoEmail.split('@')[1]}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className='space-y-4' noValidate>
        <div>
          <label
            htmlFor='verify-email'
            className='block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5'
          >
            {t('labelUniEmail')}
          </label>
          <input
            id='verify-email'
            type='email'
            placeholder={t('verifyEmailPlaceholder')}
            aria-invalid={Boolean(errors.email)}
            {...register('email')}
            className='w-full px-3.5 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500'
          />
          <DomainDetectBanner detection={detection} />
          {errors.email?.message && (
            <p className='text-[11px] font-semibold text-rose-600 dark:text-rose-400 mt-1'>
              {t(errors.email.message as AuthErrorKey)}
            </p>
          )}
        </div>

        {/* Live SHA-256 Preview */}
        <div className='p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700/80 space-y-1.5'>
          <div className='flex items-center justify-between text-[11px] font-bold text-slate-700 dark:text-slate-200'>
            <span className='flex items-center gap-1.5'>
              <svg
                className='w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400'
                fill='none'
                stroke='currentColor'
                strokeWidth={2.2}
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  d='M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z'
                />
              </svg>
              <span>{t('hashBoxTitle')}</span>
            </span>
            <span className='text-[10px] font-semibold text-emerald-600 dark:text-emerald-400'>
              {t('hashBoxOneWay')}
            </span>
          </div>
          <div className='font-mono text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400 break-all leading-relaxed'>
            {liveHash || t('hashBoxPlaceholder')}
          </div>
        </div>

        <button
          type='submit'
          disabled={isSubmitting}
          className='w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-sm font-bold shadow-md shadow-emerald-600/20 transition-all min-h-[48px]'
        >
          {t('btnSendCode')}
        </button>
      </form>

      <p className='text-center text-xs text-slate-500 dark:text-slate-400 mt-5'>
        {t('missingDomainText')}{' '}
        <button
          type='button'
          onClick={() => onOpenModal('privacy')}
          className='font-bold text-slate-800 dark:text-slate-200 underline hover:text-rose-600'
        >
          {t('missingDomainLink')}
        </button>
      </p>
    </div>
  );
}
