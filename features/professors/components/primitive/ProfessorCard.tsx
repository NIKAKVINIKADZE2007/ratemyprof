'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/features/i18/navigation';
import { RatingBadge } from '@/features/home/components/primitive/RatingBadge';
import { LanguageBadge } from './LanguageBadge';
import type { Professor } from '../../types';

interface ProfessorCardProps {
  professor: Professor;
}

function getDifficultyColor(difficulty: number): string {
  if (difficulty >= 4) return 'text-red-600';
  if (difficulty >= 3) return 'text-amber-600';
  return 'text-emerald-600';
}

export function ProfessorCard({ professor }: ProfessorCardProps) {
  const t = useTranslations('professors');
  const locale = useLocale();

  const displayName = locale === 'ka' ? professor.nameKa : professor.name;
  const displayDept =
    locale === 'ka' ? professor.departmentKa : professor.department;

  return (
    <Link
      href={`/professors/${professor.id}`}
      className='group bg-white rounded-2xl border border-surface-border p-5 shadow-card hover:shadow-card-hover hover:border-slate-300 transition-all flex flex-col gap-4'
    >
      {/* Top row: rating + language + review count */}
      <div className='flex items-start justify-between gap-3'>
        <div className='flex items-center gap-3'>
          <RatingBadge
            score={professor.rating}
            suffix='★'
            className='rounded-xl'
          />
          <span className='text-xs font-semibold text-slate-500'>
            {t('reviews', { count: professor.reviews })}
          </span>
        </div>
        <LanguageBadge language={professor.language} />
      </div>

      {/* Name, university & department */}
      <div>
        <h3 className='text-lg font-extrabold text-slate-900 group-hover:text-brand-indigo transition-colors leading-snug'>
          {displayName}
        </h3>
        <p className='text-xs font-semibold text-slate-500 mt-1'>
          <span className='text-slate-700'>{professor.universityCode}</span>
          <span className='mx-1.5 text-slate-300'>•</span>
          <span>{displayDept}</span>
        </p>
        {professor.courses.length > 0 && (
          <p className='text-[11px] font-medium text-slate-400 mt-1'>
            {professor.courses.slice(0, 3).join(' · ')}
          </p>
        )}
      </div>

      {/* Metrics */}
      <div className='grid grid-cols-2 gap-3 pt-3 border-t border-slate-100'>
        <div>
          <p className='text-lg font-extrabold text-slate-900 leading-none'>
            {professor.wouldTakeAgain}%
          </p>
          <p className='text-[11px] font-medium text-slate-500 mt-1'>
            {t('wouldTakeAgain')}
          </p>
        </div>
        <div>
          <p
            className={`text-lg font-extrabold leading-none ${getDifficultyColor(
              professor.difficulty,
            )}`}
          >
            {professor.difficulty.toFixed(1)}{' '}
            <span className='text-xs font-semibold text-slate-400'>/ 5</span>
          </p>
          <p className='text-[11px] font-medium text-slate-500 mt-1'>
            {t('difficulty')}
          </p>
        </div>
      </div>

      {/* Top tags */}
      {professor.tags.length > 0 && (
        <div className='flex flex-wrap gap-1.5 mt-auto'>
          {professor.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className='px-2.5 py-1 rounded-full bg-slate-100 text-[11px] font-semibold text-slate-700'
            >
              {t(`tags.${tag}`)}
            </span>
          ))}
        </div>
      )}
    </Link>
  );
}
