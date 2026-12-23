'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import {
  facultyClaimSchema,
  type AuthErrorKey,
  type FacultyClaimValues,
} from '../../schema';

interface FacultyClaimFormProps {
  onBack: () => void;
  onSubmitted: (facultyEmail: string) => void;
}

export function FacultyClaimForm({
  onBack,
  onSubmitted,
}: FacultyClaimFormProps) {
  const t = useTranslations('authPage');
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FacultyClaimValues>({
    resolver: zodResolver(facultyClaimSchema),
    defaultValues: { name: '', email: '', directoryUrl: '' },
  });

  function onSubmit(data: FacultyClaimValues) {
    onSubmitted(data.email);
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

      <div className='mb-5'>
        <span className='inline-block px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 text-[11px] font-bold mb-2'>
          {t('facultyPortalBadge')}
        </span>
        <h2 className='text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white'>
          {t('facultyTitle')}
        </h2>
        <p className='text-sm text-slate-500 dark:text-slate-400 mt-1'>
          {t('facultySub')}
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className='space-y-4' noValidate>
        <div>
          <label
            htmlFor='faculty-name'
            className='block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5'
          >
            {t('facultyNameLabel')}
          </label>
          <input
            id='faculty-name'
            type='text'
            placeholder={t('facultyNamePlaceholder')}
            aria-invalid={Boolean(errors.name)}
            {...register('name')}
            className='w-full px-3.5 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500'
          />
          {errors.name?.message && (
            <p className='text-[11px] font-semibold text-rose-600 dark:text-rose-400 mt-1'>
              {t(errors.name.message as AuthErrorKey)}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor='faculty-email'
            className='block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5'
          >
            {t('facultyEmailLabel')}
          </label>
          <input
            id='faculty-email'
            type='email'
            placeholder={t('facultyEmailPlaceholder')}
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

        <div>
          <label
            htmlFor='faculty-url'
            className='block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5'
          >
            {t('facultyLinkLabel')}
          </label>
          <input
            id='faculty-url'
            type='url'
            placeholder={t('facultyLinkPlaceholder')}
            aria-invalid={Boolean(errors.directoryUrl)}
            {...register('directoryUrl')}
            className='w-full px-3.5 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500'
          />
          {errors.directoryUrl?.message && (
            <p className='text-[11px] font-semibold text-rose-600 dark:text-rose-400 mt-1'>
              {t(errors.directoryUrl.message as AuthErrorKey)}
            </p>
          )}
        </div>

        <button
          type='submit'
          disabled={isSubmitting}
          className='w-full py-3.5 rounded-xl bg-slate-900 dark:bg-rose-600 hover:bg-rose-600 disabled:opacity-60 text-white text-sm font-bold transition-all min-h-[48px]'
        >
          {t('facultySubmit')}
        </button>
      </form>
    </div>
  );
}
