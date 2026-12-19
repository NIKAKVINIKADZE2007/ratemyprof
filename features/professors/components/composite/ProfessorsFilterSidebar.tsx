'use client';

import { useEffect } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import type { University } from '@/features/universities/types';
import type {
  LanguageFilter,
  ProfessorFiltersState,
  ProfessorSort,
} from '../../types';

export interface DepartmentOption {
  value: string;
  label: string;
}

interface ProfessorsFilterSidebarProps {
  filters: ProfessorFiltersState;
  universities: University[];
  departments: DepartmentOption[];
  hasActiveFilters: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onSearchChange: (value: string) => void;
  onUniversityChange: (value: string) => void;
  onDepartmentChange: (value: string) => void;
  onMinRatingChange: (value: number) => void;
  onLanguageChange: (value: LanguageFilter) => void;
  onSortChange: (value: ProfessorSort) => void;
  onReset: () => void;
}

const LANGUAGE_OPTIONS: readonly LanguageFilter[] = ['All', 'GE', 'EN'];

const LANGUAGE_LABEL_KEYS: Record<
  LanguageFilter,
  'langAll' | 'langGe' | 'langEn'
> = {
  All: 'langAll',
  GE: 'langGe',
  EN: 'langEn',
};

interface FilterFieldsProps extends Omit<
  ProfessorsFilterSidebarProps,
  'mobileOpen' | 'onCloseMobile'
> {
  idPrefix: string;
}

