'use client';

import { useLocale, useTranslations } from 'next-intl';
import type { Faculty, LocaleCode } from '../../types';
import { ScoreBadge } from '../primitive/ScoreBadge';

interface FacultyGridProps {
  faculties: Faculty[];
  selectedFacultyId: string | null;
  onSelectFaculty: (facultyId: string | null) => void;
}

export function FacultyGrid({
  faculties,
  selectedFacultyId,
  onSelectFaculty,
}: FacultyGridProps) {
  const t = useTranslations('universityDetail');
  const locale = (useLocale() === 'ka' ? 'ka' : 'en') as LocaleCode;

  if (!faculties.length) {
    return (
      <section aria-label={t('faculties.title')}>
        <div className='flex flex-wrap items-center justify-between gap-2 mb-4'>
          <h2 className='text-xl sm:text-2xl font-extrabold text-slate-900'>
            {t('faculties.title')}
          </h2>
        </div>
        <div className='rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500'>
          {t('faculties.empty')}
        </div>
      </section>
    );
  }

  return (
    <section aria-label={t('faculties.title')}>
      <div className='flex flex-wrap items-end justify-between gap-3 mb-5'>
        <div>
          <h2 className='text-xl sm:text-2xl font-extrabold text-slate-900'>
            {t('faculties.title')}
          </h2>
          <p className='text-xs sm:text-sm text-slate-500 mt-0.5'>
            {t('faculties.hint')}
          </p>
        </div>

        <button
          type='button'
          onClick={() => onSelectFaculty(null)}
          className={`h-8 px-3.5 rounded-full text-xs font-bold border transition cursor-pointer ${
            selectedFacultyId === null
              ? 'bg-slate-900 text-white border-slate-900'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
          }`}
        >
          {t('faculties.all')}
        </button>
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5'>
        {faculties.map((faculty) => {
          const active = selectedFacultyId === faculty.id;
          return (
            <button
              key={faculty.id}
              type='button'
              onClick={() => onSelectFaculty(active ? null : faculty.id)}
              aria-pressed={active}
              className={`text-left p-4 sm:p-5 rounded-2xl border transition cursor-pointer flex items-start justify-between gap-3 ${
                active
                  ? 'border-[#1E3A8A] bg-[#EEF2FF] ring-1 ring-[#1E3A8A]'
                  : 'border-slate-200 bg-white hover:border-slate-300 shadow-xs'
              }`}
            >
              <div className='min-w-0'>
                <h3
                  className={`text-sm font-bold leading-snug ${
                    active ? 'text-[#1E3A8A]' : 'text-slate-900'
                  }`}
                >
                  {faculty.name[locale]}
                </h3>
                <p className='mt-1.5 text-xs font-medium text-slate-500'>
                  {t('faculties.professorsCount', {
                    count: faculty.professorCount,
                  })}
                </p>
              </div>
              <ScoreBadge
                score={faculty.avgRating}
                className='shrink-0 w-10 h-10 rounded-xl text-xs'
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}
