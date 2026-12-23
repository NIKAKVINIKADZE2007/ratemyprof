'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import type {
  Locale,
  PriorityLevel,
  SavedProfessor,
  University,
} from '../../types';
import { getDifficultyBarColor } from '../../utils';
import { PriorityPill } from '../primitive/PriorityPill';
import { ScoreBadge } from '../primitive/ScoreBadge';

interface SavedProfessorCardProps {
  professor: SavedProfessor;
  locale: Locale;
  university: University;
  isCompared: boolean;
  onToggleCompare: (slug: string) => void;
  onCyclePriority: (slug: string) => void;
  onSaveNote: (slug: string, note: string) => void;
  onRemove: (slug: string) => void;
}

const PRIORITY_KEY: Record<PriorityLevel, string> = {
  top: 'saved.priorityTop',
  spring: 'saved.prioritySpring',
  backup: 'saved.priorityBackup',
};

export function SavedProfessorCard({
  professor,
  locale,
  university,
  isCompared,
  onToggleCompare,
  onCyclePriority,
  onSaveNote,
  onRemove,
}: SavedProfessorCardProps) {
  const t = useTranslations('dashboard');
  const [isEditingNote, setIsEditingNote] = useState(false);
  const [noteDraft, setNoteDraft] = useState(professor.note[locale]);

  const difficultyPct = Math.min(
    100,
    Math.round((professor.difficulty / 5) * 100),
  );
  const currentNote = professor.note[locale];

  const handleStartEdit = () => {
    setNoteDraft(currentNote);
    setIsEditingNote(true);
  };

  const handleSave = () => {
    onSaveNote(professor.slug, noteDraft.trim());
    setIsEditingNote(false);
  };

  return (
    <article
      className={`rounded-2xl bg-white border p-5 shadow-sm flex flex-col ${
        isCompared
          ? 'border-brand-indigo ring-1 ring-brand-indigo'
          : 'border-surface-border'
      }`}
    >
      {/* Top Row: Score, Info, Compare Checkbox */}
      <div className='flex items-start justify-between gap-3'>
        <div className='flex items-start gap-3.5 min-w-0'>
          <ScoreBadge score={professor.rating} />

          <div className='min-w-0'>
            <Link
              href={`/${locale}/professors/${professor.slug}`}
              className='text-left text-base font-extrabold text-ink hover:text-brand-indigo leading-snug truncate block max-w-full transition'
            >
              {professor.name[locale]}
            </Link>

            <div className='mt-1 flex flex-wrap items-center gap-1.5 text-xs text-slate-500'>
              <span className='inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-100 font-bold text-slate-700'>
                <span
                  className='w-2 h-2 rounded-full'
                  style={{ backgroundColor: university.accentHex }}
                />
                {university.shortName}
              </span>
              <span className='font-medium truncate'>
                {professor.department[locale]}
              </span>
              <span className='px-2 py-0.5 rounded bg-slate-100 font-bold text-slate-600'>
                {professor.courseCode}
              </span>
            </div>
          </div>
        </div>

        <label className='inline-flex items-center gap-1.5 shrink-0 cursor-pointer select-none'>
          <input
            type='checkbox'
            checked={isCompared}
            onChange={() => onToggleCompare(professor.slug)}
            className='w-4 h-4 rounded accent-brand-indigo cursor-pointer'
          />
          <span className='text-[11px] font-bold text-slate-600 hidden sm:inline'>
            {t('saved.compareSelect')}
          </span>
        </label>
      </div>

      {/* Priority Pill */}
      <div className='mt-3 flex items-center justify-between gap-2'>
        <PriorityPill
          priority={professor.priority}
          label={t(PRIORITY_KEY[professor.priority])}
          onClick={() => onCyclePriority(professor.slug)}
          title={t('saved.cycleHint')}
        />
        <span className='text-[11px] text-slate-400 font-medium'>
          {t('saved.cycleHint')}
        </span>
      </div>

      {/* 3-Column Metrics Strip */}
      <div className='mt-3.5 grid grid-cols-3 gap-2 p-3 rounded-xl bg-surface border border-surface-border text-center'>
        <div>
          <div className='text-xs font-extrabold text-ink tabular-nums'>
            {professor.difficulty.toFixed(1)}{' '}
            <span className='text-slate-400 font-semibold'>/5</span>
          </div>
          <div className='mt-1 h-1.5 w-full rounded-full bg-slate-200 overflow-hidden'>
            <div
              className={`h-full rounded-full ${getDifficultyBarColor(professor.difficulty)}`}
              style={{ width: `${difficultyPct}%` }}
            />
          </div>
          <div className='mt-1 text-[10px] font-semibold text-slate-500'>
            {t('saved.difficulty')}
          </div>
        </div>

        <div className='border-x border-surface-border'>
          <div className='text-xs font-extrabold text-emerald-700 tabular-nums'>
            {professor.wouldTakeAgain}%
          </div>
          <div className='mt-2.5 text-[10px] font-semibold text-slate-500'>
            {t('saved.takeAgain')}
          </div>
        </div>

        <div>
          <div className='text-xs font-extrabold text-ink tabular-nums'>
            {professor.reviewCount}
          </div>
          <div className='mt-2.5 text-[10px] font-semibold text-slate-500'>
            {t('saved.reviews')}
          </div>
        </div>
      </div>

      {/* Inline Editable Personal Note */}
      <div className='mt-3'>
        {isEditingNote ? (
          <div className='space-y-2 p-2.5 rounded-xl bg-brand-indigo-soft/60 border border-indigo-200'>
            <textarea
              rows={2}
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              placeholder={t('saved.notePlaceholder')}
              autoFocus
              className='w-full rounded-lg border border-indigo-200 bg-white p-2 text-xs text-ink focus:outline-none focus:border-brand-indigo'
            />
            <div className='flex items-center justify-end gap-1.5'>
              <button
                type='button'
                onClick={() => setIsEditingNote(false)}
                className='h-7 px-2.5 rounded-lg border border-surface-border bg-white text-[11px] font-bold text-slate-600 cursor-pointer'
              >
                {t('common.cancel')}
              </button>
              <button
                type='button'
                onClick={handleSave}
                className='h-7 px-3 rounded-lg bg-brand-indigo text-white text-[11px] font-bold cursor-pointer'
              >
                {t('saved.saveNote')}
              </button>
            </div>
          </div>
        ) : (
          <button
            type='button'
            onClick={handleStartEdit}
            className='w-full text-left px-3 py-2 rounded-xl border border-dashed border-slate-300 hover:border-brand-indigo/60 bg-slate-50/70 hover:bg-brand-indigo-soft/30 transition flex items-start justify-between gap-2 cursor-pointer group'
          >
            <div className='min-w-0'>
              <span className='text-[10px] font-bold uppercase tracking-wider text-slate-400 block'>
                {t('saved.noteLabel')}
              </span>
              <span className='text-xs font-medium text-slate-700'>
                {currentNote || t('saved.notePlaceholder')}
              </span>
            </div>
            <svg
              className='w-3.5 h-3.5 text-slate-400 group-hover:text-brand-indigo shrink-0 mt-1'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
              aria-hidden='true'
            >
              <path d='M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7' />
              <path d='M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z' />
            </svg>
          </button>
        )}
      </div>

      {/* Actions */}
      <div className='mt-auto pt-3.5 border-t border-surface-border flex items-center justify-end gap-2'>
        <Link
          href={`/${locale}/professors/${professor.slug}`}
          className='inline-flex items-center h-8 px-3.5 rounded-lg border border-surface-border bg-white hover:bg-slate-50 text-xs font-bold text-ink transition'
        >
          {t('saved.rateBtn')}
        </Link>

        <button
          type='button'
          onClick={() => onRemove(professor.slug)}
          className='inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-brand-indigo-soft border border-indigo-200 hover:bg-rose-50 hover:border-rose-200 hover:text-crimson text-xs font-bold text-brand-indigo transition cursor-pointer'
        >
          <svg
            className='w-3.5 h-3.5 fill-current'
            viewBox='0 0 24 24'
            stroke='currentColor'
            strokeWidth='2'
            aria-hidden='true'
          >
            <path d='M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z' />
          </svg>
          {t('saved.removeBtn')}
        </button>
      </div>
    </article>
  );
}
