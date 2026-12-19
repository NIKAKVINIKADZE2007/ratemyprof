'use client';

import { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/features/i18/navigation';
import type { University } from '@/features/universities/types';
import { ProfessorCard } from '../primitive/ProfessorCard';
import {
  ProfessorsFilterSidebar,
  type DepartmentOption,
} from './ProfessorsFilterSidebar';
import type {
  LanguageFilter,
  Professor,
  ProfessorFiltersState,
  ProfessorSort,
} from '../../types';

interface ProfessorsDirectoryProps {
  professors: Professor[];
  universities: University[];
  initialQuery?: string;
  initialUniversityId?: string;
  initialDepartment?: string;
}

export function ProfessorsDirectory({
  professors,
  universities,
  initialQuery = '',
  initialUniversityId = 'all',
  initialDepartment = 'all',
}: ProfessorsDirectoryProps) {
  const t = useTranslations('professors');
  const locale = useLocale();

  const [filters, setFilters] = useState<ProfessorFiltersState>({
    search: initialQuery,
    universityId: initialUniversityId,
    department: initialDepartment,
    minRating: 0,
    language: 'All',
    sortBy: 'rating',
  });
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const availableDepartments = useMemo<DepartmentOption[]>(() => {
    const scope =
      filters.universityId === 'all'
        ? professors
        : professors.filter(
            (prof) => prof.universityId === filters.universityId,
          );

    const map = new Map<string, string>();
    for (const prof of scope) {
      map.set(
        prof.department,
        locale === 'ka' ? prof.departmentKa : prof.department,
      );
    }

    return Array.from(map.entries())
      .map(([value, label]) => ({ value, label }))
      .sort((a, b) => a.label.localeCompare(b.label, locale));
  }, [professors, filters.universityId, locale]);

  const filteredProfessors = useMemo(() => {
    const trimmed = filters.search.trim();
    const lowered = trimmed.toLowerCase();

    const list = professors.filter((prof) => {
      const matchesQuery =
        !trimmed ||
        prof.name.toLowerCase().includes(lowered) ||
        prof.nameKa.includes(trimmed) ||
        prof.universityCode.toLowerCase().includes(lowered) ||
        prof.courses.some((course) => course.toLowerCase().includes(lowered));

      const matchesUni =
        filters.universityId === 'all' ||
        prof.universityId === filters.universityId;

      const matchesDept =
        filters.department === 'all' ||
        prof.department.toLowerCase() === filters.department.toLowerCase();

      const matchesRating = prof.rating >= filters.minRating;

      const matchesLang =
        filters.language === 'All' ||
        prof.language === filters.language ||
        prof.language === 'Both';

      return (
        matchesQuery &&
        matchesUni &&
        matchesDept &&
        matchesRating &&
        matchesLang
      );
    });

    return [...list].sort((a, b) => {
      if (filters.sortBy === 'reviews') return b.reviews - a.reviews;
      if (filters.sortBy === 'wouldTakeAgain') {
        return b.wouldTakeAgain - a.wouldTakeAgain;
      }
      if (filters.sortBy === 'difficultyAsc')
        return a.difficulty - b.difficulty;
      return b.rating - a.rating;
    });
  }, [professors, filters]);

  const activeFilterCount =
    (filters.search.trim() ? 1 : 0) +
    (filters.universityId !== 'all' ? 1 : 0) +
    (filters.department !== 'all' ? 1 : 0) +
    (filters.minRating > 0 ? 1 : 0) +
    (filters.language !== 'All' ? 1 : 0);

  const hasActiveFilters = activeFilterCount > 0 || filters.sortBy !== 'rating';

  const addProfessorHref = useMemo(() => {
    const params = new URLSearchParams();
    if (filters.search.trim()) params.set('q', filters.search.trim());
    if (filters.universityId !== 'all') params.set('uni', filters.universityId);
    const qs = params.toString();
    return qs ? `/professors/new?${qs}` : '/professors/new';
  }, [filters.search, filters.universityId]);

  function handleUniversityChange(nextUniversityId: string) {
    setFilters((prev) => {
      const deptExists =
        prev.department === 'all' ||
        professors.some(
          (prof) =>
            (nextUniversityId === 'all' ||
              prof.universityId === nextUniversityId) &&
            prof.department.toLowerCase() === prev.department.toLowerCase(),
        );

      return {
        ...prev,
        universityId: nextUniversityId,
        department: deptExists ? prev.department : 'all',
      };
    });
  }

  function handleReset() {
    setFilters({
      search: '',
      universityId: 'all',
      department: 'all',
      minRating: 0,
      language: 'All',
      sortBy: 'rating',
    });
  }

  return (
    <>
      {/* Header Band */}
      <div className='bg-white border-b border-surface-border py-10'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex flex-col sm:flex-row sm:items-end justify-between gap-4'>
            <div>
              <h1 className='text-3xl font-extrabold text-slate-900 tracking-tight'>
                {t('title')}
              </h1>
              <p className='text-sm text-slate-600 mt-1'>{t('subtitle')}</p>
            </div>

            <div className='flex items-center gap-2'>
              <button
                type='button'
                onClick={() => setMobileFiltersOpen(true)}
                className='lg:hidden inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors'
              >
                <svg
                  className='w-4 h-4'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth={2}
                  viewBox='0 0 24 24'
                >
                  <path d='M3 5h18M6 12h12M10 19h4' />
                </svg>
                <span>{t('mobileFiltersBtn')}</span>
                {activeFilterCount > 0 && (
                  <span className='px-1.5 py-0.5 rounded-full bg-brand-indigo text-white text-[11px] font-bold leading-none'>
                    {activeFilterCount}
                  </span>
                )}
              </button>

              <Link
                href={addProfessorHref}
                className='inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-brand-indigo hover:bg-blue-900 text-white text-sm font-bold transition-colors shadow-sm whitespace-nowrap'
              >
                {t('addProfessorBtn')}
              </Link>
            </div>
          </div>

          <p className='text-xs font-semibold text-slate-500 mt-4'>
            {t('showingCount', {
              count: filteredProfessors.length,
              total: professors.length,
            })}
          </p>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10'>
        <div className='grid grid-cols-1 lg:grid-cols-[290px_1fr] gap-8 items-start'>
          <ProfessorsFilterSidebar
            filters={filters}
            universities={universities}
            departments={availableDepartments}
            hasActiveFilters={hasActiveFilters}
            mobileOpen={mobileFiltersOpen}
            onCloseMobile={() => setMobileFiltersOpen(false)}
            onSearchChange={(search) =>
              setFilters((prev) => ({ ...prev, search }))
            }
            onUniversityChange={handleUniversityChange}
            onDepartmentChange={(department) =>
              setFilters((prev) => ({ ...prev, department }))
            }
            onMinRatingChange={(minRating) =>
              setFilters((prev) => ({ ...prev, minRating }))
            }
            onLanguageChange={(language: LanguageFilter) =>
              setFilters((prev) => ({ ...prev, language }))
            }
            onSortChange={(sortBy: ProfessorSort) =>
              setFilters((prev) => ({ ...prev, sortBy }))
            }
            onReset={handleReset}
          />

          <div className='space-y-6'>
            {filteredProfessors.length > 0 ? (
              <>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
                  {filteredProfessors.map((prof) => (
                    <ProfessorCard key={prof.id} professor={prof} />
                  ))}
                </div>

                {/* Bottom Add Missing Professor Prompt */}
                <div className='bg-white rounded-2xl border border-dashed border-slate-300 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4'>
                  <div>
                    <h3 className='text-base font-extrabold text-slate-900'>
                      {t('missingTitle')}
                    </h3>
                    <p className='text-sm text-slate-600 mt-0.5'>
                      {t('missingSubtitle')}
                    </p>
                  </div>
                  <Link
                    href={addProfessorHref}
                    className='inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors whitespace-nowrap'
                  >
                    {t('missingCta')}
                  </Link>
                </div>
              </>
            ) : (
              <div className='bg-white rounded-2xl border border-surface-border p-10 text-center'>
                <h3 className='text-lg font-extrabold text-slate-900'>
                  {t('emptyTitle')}
                </h3>
                <p className='text-sm text-slate-600 mt-1 max-w-md mx-auto'>
                  {t('emptySubtitle')}
                </p>
                <div className='mt-5 flex flex-wrap items-center justify-center gap-3'>
                  <Link
                    href={addProfessorHref}
                    className='inline-flex items-center px-5 py-2.5 rounded-xl bg-brand-indigo hover:bg-blue-900 text-white text-sm font-bold transition-colors'
                  >
                    {t('emptyCta')}
                  </Link>
                  {hasActiveFilters && (
                    <button
                      type='button'
                      onClick={handleReset}
                      className='inline-flex items-center px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors'
                    >
                      {t('resetFilters')}
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
