'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { SAVED_UNI_FILTER_SLUGS } from '../../data';
import type {
  Locale,
  PriorityLevel,
  SavedProfessor,
  SavedSort,
  University,
} from '../../types';
import { getUniversityBySlug } from '../../utils';
import { EmptyStateCard } from '../primitive/EmptyStateCard';
import { SavedProfessorCard } from './SavedProfessorsCard';

interface SavedProfessorsTabProps {
  professors: SavedProfessor[];
  locale: Locale;
  universities: University[];
  compareSlugs: string[];
  onToggleCompare: (slug: string) => void;
  onOpenCompare: () => void;
  onCopyShortlist: () => void;
  onCyclePriority: (slug: string) => void;
  onSaveNote: (slug: string, note: string) => void;
  onRemoveProfessor: (slug: string) => void;
}

export function SavedProfessorsTab({
  professors,
  locale,
  universities,
  compareSlugs,
  onToggleCompare,
  onOpenCompare,
  onCopyShortlist,
  onCyclePriority,
  onSaveNote,
  onRemoveProfessor,
}: SavedProfessorsTabProps) {
  const t = useTranslations('dashboard');
  const router = useRouter();

  const [search, setSearch] = useState('');
  const [uniFilter, setUniFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<'all' | PriorityLevel>(
    'all',
  );
  const [sort, setSort] = useState<SavedSort>('highest');

  const visibleProfessors = useMemo(() => {
    const query = search.trim().toLowerCase();

    const filtered = professors.filter((prof) => {
      if (uniFilter !== 'all' && prof.uniSlug !== uniFilter) return false;
      if (priorityFilter !== 'all' && prof.priority !== priorityFilter)
        return false;

      if (query) {
        const uni = getUniversityBySlug(prof.uniSlug, universities);
        return (
          prof.name.en.toLowerCase().includes(query) ||
          prof.name.ka.toLowerCase().includes(query) ||
          prof.courseCode.toLowerCase().includes(query) ||
          prof.department.en.toLowerCase().includes(query) ||
          prof.department.ka.toLowerCase().includes(query) ||
          uni.shortName.toLowerCase().includes(query)
        );
      }

      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sort === 'easiest') return a.difficulty - b.difficulty;
      if (sort === 'reviewed') return b.reviewCount - a.reviewCount;
      return b.rating - a.rating;
    });
  }, [professors, search, uniFilter, priorityFilter, sort, universities]);

  const canCompare = compareSlugs.length >= 2;
  const hasActiveFilters = professors.length > 0;

  const resetFilters = () => {
    setSearch('');
    setUniFilter('all');
    setPriorityFilter('all');
  };

  return (
    <div className='space-y-5'>
      {/* Shortlist Action Banner */}
      <div className='rounded-2xl bg-brand-indigo-soft border border-indigo-200/80 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4'>
        <div className='flex items-start gap-3'>
          <div className='w-10 h-10 rounded-xl bg-brand-indigo text-white flex items-center justify-center shrink-0'>
            <svg
              className='w-5 h-5'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
              aria-hidden='true'
            >
              <path d='M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z' />
            </svg>
          </div>
          <div>
            <h3 className='text-sm font-extrabold text-brand-indigo'>
              {t('saved.bannerTitle')}
            </h3>
            <p className='text-xs text-slate-700 mt-0.5 leading-relaxed'>
              {t('saved.bannerBody')}
            </p>
          </div>
        </div>

        <div className='flex flex-wrap items-center gap-2 shrink-0'>
          <button
            type='button'
            onClick={onCopyShortlist}
            disabled={professors.length === 0}
            className='h-9 px-3.5 rounded-full bg-white border border-indigo-200 hover:bg-indigo-50 disabled:opacity-50 disabled:cursor-not-allowed text-xs font-bold text-brand-indigo inline-flex items-center gap-1.5 transition cursor-pointer'
          >
            <svg
              className='w-3.5 h-3.5'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
              aria-hidden='true'
            >
              <rect x='9' y='9' width='13' height='13' rx='2' ry='2' />
              <path d='M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1' />
            </svg>
            {t('saved.copyShortlist')}
          </button>

          <button
            type='button'
            onClick={onOpenCompare}
            disabled={!canCompare}
            className={`h-9 px-4 rounded-full text-xs font-bold transition ${
              canCompare
                ? 'bg-brand-indigo hover:bg-blue-900 text-white cursor-pointer'
                : 'bg-slate-200 text-slate-500 cursor-not-allowed'
            }`}
          >
            {t('saved.compareBtn', { count: compareSlugs.length })}
          </button>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className='rounded-2xl bg-white border border-surface-border p-4 shadow-sm space-y-3'>
        <div className='flex flex-col sm:flex-row gap-2.5'>
          <div className='relative flex-1'>
            <svg
              className='w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
              aria-hidden='true'
            >
              <circle cx='11' cy='11' r='8' />
              <line x1='21' y1='21' x2='16.65' y2='16.65' />
            </svg>
            <input
              type='search'
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('saved.searchPlaceholder')}
              className='w-full h-9 pl-9 pr-3 rounded-xl border border-surface-border bg-surface text-xs font-medium text-ink focus:outline-none focus:bg-white focus:border-brand-indigo'
            />
          </div>

          <select
            value={priorityFilter}
            onChange={(e) =>
              setPriorityFilter(e.target.value as 'all' | PriorityLevel)
            }
            aria-label={t('saved.allPriorities')}
            className='h-9 px-3 rounded-xl border border-surface-border bg-white text-xs font-bold text-ink focus:outline-none focus:border-brand-indigo'
          >
            <option value='all'>{t('saved.allPriorities')}</option>
            <option value='top'>{t('saved.priorityTop')}</option>
            <option value='spring'>{t('saved.prioritySpring')}</option>
            <option value='backup'>{t('saved.priorityBackup')}</option>
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SavedSort)}
            aria-label={t('saved.sortHighest')}
            className='h-9 px-3 rounded-xl border border-surface-border bg-white text-xs font-bold text-ink focus:outline-none focus:border-brand-indigo'
          >
            <option value='highest'>{t('saved.sortHighest')}</option>
            <option value='easiest'>{t('saved.sortEasiest')}</option>
            <option value='reviewed'>{t('saved.sortReviewed')}</option>
          </select>
        </div>

        <div className='flex flex-wrap items-center gap-1.5'>
          {SAVED_UNI_FILTER_SLUGS.map((slug) => (
            <button
              key={slug}
              type='button'
              onClick={() => setUniFilter(slug)}
              className={`h-8 px-3 rounded-full text-xs font-bold border transition cursor-pointer ${
                uniFilter === slug
                  ? 'bg-ink text-white border-ink'
                  : 'bg-white text-slate-600 border-surface-border hover:text-ink'
              }`}
            >
              {slug === 'all'
                ? t('saved.allUnis')
                : getUniversityBySlug(slug, universities).shortName}
            </button>
          ))}
        </div>
      </div>

      {/* Cards Grid or Empty State */}
      {visibleProfessors.length === 0 ? (
        <EmptyStateCard
          icon={
            <svg
              className='w-6 h-6'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
              aria-hidden='true'
            >
              <path d='M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z' />
            </svg>
          }
          title={t('saved.emptyTitle')}
          body={t('saved.emptyBody')}
          ctaLabel={
            hasActiveFilters ? t('saved.resetFilters') : t('saved.emptyCta')
          }
          onCtaClick={
            hasActiveFilters
              ? resetFilters
              : () => router.push(`/${locale}/professors`)
          }
        />
      ) : (
        <div className='grid grid-cols-1 xl:grid-cols-2 gap-4'>
          {visibleProfessors.map((prof) => (
            <SavedProfessorCard
              key={prof.slug}
              professor={prof}
              locale={locale}
              university={getUniversityBySlug(prof.uniSlug, universities)}
              isCompared={compareSlugs.includes(prof.slug)}
              onToggleCompare={onToggleCompare}
              onCyclePriority={onCyclePriority}
              onSaveNote={onSaveNote}
              onRemove={onRemoveProfessor}
            />
          ))}
        </div>
      )}
    </div>
  );
}
