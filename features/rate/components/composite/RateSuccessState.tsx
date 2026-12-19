'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/features/i18/navigation';
import { RatingBadge } from '@/features/home/components/primitive/RatingBadge';
import type { Professor } from '@/features/professors/types';
import type { RateProfessorResult } from '../../types';

interface RateSuccessStateProps {
  professor: Professor;
  result: RateProfessorResult;
  onRateAnother: () => void;
}

export function RateSuccessState({
  professor,
  result,
  onRateAnother,
}: RateSuccessStateProps) {
  const t = useTranslations('rate');
  const locale = useLocale();

  const professorName = locale === 'ka' ? professor.nameKa : professor.name;
  const { payload } = result;

  return (
    <div className='bg-white rounded-3xl border border-surface-border shadow-card p-6 sm:p-10 text-center'>
      <div className='w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-5'>
        <svg
          className='w-7 h-7'
          fill='none'
          stroke='currentColor'
          strokeWidth={2.5}
          viewBox='0 0 24 24'
        >
          <path d='m5 12 5 5L20 7' />
        </svg>
      </div>

      <h2 className='text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight'>
        {t('success.title')}
      </h2>
      <p className='text-sm text-slate-600 mt-2 max-w-md mx-auto'>
        {t('success.subtitle', {
          professor: professorName,
          course: payload.courseCode,
        })}
      </p>

      {/* Submitted Snapshot */}
      <div className='mt-7 grid grid-cols-3 gap-3 max-w-md mx-auto p-4 rounded-2xl bg-slate-50 border border-slate-200/80'>
        <div className='flex flex-col items-center gap-1.5'>
          <RatingBadge score={payload.quality} className='rounded-xl' />
          <span className='text-[11px] font-semibold text-slate-500'>
            {t('success.quality')}
          </span>
        </div>
        <div className='flex flex-col items-center justify-center'>
          <span className='text-xl font-extrabold text-slate-900 leading-none'>
            {payload.difficulty} / 5
          </span>
          <span className='text-[11px] font-semibold text-slate-500 mt-2'>
            {t('success.difficulty')}
          </span>
        </div>
        <div className='flex flex-col items-center justify-center'>
          <span className='text-xl font-extrabold text-slate-900 leading-none'>
            {payload.wouldTakeAgain ? t('yes') : t('no')}
          </span>
          <span className='text-[11px] font-semibold text-slate-500 mt-2'>
            {t('success.wouldTakeAgain')}
          </span>
        </div>
      </div>

      <p className='text-xs text-slate-400 mt-5 max-w-md mx-auto'>
        {t('success.previewNote')}
      </p>

      <div className='mt-7 flex flex-wrap items-center justify-center gap-3'>
        <Link
          href={`/professors/${professor.id}`}
          className='inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-brand-indigo hover:bg-blue-900 text-white text-sm font-bold transition-colors shadow-sm'
        >
          {t('success.viewProfile')}
        </Link>
        <Link
          href='/professors'
          className='inline-flex items-center justify-center px-5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-sm font-bold text-slate-700 transition-colors'
        >
          {t('success.browseProfessors')}
        </Link>
        <button
          type='button'
          onClick={onRateAnother}
          className='inline-flex items-center justify-center px-5 py-2.5 rounded-xl text-sm font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors'
        >
          {t('success.rateAnother')}
        </button>
      </div>
    </div>
  );
}
