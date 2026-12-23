'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/features/i18/navigation';
import type { LocaleCode, ProfessorDetail } from '../../types';
import { computeProfessorStats, toneBoxClass } from '../../data';

interface ColleaguesSectionProps {
  colleagues: ProfessorDetail[];
  onCompare: () => void;
}

export function ColleaguesSection({
  colleagues,
  onCompare,
}: ColleaguesSectionProps) {
  const t = useTranslations('professorDetail');
  const locale = (useLocale() === 'ka' ? 'ka' : 'en') as LocaleCode;

  if (!colleagues.length) return null;

  return (
    <section className='max-w-6xl mx-auto px-4 sm:px-6 pb-20'>
      <div className='border-t border-surface-border pt-8'>
        <div className='flex items-center justify-between gap-3 mb-4'>
          <h2 className='text-lg sm:text-xl font-extrabold text-slate-900'>
            {t('colleagues.title')}
          </h2>
          <span className='text-xs font-semibold text-slate-500'>
            {t('colleagues.subtitle')}
          </span>
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>
          {colleagues.map((professor) => {
            const stats = computeProfessorStats(professor.reviews);

            return (
              <div
                key={professor.slug}
                className='rounded-2xl bg-white border border-surface-border p-4 shadow-sm hover:border-brand-indigo/40 transition flex items-center justify-between gap-3'
              >
                <Link
                  href={`/professors/${professor.slug}`}
                  className='flex items-center gap-3 min-w-0 text-left'
                >
                  <div
                    className={`w-12 h-12 rounded-xl shrink-0 flex items-center justify-center text-sm font-extrabold tabular-nums ${
                      stats.total
                        ? toneBoxClass(stats.avgQ)
                        : 'bg-slate-100 text-slate-400'
                    }`}
                  >
                    {stats.total ? stats.avgQ.toFixed(1) : '—'}
                  </div>
                  <div className='min-w-0'>
                    <div className='text-sm font-extrabold text-slate-900 truncate'>
                      {professor.name[locale]}
                    </div>
                    <div className='text-xs text-slate-500 truncate'>
                      {professor.department[locale]} ·{' '}
                      {t('colleagues.reviews', { count: stats.total })}
                    </div>
                  </div>
                </Link>

                <button
                  type='button'
                  onClick={onCompare}
                  className='shrink-0 h-8 px-2.5 rounded-lg border border-surface-border hover:bg-brand-indigo-soft hover:text-brand-indigo text-[11px] font-bold text-slate-600 transition cursor-pointer'
                >
                  {t('colleagues.compare')}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
