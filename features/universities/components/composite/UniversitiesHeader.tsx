'use client';

import { useTranslations } from 'next-intl';
import { FilterPill } from '../primitive/FilterPill';
import type { UniversityFilter, UniversitySort } from '../../types';

const FILTER_OPTIONS: readonly UniversityFilter[] = [
  'All',
  'Public',
  'Private',
  'Tbilisi',
];

const FILTER_LABEL_KEYS: Record<
  UniversityFilter,
  'filterAll' | 'filterPublic' | 'filterPrivate' | 'filterTbilisi'
> = {
  All: 'filterAll',
  Public: 'filterPublic',
  Private: 'filterPrivate',
  Tbilisi: 'filterTbilisi',
};

interface UniversitiesHeaderProps {
  search: string;
  onSearchChange: (value: string) => void;
  activeFilter: UniversityFilter;
  onFilterChange: (filter: UniversityFilter) => void;
  sortBy: UniversitySort;
  onSortChange: (sort: UniversitySort) => void;
}

export function UniversitiesHeader({
  search,
  onSearchChange,
  activeFilter,
  onFilterChange,
  sortBy,
  onSortChange,
}: UniversitiesHeaderProps) {
  const t = useTranslations('universities');

  return (
    <div className='bg-white border-b border-surface-border py-10'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex flex-col md:flex-row md:items-end justify-between gap-6'>
          <div>
            <h1 className='text-3xl font-extrabold text-slate-900 tracking-tight'>
              {t('title')}
            </h1>
            <p className='text-sm text-slate-600 mt-1'>{t('subtitle')}</p>
          </div>

          <div className='w-full md:w-80 relative'>
            <svg
              className='w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none'
              fill='none'
              stroke='currentColor'
              strokeWidth={2}
              viewBox='0 0 24 24'
            >
              <circle cx='11' cy='11' r='8' />
              <path d='m21 21-4.3-4.3' />
            </svg>
            <input
              type='text'
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={t('searchPlaceholder')}
              aria-label={t('searchPlaceholder')}
              className='w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-indigo/20 focus:border-brand-indigo'
            />
          </div>
        </div>

        <div className='mt-6 flex flex-wrap items-center justify-between gap-4'>
          <div className='flex flex-wrap items-center gap-2'>
            {FILTER_OPTIONS.map((filter) => (
              <FilterPill
                key={filter}
                label={t(FILTER_LABEL_KEYS[filter])}
                active={activeFilter === filter}
                onClick={() => onFilterChange(filter)}
              />
            ))}
          </div>

          <div className='flex items-center gap-2'>
            <label
              htmlFor='uni-sort-select'
              className='text-xs font-semibold text-slate-500'
            >
              {t('sortBy')}
            </label>
            <select
              id='uni-sort-select'
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as UniversitySort)}
              className='px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-indigo/20'
            >
              <option value='rating'>{t('sortRating')}</option>
              <option value='reviews'>{t('sortReviews')}</option>
              <option value='alpha'>{t('sortAlpha')}</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
