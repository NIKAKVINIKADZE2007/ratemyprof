'use client';

import { useTranslations } from 'next-intl';
import type {
  Locale,
  PriorityLevel,
  SavedProfessor,
  University,
} from '../../types';
import { getUniversityBySlug } from '../../utils';
import { ModalShell } from '../primitive/ModalShell';
import { PriorityPill } from '../primitive/PriorityPill';

interface CompareProfessorsModalProps {
  isOpen: boolean;
  professors: SavedProfessor[];
  locale: Locale;
  universities: University[];
  onClose: () => void;
}

const PRIORITY_KEY: Record<PriorityLevel, string> = {
  top: 'saved.priorityTop',
  spring: 'saved.prioritySpring',
  backup: 'saved.priorityBackup',
};

export function CompareProfessorsModal({
  isOpen,
  professors,
  locale,
  universities,
  onClose,
}: CompareProfessorsModalProps) {
  const t = useTranslations('dashboard');

  if (!isOpen || professors.length < 2) return null;

  const bestRating = Math.max(...professors.map((p) => p.rating));
  const lowestDifficulty = Math.min(...professors.map((p) => p.difficulty));

  return (
    <ModalShell isOpen={isOpen} onClose={onClose} maxWidthClass='max-w-3xl'>
      <div className='flex items-center justify-between px-6 py-4 border-b border-surface-border shrink-0'>
        <div>
          <h3 className='text-lg font-extrabold text-ink'>
            {t('compareModal.title')}
          </h3>
          <p className='text-xs text-slate-500 mt-0.5'>
            {t('compareModal.subtitle')}
          </p>
        </div>

        <button
          type='button'
          onClick={onClose}
          aria-label={t('common.close')}
          className='w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer'
        >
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
                {t('compareModal.metric')}
              </th>
              {professors.map((prof) => {
                const uni = getUniversityBySlug(prof.uniSlug, universities);
                return (
                  <th
                    key={prof.slug}
                    className='pb-4 px-3 text-center min-w-[160px]'
                  >
                    <div className='text-sm font-extrabold text-ink'>
                      {prof.name[locale]}
                    </div>
                    <div className='text-[11px] font-semibold text-slate-500 mt-0.5'>
                      {uni.shortName} · {prof.courseCode}
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody>
            <tr className='border-t border-surface-border'>
              <td className='py-3 pr-3 text-xs font-bold text-slate-600 whitespace-nowrap'>
                {t('compareModal.score')}
              </td>
              {professors.map((prof) => (
                <td key={prof.slug} className='py-3 px-3 text-center'>
                  <span
                    className={`inline-flex w-12 h-10 items-center justify-center rounded-xl text-sm font-extrabold tabular-nums ${
                      prof.rating === bestRating
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                        : 'bg-slate-100 text-ink'
                    }`}
                  >
                    {prof.rating.toFixed(1)}
                  </span>
                </td>
              ))}
            </tr>

            <tr className='border-t border-surface-border'>
              <td className='py-3 pr-3 text-xs font-bold text-slate-600 whitespace-nowrap'>
                {t('compareModal.difficulty')}
              </td>
              {professors.map((prof) => (
                <td key={prof.slug} className='py-3 px-3 text-center'>
                  <span
                    className={`inline-flex px-2.5 py-1 rounded-lg text-xs font-extrabold tabular-nums ${
                      prof.difficulty === lowestDifficulty
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                        : 'text-ink'
                    }`}
                  >
                    {prof.difficulty.toFixed(1)} / 5
                  </span>
                </td>
              ))}
            </tr>

            <tr className='border-t border-surface-border'>
              <td className='py-3 pr-3 text-xs font-bold text-slate-600 whitespace-nowrap'>
                {t('compareModal.takeAgain')}
              </td>
              {professors.map((prof) => (
                <td
                  key={prof.slug}
                  className='py-3 px-3 text-center text-sm font-extrabold text-ink tabular-nums'
                >
                  {prof.wouldTakeAgain}%
                </td>
              ))}
            </tr>

            <tr className='border-t border-surface-border'>
              <td className='py-3 pr-3 text-xs font-bold text-slate-600 whitespace-nowrap'>
                {t('compareModal.reviews')}
              </td>
              {professors.map((prof) => (
                <td
                  key={prof.slug}
                  className='py-3 px-3 text-center text-xs font-bold text-slate-700 tabular-nums'
                >
                  {prof.reviewCount}
                </td>
              ))}
            </tr>

            <tr className='border-t border-surface-border'>
              <td className='py-3 pr-3 text-xs font-bold text-slate-600 whitespace-nowrap'>
                {t('compareModal.department')}
              </td>
              {professors.map((prof) => (
                <td
                  key={prof.slug}
                  className='py-3 px-3 text-center text-xs text-slate-700'
                >
                  {prof.department[locale]}
                </td>
              ))}
            </tr>

            <tr className='border-t border-surface-border'>
              <td className='py-3 pr-3 text-xs font-bold text-slate-600 whitespace-nowrap'>
                {t('compareModal.priority')}
              </td>
              {professors.map((prof) => (
                <td key={prof.slug} className='py-3 px-3 text-center'>
                  <PriorityPill
                    priority={prof.priority}
                    label={t(PRIORITY_KEY[prof.priority])}
                  />
                </td>
              ))}
            </tr>

            <tr className='border-t border-surface-border'>
              <td className='py-3 pr-3 text-xs font-bold text-slate-600 whitespace-nowrap'>
                {t('compareModal.note')}
              </td>
              {professors.map((prof) => (
                <td
                  key={prof.slug}
                  className='py-3 px-3 text-center text-xs text-slate-600 italic'
                >
                  {prof.note[locale] || '—'}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </ModalShell>
  );
}
