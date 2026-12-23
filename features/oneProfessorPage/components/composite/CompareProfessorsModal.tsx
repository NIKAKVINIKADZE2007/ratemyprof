'use client';

import { useEffect } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import type { LocaleCode, ProfessorDetail } from '../../types';
import { computeProfessorStats, toneBoxClass } from '../../data';

interface CompareProfessorsModalProps {
  professors: ProfessorDetail[];
  onClose: () => void;
}

export function CompareProfessorsModal({
  professors,
  onClose,
}: CompareProfessorsModalProps) {
  const t = useTranslations('professorDetail');
  const locale = (useLocale() === 'ka' ? 'ka' : 'en') as LocaleCode;

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const statsList = professors.map((professor) => ({
    professor,
    stats: computeProfessorStats(professor.reviews),
  }));
  const maxQ = Math.max(
    ...statsList.map(({ stats }) => (stats.total ? stats.avgQ : 0)),
    0,
  );
  const rated = statsList.filter(({ stats }) => stats.total > 0);
  const minD = rated.length
    ? Math.min(...rated.map(({ stats }) => stats.avgD))
    : Number.POSITIVE_INFINITY;

  return (
    <div
      role='dialog'
      aria-modal='true'
      aria-labelledby='compare-modal-title'
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs'
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className='bg-white w-full max-w-3xl max-h-[90vh] rounded-2xl border border-surface-border shadow-2xl flex flex-col overflow-hidden'
      >
        <div className='flex items-center justify-between px-6 py-4 border-b border-surface-border shrink-0'>
          <div>
            <h3
              id='compare-modal-title'
              className='text-lg font-extrabold text-slate-900'
            >
              {t('compare.title')}
            </h3>
            <p className='text-xs text-slate-500 mt-0.5'>
              {t('compare.subtitle')}
            </p>
          </div>
          <button
            type='button'
            onClick={onClose}
            className='w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer'
            aria-label={t('common.close')}
          >
            <svg
              className='w-5 h-5'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth={2}
              aria-hidden='true'
            >
              <line x1='18' y1='6' x2='6' y2='18' />
              <line x1='6' y1='6' x2='18' y2='18' />
            </svg>
          </button>
        </div>

        <div className='overflow-x-auto overflow-y-auto p-6'>
          <table className='w-full text-left border-collapse'>
            <thead>
              <tr>
                <th className='pb-4 text-xs font-bold uppercase tracking-wider text-slate-400'>
                  {t('compare.metric')}
                </th>
                {statsList.map(({ professor }) => (
                  <th
                    key={professor.slug}
                    className='pb-4 px-3 text-center min-w-[160px]'
                  >
                    <div className='text-sm font-extrabold text-slate-900'>
                      {professor.name[locale]}
                    </div>
                    <div className='text-[11px] font-semibold text-slate-500 mt-0.5'>
                      {professor.universityShort}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className='border-t border-surface-border'>
                <td className='py-3 pr-3 text-xs font-bold text-slate-600 whitespace-nowrap'>
                  {t('compare.quality')}
                </td>
                {statsList.map(({ professor, stats }) => (
                  <td
                    key={professor.slug}
                    className='py-3 px-3 text-center'
                  >
                    <span
                      className={`inline-flex w-12 h-10 items-center justify-center rounded-xl text-sm font-extrabold tabular-nums ${
                        stats.total && stats.avgQ === maxQ
                          ? toneBoxClass(stats.avgQ)
                          : 'bg-slate-100 text-slate-900'
                      }`}
                    >
                      {stats.total ? stats.avgQ.toFixed(1) : '—'}
                    </span>
                  </td>
                ))}
              </tr>

              <tr className='border-t border-surface-border'>
                <td className='py-3 pr-3 text-xs font-bold text-slate-600 whitespace-nowrap'>
                  {t('compare.takeAgain')}
                </td>
                {statsList.map(({ professor, stats }) => (
                  <td
                    key={professor.slug}
                    className='py-3 px-3 text-center text-sm font-extrabold text-slate-900 tabular-nums'
                  >
                    {stats.total ? `${stats.takeAgainPct}%` : '—'}
                  </td>
                ))}
              </tr>

              <tr className='border-t border-surface-border'>
                <td className='py-3 pr-3 text-xs font-bold text-slate-600 whitespace-nowrap'>
                  {t('compare.difficulty')}
                </td>
                {statsList.map(({ professor, stats }) => (
                  <td
                    key={professor.slug}
                    className='py-3 px-3 text-center'
                  >
                    <span
                      className={`inline-flex px-2.5 py-1 rounded-lg text-xs font-extrabold tabular-nums ${
                        stats.total && stats.avgD === minD
                          ? toneBoxClass(stats.avgD)
                          : 'text-slate-900'
                      }`}
                    >
                      {stats.total ? `${stats.avgD.toFixed(1)} / 5` : '—'}
                    </span>
                  </td>
                ))}
              </tr>

              <tr className='border-t border-surface-border'>
                <td className='py-3 pr-3 text-xs font-bold text-slate-600 whitespace-nowrap'>
                  {t('compare.totalReviews')}
                </td>
                {statsList.map(({ professor, stats }) => (
                  <td
                    key={professor.slug}
                    className='py-3 px-3 text-center text-xs font-bold text-slate-700 tabular-nums'
                  >
                    {stats.total}
                  </td>
                ))}
              </tr>

              <tr className='border-t border-surface-border'>
                <td className='py-3 pr-3 text-xs font-bold text-slate-600 whitespace-nowrap'>
                  {t('compare.university')}
                </td>
                {statsList.map(({ professor }) => (
                  <td
                    key={professor.slug}
                    className='py-3 px-3 text-center text-xs font-semibold text-brand-indigo'
                  >
                    {professor.universityShort}
                  </td>
                ))}
              </tr>

              <tr className='border-t border-surface-border'>
                <td className='py-3 pr-3 text-xs font-bold text-slate-600 whitespace-nowrap'>
                  {t('compare.topTags')}
                </td>
                {statsList.map(({ professor, stats }) => (
                  <td
                    key={professor.slug}
                    className='py-3 px-3 text-center text-[11px] text-slate-600'
                  >
                    {stats.topTags.length
                      ? stats.topTags
                          .slice(0, 2)
                          .map(([tagId]) => t(`tags.${tagId}`))
                          .join(', ')
                      : '—'}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