function FilterFields({
  idPrefix,
  filters,
  universities,
  departments,
  hasActiveFilters,
  onSearchChange,
  onUniversityChange,
  onDepartmentChange,
  onMinRatingChange,
  onLanguageChange,
  onSortChange,
  onReset,
}: FilterFieldsProps) {
  const t = useTranslations('professors');
  const locale = useLocale();

  return (
    <div className='space-y-5'>
      {/* Search */}
      <div>
        <label
          htmlFor={`${idPrefix}-search`}
          className='block text-xs font-bold text-slate-700 mb-1.5'
        >
          {t('searchLabel')}
        </label>
        <div className='relative'>
          <svg
            className='w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none'
            fill='none'
            stroke='currentColor'
            strokeWidth={2}
            viewBox='0 0 24 24'
          >
            <circle cx='11' cy='11' r='8' />
            <path d='m21 21-4.3-4.3' />
          </svg>
          <input
            id={`${idPrefix}-search`}
            type='text'
            value={filters.search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t('searchPlaceholder')}
            className='w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-indigo/20 focus:border-brand-indigo'
          />
        </div>
      </div>

      {/* University */}
      <div>
        <label
          htmlFor={`${idPrefix}-uni`}
          className='block text-xs font-bold text-slate-700 mb-1.5'
        >
          {t('universityLabel')}
        </label>
        <select
          id={`${idPrefix}-uni`}
          value={filters.universityId}
          onChange={(e) => onUniversityChange(e.target.value)}
          className='w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-indigo/20 focus:border-brand-indigo'
        >
          <option value='all'>{t('allUniversities')}</option>
          {universities.map((uni) => (
            <option key={uni.id} value={uni.id}>
              {uni.code} — {locale === 'ka' ? uni.nameKa : uni.name}
            </option>
          ))}
        </select>
      </div>

      {/* Department */}
      <div>
        <label
          htmlFor={`${idPrefix}-dept`}
          className='block text-xs font-bold text-slate-700 mb-1.5'
        >
          {t('departmentLabel')}
        </label>
        <select
          id={`${idPrefix}-dept`}
          value={filters.department}
          onChange={(e) => onDepartmentChange(e.target.value)}
          className='w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-indigo/20 focus:border-brand-indigo'
        >
          <option value='all'>{t('allDepartments')}</option>
          {departments.map((dept) => (
            <option key={dept.value} value={dept.value}>
              {dept.label}
            </option>
          ))}
        </select>
      </div>

      {/* Teaching Language */}
      <div>
        <span className='block text-xs font-bold text-slate-700 mb-1.5'>
          {t('languageLabel')}
        </span>
        <div className='grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-100 border border-slate-200/70'>
          {LANGUAGE_OPTIONS.map((option) => {
            const active = filters.language === option;
            return (
              <button
                key={option}
                type='button'
                aria-pressed={active}
                onClick={() => onLanguageChange(option)}
                className={`py-1.5 rounded-lg text-xs font-bold transition-all ${
                  active
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t(LANGUAGE_LABEL_KEYS[option])}
              </button>
            );
          })}
        </div>
      </div>

      {/* Minimum Rating */}
      <div>
        <label
          htmlFor={`${idPrefix}-rating`}
          className='block text-xs font-bold text-slate-700 mb-1.5'
        >
          {t('minRatingLabel')}
        </label>
        <select
          id={`${idPrefix}-rating`}
          value={filters.minRating}
          onChange={(e) => onMinRatingChange(Number(e.target.value))}
          className='w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-indigo/20 focus:border-brand-indigo'
        >
          <option value={0}>{t('anyRating')}</option>
          <option value={4}>{t('rating4Plus')}</option>
          <option value={3}>{t('rating3Plus')}</option>
          <option value={2}>{t('rating2Plus')}</option>
        </select>
      </div>

      {/* Sort */}
      <div>
        <label
          htmlFor={`${idPrefix}-sort`}
          className='block text-xs font-bold text-slate-700 mb-1.5'
        >
          {t('sortLabel')}
        </label>
        <select
          id={`${idPrefix}-sort`}
          value={filters.sortBy}
          onChange={(e) => onSortChange(e.target.value as ProfessorSort)}
          className='w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-indigo/20 focus:border-brand-indigo'
        >
          <option value='rating'>{t('sortRating')}</option>
          <option value='reviews'>{t('sortReviews')}</option>
          <option value='wouldTakeAgain'>{t('sortWouldTakeAgain')}</option>
          <option value='difficultyAsc'>{t('sortDifficultyAsc')}</option>
        </select>
      </div>

      {/* Reset */}
      <button
        type='button'
        onClick={onReset}
        disabled={!hasActiveFilters}
        className={`w-full py-2.5 rounded-xl text-xs font-bold border transition-colors ${
          hasActiveFilters
            ? 'border-slate-200 text-slate-700 hover:bg-slate-50'
            : 'border-slate-100 text-slate-300 cursor-not-allowed'
        }`}
      >
        {t('resetFilters')}
      </button>
    </div>
  );
}

export function ProfessorsFilterSidebar({
  mobileOpen,
  onCloseMobile,
  ...fieldProps
}: ProfessorsFilterSidebarProps) {
  const t = useTranslations('professors');

  useEffect(() => {
    if (!mobileOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onCloseMobile();
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen, onCloseMobile]);

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className='hidden lg:block'>
        <div className='sticky top-24 bg-white rounded-2xl border border-surface-border p-5 shadow-card'>
          <div className='flex items-center justify-between mb-5'>
            <h2 className='text-sm font-extrabold text-slate-900 uppercase tracking-wider'>
              {t('filtersTitle')}
            </h2>
          </div>
          <FilterFields idPrefix='prof-desktop' {...fieldProps} />
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          role='dialog'
          aria-modal='true'
          aria-label={t('filtersTitle')}
          onClick={onCloseMobile}
          className='fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex justify-end lg:hidden'
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className='w-full max-w-xs h-full bg-white shadow-2xl p-5 overflow-y-auto flex flex-col'
          >
            <div className='flex items-center justify-between mb-5'>
              <h2 className='text-base font-extrabold text-slate-900'>
                {t('filtersTitle')}
              </h2>
              <button
                type='button'
                onClick={onCloseMobile}
                aria-label={t('closeFilters')}
                className='w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors'
              >
                <svg
                  className='w-4 h-4'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth={2.5}
                  viewBox='0 0 24 24'
                >
                  <path d='M18 6 6 18M6 6l12 12' />
                </svg>
              </button>
            </div>
            <FilterFields idPrefix='prof-mobile' {...fieldProps} />
          </div>
        </div>
      )}
    </>
  );
}
