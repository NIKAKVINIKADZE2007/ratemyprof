'use client';

import { useState, type FormEvent } from 'react';
import { useTranslations } from 'next-intl';
import type {
  EditProfessorDraft,
  Locale,
  ProfessorReview,
  TagOption,
  University,
} from '../../types';
import { getScoreBoxClass } from '../../utils';
import { ModalShell } from '../primitive/ModalShell';

interface EditProfessorReviewModalProps {
  review: ProfessorReview;
  locale: Locale;
  university: University;
  availableTags: TagOption[];
  onClose: () => void;
  onSave: (draft: EditProfessorDraft) => void;
}

const RATING_STEPS = [1, 2, 3, 4, 5];
const MAX_TAGS = 3;
const MAX_COMMENT_LENGTH = 500;
const MIN_COMMENT_LENGTH = 15;

export function EditProfessorReviewModal({
  review,
  locale,
  university,
  availableTags,
  onClose,
  onSave,
}: EditProfessorReviewModalProps) {
  const t = useTranslations('dashboard');

  const [courseCode, setCourseCode] = useState(review.courseCode);
  const [quality, setQuality] = useState(Math.round(review.quality));
  const [difficulty, setDifficulty] = useState(Math.round(review.difficulty));
  const [wouldTakeAgain, setWouldTakeAgain] = useState(review.wouldTakeAgain);
  const [tags, setTags] = useState<string[]>([...review.tags]);
  const [comment, setComment] = useState(review.comment[locale]);
  const [error, setError] = useState('');

  const handleToggleTag = (tagId: string) => {
    setTags((prev) => {
      if (prev.includes(tagId)) return prev.filter((id) => id !== tagId);
      if (prev.length >= MAX_TAGS) return prev;
      return [...prev, tagId];
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = comment.trim();
    if (trimmed.length < MIN_COMMENT_LENGTH) {
      setError(t('editProfModal.commentErr'));
      return;
    }

    onSave({
      id: review.id,
      courseCode: courseCode.trim().toUpperCase(),
      quality,
      difficulty,
      wouldTakeAgain,
      tags,
      comment: trimmed,
    });
  };

  return (
    <ModalShell isOpen onClose={onClose} maxWidthClass='max-w-xl'>
      <div className='flex items-center justify-between px-6 py-4 border-b border-surface-border shrink-0'>
        <div>
          <h3 className='text-base sm:text-lg font-extrabold text-ink'>
            {t('editProfModal.title')}
          </h3>
          <p className='text-xs text-slate-500 mt-0.5'>
            {review.targetName[locale]} · {university.shortName}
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

      <form onSubmit={handleSubmit} className='overflow-y-auto p-6 space-y-5'>
        <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
          <div>
            <label
              htmlFor='edit-prof-course'
              className='block text-xs font-bold text-slate-700 mb-1.5'
            >
              {t('editProfModal.courseCode')}
            </label>
            <input
              id='edit-prof-course'
              type='text'
              required
              value={courseCode}
              onChange={(e) => setCourseCode(e.target.value)}
              className='w-full h-10 px-3 rounded-xl border border-surface-border text-sm font-semibold text-ink focus:outline-none focus:border-brand-indigo focus:ring-2 focus:ring-brand-indigo/15'
            />
          </div>

          <div>
            <span className='block text-xs font-bold text-slate-700 mb-1.5'>
              {t('editProfModal.wouldTakeAgain')}
            </span>
            <div className='grid grid-cols-2 gap-2'>
              {[true, false].map((val) => (
                <button
                  key={String(val)}
                  type='button'
                  onClick={() => setWouldTakeAgain(val)}
                  className={`h-10 rounded-xl text-xs font-bold border transition cursor-pointer ${
                    wouldTakeAgain === val
                      ? 'bg-brand-indigo text-white border-brand-indigo'
                      : 'bg-white text-slate-600 border-surface-border hover:bg-slate-50'
                  }`}
                >
                  {val ? t('reviews.yes') : t('reviews.no')}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
          <div>
            <span className='block text-xs font-bold text-slate-700 mb-1.5'>
              {t('editProfModal.quality')}
            </span>
            <div className='flex items-center gap-1.5'>
              {RATING_STEPS.map((step) => (
                <button
                  key={step}
                  type='button'
                  onClick={() => setQuality(step)}
                  className={`w-9 h-9 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                    quality === step
                      ? `${getScoreBoxClass(step)} ring-2 ring-ink/15`
                      : 'bg-white text-slate-600 border-surface-border hover:bg-slate-50'
                  }`}
                >
                  {step}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className='block text-xs font-bold text-slate-700 mb-1.5'>
              {t('editProfModal.difficulty')}
            </span>
            <div className='flex items-center gap-1.5'>
              {RATING_STEPS.map((step) => (
                <button
                  key={step}
                  type='button'
                  onClick={() => setDifficulty(step)}
                  className={`w-9 h-9 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                    difficulty === step
                      ? 'bg-ink text-white border-ink'
                      : 'bg-white text-slate-600 border-surface-border hover:bg-slate-50'
                  }`}
                >
                  {step}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <div className='flex items-center justify-between mb-1.5'>
            <span className='text-xs font-bold text-slate-700'>
              {t('editProfModal.tagsLabel')}
            </span>
            <span className='text-[11px] font-bold text-brand-indigo tabular-nums'>
              {tags.length} / {MAX_TAGS}
            </span>
          </div>
          <div className='flex flex-wrap gap-2'>
            {availableTags.map((tag) => {
              const isSelected = tags.includes(tag.id);
              return (
                <button
                  key={tag.id}
                  type='button'
                  onClick={() => handleToggleTag(tag.id)}
                  className={`px-3 py-1 rounded-full text-xs font-bold border transition cursor-pointer ${
                    isSelected
                      ? 'bg-brand-indigo text-white border-brand-indigo'
                      : 'bg-slate-50 text-slate-600 border-surface-border hover:bg-slate-100'
                  }`}
                >
                  {tag.label[locale]}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <div className='flex items-center justify-between mb-1.5'>
            <label
              htmlFor='edit-prof-comment'
              className='text-xs font-bold text-slate-700'
            >
              {t('editProfModal.commentLabel')}
            </label>
            <span className='text-[11px] font-semibold text-slate-400 tabular-nums'>
              {comment.length} / {MAX_COMMENT_LENGTH}
            </span>
          </div>
          <textarea
            id='edit-prof-comment'
            rows={4}
            maxLength={MAX_COMMENT_LENGTH}
            required
            value={comment}
            onChange={(e) => {
              setComment(e.target.value);
              if (error) setError('');
            }}
            className='w-full rounded-xl border border-surface-border p-3 text-sm text-ink focus:outline-none focus:border-brand-indigo focus:ring-2 focus:ring-brand-indigo/15'
          />
          {error ? (
            <p className='mt-1 text-xs font-semibold text-crimson'>{error}</p>
          ) : null}
        </div>

        <div className='flex items-center justify-end gap-2.5 pt-3 border-t border-surface-border'>
          <button
            type='button'
            onClick={onClose}
            className='h-10 px-5 rounded-full border border-surface-border text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer'
          >
            {t('common.cancel')}
          </button>
          <button
            type='submit'
            className='h-10 px-6 rounded-full bg-crimson hover:bg-crimson-dark text-white text-xs font-bold cursor-pointer'
          >
            {t('common.saveChanges')}
          </button>
        </div>
      </form>
    </ModalShell>
  );
}
