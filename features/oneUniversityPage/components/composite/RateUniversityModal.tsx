'use client';

import { useEffect } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useLocale, useTranslations } from 'next-intl';
import {
  ALL_METRICS,
  DEFAULT_METRICS,
  computeOverall,
  segmentColorClass,
} from '../../data';
import {
  rateUniversitySchema,
  type RateUniversityErrorKey,
  type RateUniversityValues,
} from '../../schema';
import type { LocaleCode, MetricScores, University } from '../../types';
import { ScoreBadge } from '../primitive/ScoreBadge';

interface RateUniversityModalProps {
  university: University;
  onClose: () => void;
  onSubmitReview: (payload: {
    facultyId: string | null;
    metrics: MetricScores;
    comment: string;
  }) => void;
}

export function RateUniversityModal({
  university,
  onClose,
  onSubmitReview,
}: RateUniversityModalProps) {
  const t = useTranslations('universityDetail');
  const locale = (useLocale() === 'ka' ? 'ka' : 'en') as LocaleCode;

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RateUniversityValues>({
    resolver: zodResolver(rateUniversitySchema),
    defaultValues: {
      facultyId: '',
      metrics: DEFAULT_METRICS,
      comment: '',
    },
  });

  const watchedMetrics =
    useWatch({ control, name: 'metrics' }) ?? DEFAULT_METRICS;
  const liveOverall = computeOverall(watchedMetrics);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  function onSubmit(data: RateUniversityValues) {
    onSubmitReview({
      facultyId: data.facultyId || null,
      metrics: data.metrics,
      comment: data.comment,
    });
  }

  return (
    <div
      role='dialog'
      aria-modal='true'
      aria-labelledby='rate-modal-title'
      onClick={onClose}
      className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs'
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className='bg-white w-full max-w-2xl max-h-[90vh] rounded-2xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden'
      >
        {/* Header */}
        <div className='flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-white shrink-0'>
          <div>
            <h3
              id='rate-modal-title'
              className='text-lg font-extrabold text-slate-900'
            >
              {t('rateModal.title', { school: university.shortName })}
            </h3>
            <p className='text-xs text-slate-500 mt-0.5'>
              {university.name[locale]}
            </p>
          </div>
          <button
            type='button'
            onClick={onClose}
            aria-label={t('common.close')}
            className='w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer'
          >
            <svg
              className='w-5 h-5'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth={2}
              strokeLinecap='round'
              strokeLinejoin='round'
            >
              <line x1='18' y1='6' x2='6' y2='18' />
              <line x1='6' y1='6' x2='18' y2='18' />
            </svg>
          </button>
        </div>

        {/* Form Body */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className='overflow-y-auto p-6 space-y-6'
        >
          {/* Live Score + Optional Faculty Picker */}
          <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200'>
            <div className='flex items-center gap-4'>
              <ScoreBadge
                score={liveOverall}
                className='w-16 h-16 rounded-xl text-2xl shrink-0'
              />
              <div>
                <div className='text-[11px] font-bold uppercase tracking-wider text-slate-500'>
                  {t('rateModal.liveOverall')}
                </div>
                <div className='text-xs text-slate-600 mt-0.5'>
                  {t('rateModal.liveHint')}
                </div>
              </div>
            </div>

            <div className='sm:w-56'>
              <label
                htmlFor='rate-faculty-select'
                className='block text-xs font-bold text-slate-700 mb-1'
              >
                {t('rateModal.facultyLabel')}
              </label>
              <select
                id='rate-faculty-select'
                {...register('facultyId')}
                className='w-full h-9 px-3 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-900 focus:outline-none focus:border-[#1E3A8A]'
              >
                <option value=''>{t('rateModal.allFaculties')}</option>
                {university.faculties.map((faculty) => (
                  <option key={faculty.id} value={faculty.id}>
                    {faculty.name[locale]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 11 Interactive Category Meters */}
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3'>
            {ALL_METRICS.map((key) => (
              <Controller
                key={key}
                control={control}
                name={`metrics.${key}`}
                render={({ field }) => {
                  const color = segmentColorClass(field.value);
                  return (
                    <div className='flex items-center justify-between gap-2'>
                      <span className='text-xs font-bold text-slate-900 truncate'>
                        {t(`metrics.${key}`)}
                      </span>
                      <div className='flex items-center gap-1 shrink-0'>
                        {[1, 2, 3, 4, 5].map((score) => (
                          <button
                            key={score}
                            type='button'
                            onClick={() => field.onChange(score)}
                            aria-label={t('rateModal.rateCategoryAria', {
                              category: t(`metrics.${key}`),
                              score,
                            })}
                            aria-pressed={score <= field.value}
                            className={`w-7 h-5 rounded-[4px] transition cursor-pointer ${
                              score <= field.value
                                ? color
                                : 'bg-slate-200 hover:bg-slate-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  );
                }}
              />
            ))}
          </div>

          {/* Comment Textarea */}
          <div>
            <label
              htmlFor='rate-comment'
              className='block text-xs font-bold text-slate-700 mb-1.5'
            >
              {t('rateModal.commentLabel')}
            </label>
            <textarea
              id='rate-comment'
              rows={4}
              aria-invalid={Boolean(errors.comment)}
              placeholder={t('rateModal.commentPlaceholder')}
              {...register('comment')}
              className='w-full rounded-xl border border-slate-200 p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/15'
            />
            {errors.comment?.message && (
              <p className='mt-1 text-xs font-semibold text-[#C81E3A]'>
                {t(errors.comment.message as RateUniversityErrorKey)}
              </p>
            )}
            <p className='mt-1.5 text-[11px] text-slate-500'>
              {t('rateModal.guidelines')}
            </p>
          </div>

          {/* Footer Actions */}
          <div className='flex items-center justify-end gap-2.5 pt-2 border-t border-slate-200'>
            <button
              type='button'
              onClick={onClose}
              className='h-10 px-5 rounded-full border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition cursor-pointer'
            >
              {t('common.cancel')}
            </button>
            <button
              type='submit'
              disabled={isSubmitting}
              className='h-10 px-6 rounded-full bg-[#C81E3A] hover:bg-[#A6162F] disabled:opacity-60 text-white text-xs font-bold transition cursor-pointer'
            >
              {t('rateModal.submit')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
