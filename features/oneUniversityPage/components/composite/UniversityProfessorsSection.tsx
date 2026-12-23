'use client';

import { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/features/i18/navigation';
import type {
  Faculty,
  LocaleCode,
  ProfSortKey,
  ProfessorSummary,
} from '../../types';
import { ScoreBadge } from '../primitive/ScoreBadge';

interface UniversityProfessorsSectionProps {
  schoolShortName: string;
  professors: ProfessorSummary[];
  faculties: Faculty[];
  selectedFacultyId: string | null;
}

export function UniversityProfessorsSection({
  schoolShortName,
  professors,
  faculties,
  selectedFacultyId,
}: UniversityProfessorsSectionProps) {
  const t = useTranslations('universityDetail');
  const locale = (useLocale() === 'ka' ? 'ka' : 'en') as LocaleCode;
  const [sort, setSort] = useState<ProfSortKey>('rating');

  const filteredProfessors = useMemo(() => {
    const base = selectedFacultyId
      ? professors.filter((p) => p.facultyId === selectedFacultyId)
      : professors;

    return [...base].sort((a, b) =>
      sort === 'rating' ? b.rating - a.rating : b.reviewCount - a.reviewCount,
    );
  }, [professors, selectedFacultyId, sort]);

  return (
    <section
      id='professors-section'
      aria-label={t('professors.title', { school: schoolShortName })}
      className='scroll-mt-24'
    >
      <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5'>
        <div className='flex items-center gap-2.5'>
          <h2 className='text-xl sm:text-2xl font-extrabold text-slate-900'>
            {t('professors.title', { school: schoolShortName })}
          </h2>
          <span className='px-2.5 py-0.5 rounded-full bg-slate-200 text-xs font-bold text-slate-700 tabular-nums'>
            {filteredProfessors.length}
          </span>
        </div>

        <div className='flex flex-wrap items-center gap-2'>
          <div className='inline-flex rounded-full border border-slate-200 bg-white p-0.5'>
            <button
              type='button'
              onClick={() => setSort('rating')}
              className={`h-8 px-3 rounded-full text-xs font-bold transition cursor-pointer ${
                sort === 'rating'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t('professors.sortRating')}
            </button>
            <button
              type='button'
              onClick={() => setSort('reviews')}
              className={`h-8 px-3 rounded-full text-xs font-bold transition cursor-pointer ${
                sort === 'reviews'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t('professors.sortReviews')}
            </button>
          </div>

          <Link
            href='/professors/new'
            className='inline-flex items-center h-9 px-3.5 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-900 transition'
          >
            {t('professors.addMissing')}
          </Link>
        </div>
      </div>

      {!filteredProfessors.length ? (
        <div className='rounded-2xl border-2 border-dashed border-slate-300 bg-white p-10 text-center'>
          <p className='text-base font-extrabold text-slate-900'>
            {t('professors.emptyTitle')}
          </p>
          <p className='mt-1.5 text-sm text-slate-500 max-w-md mx-auto'>
            {t('professors.emptyBody')}
          </p>
          <Link
            href='/professors/new'
            className='mt-5 inline-flex items-center h-10 px-6 rounded-full bg-[#C81E3A] hover:bg-[#A6162F] text-white text-xs font-bold transition'
          >
            {t('professors.addBtn')}
          </Link>
        </div>
      ) : (
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-4'>
          {filteredProfessors.map((professor) => {
            const faculty = faculties.find((f) => f.id === professor.facultyId);
            return (
              <Link
                key={professor.slug}
                href={`/professors/${professor.slug}`}
                className='w-full text-left flex items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl border border-slate-200 bg-white hover:border-[#1E3A8A]/50 hover:shadow-md transition shadow-xs group'
              >
                <div className='flex items-start gap-4 min-w-0'>
                  <ScoreBadge
                    score={professor.rating}
                    className='w-14 h-14 rounded-xl shrink-0 text-lg'
                  />
                  <div className='min-w-0'>
                    <div className='text-base font-extrabold text-slate-900 group-hover:text-[#1E3A8A] truncate'>
                      {professor.name[locale]}
                    </div>
                    <div className='text-xs font-medium text-slate-500 mt-0.5 truncate'>
                      {professor.department[locale]}
                      {faculty ? ` · ${faculty.name[locale]}` : ''}
                    </div>
                    <div className='mt-2 flex flex-wrap items-center gap-1.5'>
                      <span className='px-2 py-0.5 rounded-full bg-slate-100 text-[11px] font-semibold text-slate-700'>
                        {professor.tag[locale]}
                      </span>
                      <span className='text-[11px] font-semibold text-slate-400'>
                        {t('professors.reviews', {
                          count: professor.reviewCount,
                        })}
                      </span>
                    </div>
                  </div>
                </div>

                <div className='flex items-center gap-3 shrink-0'>
                  <div className='hidden sm:flex flex-col items-end text-right tabular-nums'>
                    <span className='text-xs font-extrabold text-slate-900'>
                      {professor.wouldTakeAgain}%{' '}
                      <span className='font-medium text-slate-500'>
                        {t('professors.wouldTakeAgain')}
                      </span>
                    </span>
                    <span className='text-xs font-bold text-slate-600 mt-0.5'>
                      {professor.difficulty.toFixed(1)}{' '}
                      <span className='font-medium text-slate-500'>
                        {t('professors.difficulty')}
                      </span>
                    </span>
                  </div>
                  <svg
                    className='w-5 h-5 text-slate-400 group-hover:text-[#1E3A8A] transition'
                    viewBox='0 0 24 24'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth={2}
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  >
                    <polyline points='9 18 15 12 9 6' />
                  </svg>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
}
