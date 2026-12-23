'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/features/i18/navigation';
import type {
  LocaleCode,
  ProfessorDetail,
  ProfessorDetailTagKey,
  ProfessorStats,
} from '../../types';
import { starBarClass, toneBoxClass } from '../../data';

interface ProfessorHeroProps {
  professor: ProfessorDetail;
  stats: ProfessorStats;
  courses: string[];
  courseFilter: string;
  starFilter: number | null;
  tagFilter: ProfessorDetailTagKey | null;
  isSaved: boolean;
  onToggleCourse: (code: string) => void;
  onToggleStar: (star: number) => void;
  onClearStarFilter: () => void;
  onToggleTag: (tag: ProfessorDetailTagKey) => void;
  onRate: () => void;
  onToggleSave: () => void;
  onCompare: () => void;
}

export function ProfessorHero({
  professor,
  stats,
  courses,
  courseFilter,
  starFilter,
  tagFilter,
  isSaved,
  onToggleCourse,
  onToggleStar,
  onClearStarFilter,
  onToggleTag,
  onRate,
  onToggleSave,
  onCompare,
}: ProfessorHeroProps) {
  const t = useTranslations('professorDetail');
  const locale = (useLocale() === 'ka' ? 'ka' : 'en') as LocaleCode;

  const courseChips = courses.map((code) => {
    const active = courseFilter === code;
    return (
      <button
        key={code}
        type='button'
        onClick={() => onToggleCourse(code)}
        className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition cursor-pointer ${
          active
            ? 'bg-brand-indigo text-white border-brand-indigo'
            : 'bg-slate-50 text-slate-700 border-surface-border hover:border-brand-indigo/40 hover:bg-brand-indigo-soft'
        }`}
      >
        {code}
      </button>
    );
  });

  const distRows = [5, 4, 3, 2, 1].map((star) => {
    const count = stats.dist[star] || 0;
    const pct = stats.total ? Math.round((count / stats.total) * 100) : 0;
    const active = starFilter === star;

    return (
      <button
        key={star}
        type='button'
        onClick={() => onToggleStar(star)}
        className={`w-full flex items-center gap-3 px-2 py-1.5 rounded-xl text-left transition cursor-pointer ${
          active ? 'bg-brand-indigo-soft ring-1 ring-indigo-300' : 'hover:bg-white'
        }`}
      >
        <span className='w-7 text-xs font-extrabold text-slate-700 shrink-0 tabular-nums'>
          {star}★
        </span>
        <div className='flex-1 h-3 rounded-full bg-slate-200 overflow-hidden'>
          <div
            className={`h-full rounded-full transition-all duration-300 ${starBarClass(star)}`}
            style={{ width: `${pct}%` }}
          />
        </div>
        <span className='w-6 text-right text-xs font-bold text-slate-600 tabular-nums shrink-0'>
          {count}
        </span>
      </button>
    );
  });

  return (
    <div className='grid grid-cols-1 lg:grid-cols-12 gap-8 items-start'>
      {/* Left Column */}
      <div className='lg:col-span-7 space-y-5'>
        <div>
          {stats.total > 0 ? (
            <div className='flex items-baseline gap-2.5'>
              <span
                className={`px-3.5 py-1.5 rounded-2xl text-4xl sm:text-5xl font-extrabold leading-none tabular-nums ${toneBoxClass(
                  stats.avgQ,
                )}`}
              >
                {stats.avgQ.toFixed(1)}
              </span>
              <span className='text-lg font-bold text-slate-400'>/ 5</span>
            </div>
          ) : (
            <span className='inline-block px-3.5 py-2 rounded-xl bg-slate-100 text-slate-500 text-sm font-bold'>
              {t('hero.noRatings')}
            </span>
          )}
          <p className='mt-2 text-xs font-semibold text-slate-500'>
            {stats.total > 0
              ? `${t('hero.overall')} · ${t('hero.basedOn', { count: stats.total })}`
              : t('hero.overall')}
          </p>
        </div>

        <div>
          <h1 className='text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900'>
            {professor.name[locale]}
          </h1>
          <div className='mt-2 flex flex-wrap items-center gap-2 text-sm text-slate-500'>
            <span>{professor.title[locale]}</span>
            <span className='text-slate-300'>•</span>
            <span className='font-bold text-slate-800'>
              {professor.department[locale]}
            </span>
            <span className='text-slate-300'>•</span>
            <Link
              href={`/universities/${professor.universitySlug}`}
              className='inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-brand-indigo-soft text-brand-indigo font-bold text-xs hover:underline'
            >
              <svg
                className='w-3.5 h-3.5'
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth={2}
                aria-hidden='true'
              >
                <path d='M3 21h18M5 21V7l8-4v18M19 21V11l-6-4' />
              </svg>
              {professor.universityShort} — {professor.universityName[locale]}
            </Link>
          </div>
        </div>

        {/* Stats Strip */}
        <div className='flex flex-wrap items-center gap-6 py-4 border-y border-surface-border'>
          <div>
            <div className='text-3xl font-extrabold text-slate-900 tabular-nums'>
              {stats.total > 0 ? `${stats.takeAgainPct}%` : '—'}
            </div>
            <div className='text-xs font-semibold text-slate-500 mt-0.5'>
              {t('hero.wouldTakeAgain')}
            </div>
          </div>
          <div className='border-l border-surface-border pl-6'>
            <div className='text-3xl font-extrabold text-slate-900 tabular-nums'>
              {stats.total > 0 ? stats.avgD.toFixed(1) : '—'}
            </div>
            <div className='text-xs font-semibold text-slate-500 mt-0.5'>
              {t('hero.difficulty')}
            </div>
          </div>
          {courses.length > 0 && (
            <div className='border-l border-surface-border pl-6 min-w-0'>
              <div className='text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5'>
                {t('hero.coursesLabel')}
              </div>
              <div className='flex flex-wrap gap-1.5'>{courseChips}</div>
            </div>
          )}
        </div>

        {/* Action Pills */}
        <div className='flex flex-wrap items-center gap-2.5'>
          <button
            type='button'
            onClick={onRate}
            className='inline-flex items-center gap-1.5 h-11 px-6 rounded-full bg-brand-crimson hover:bg-brand-crimson-dark text-white text-sm font-bold shadow-sm transition cursor-pointer'
          >
            <svg
              className='w-4 h-4'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth={2.5}
              aria-hidden='true'
            >
              <line x1='12' y1='5' x2='12' y2='19' />
              <line x1='5' y1='12' x2='19' y2='12' />
            </svg>
            {t('hero.rate')}
          </button>

          <button
            type='button'
            onClick={onToggleSave}
            className={`inline-flex items-center gap-1.5 h-11 px-5 rounded-full border text-sm font-bold transition cursor-pointer ${
              isSaved
                ? 'border-brand-indigo bg-brand-indigo-soft text-brand-indigo'
                : 'border-slate-300 bg-white text-slate-900 hover:bg-slate-50'
            }`}
          >
            <svg
              className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`}
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth={2}
              aria-hidden='true'
            >
              <path d='M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z' />
            </svg>
            {isSaved ? t('hero.saved') : t('hero.save')}
          </button>

          <button
            type='button'
            onClick={onCompare}
            className='inline-flex items-center gap-1.5 h-11 px-5 rounded-full border border-slate-300 bg-white hover:bg-slate-50 text-sm font-bold text-slate-900 transition cursor-pointer'
          >
            <svg
              className='w-4 h-4 text-slate-600'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth={2}
              aria-hidden='true'
            >
              <path d='M18 20V10M12 20V4M6 20v-6' />
            </svg>
            {t('hero.compare')}
          </button>
        </div>
      </div>

      {/* Right Column: Distribution + Top Tags */}
      <div className='lg:col-span-5'>
        <div className='rounded-2xl bg-slate-50 border border-surface-border p-5'>
          <div className='flex items-center justify-between gap-2 mb-3'>
            <h2 className='text-sm font-extrabold text-slate-900'>
              {t('hero.distTitle')}
            </h2>
            {starFilter !== null && (
              <button
                type='button'
                onClick={onClearStarFilter}
                className='text-xs font-bold text-brand-indigo hover:underline cursor-pointer'
              >
                {t('hero.clearFilter')}
              </button>
            )}
          </div>
          <div className='space-y-1.5'>{distRows}</div>
        </div>

        {stats.topTags.length > 0 && (
          <div className='mt-4'>
            <div className='text-[11px] font-extrabold uppercase tracking-wider text-slate-400 mb-2'>
              {t('hero.topTags')}
            </div>
            <div className='flex flex-wrap gap-1.5'>
              {stats.topTags.map(([tagId, count]) => {
                const active = tagFilter === tagId;
                return (
                  <button
                    key={tagId}
                    type='button'
                    onClick={() => onToggleTag(tagId)}
                    className={`px-3 py-1 rounded-full text-xs font-bold border transition cursor-pointer ${
                      active
                        ? 'bg-brand-indigo text-white border-brand-indigo'
                        : 'bg-white text-slate-700 border-surface-border hover:border-brand-indigo/40 hover:bg-brand-indigo-soft'
                    }`}
                  >
                    {t(`tags.${tagId}`)}{' '}
                    <span
                      className={
                        active ? 'text-indigo-200' : 'text-slate-400'
                      }
                    >
                      ({count})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
