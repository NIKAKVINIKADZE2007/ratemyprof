'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import type {
  LocaleCode,
  NewProfessorReviewInput,
  ProfessorDetail,
  ProfessorDetailTagKey,
} from '../../types';
import { ALL_TAGS, toneBoxClass } from '../../data';

interface RateProfessorModalProps {
  professor: ProfessorDetail;
  courses: string[];
  onClose: () => void;
  onSubmit: (payload: NewProfessorReviewInput) => void;
}

const GRADES = ['A', 'B', 'C', 'D', 'E', 'FX', 'F'] as const;

export function RateProfessorModal({
  professor,
  courses,
  onClose,
  onSubmit,
}: RateProfessorModalProps) {
  const t = useTranslations('professorDetail');
  const locale = (useLocale() === 'ka' ? 'ka' : 'en') as LocaleCode;

  const [courseCode, setCourseCode] = useState(courses[0] ?? '');
  const [quality, setQuality] = useState(5);
  const [difficulty, setDifficulty] = useState(3);
  const [wouldTakeAgain, setWouldTakeAgain] = useState(true);
  const [attendanceMandatory, setAttendanceMandatory] = useState(false);
  const [grade, setGrade] = useState('');
  const [comment, setComment] = useState('');
  const [tags, setTags] = useState<ProfessorDetailTagKey[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  function toggleTag(tag: ProfessorDetailTagKey) {
    setTags((prev) => {
      if (prev.includes(tag)) return prev.filter((item) => item !== tag);
      if (prev.length >= 3) return prev;
      return [...prev, tag];
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalizedCourse = courseCode.trim().toUpperCase();
    const normalizedComment = comment.trim();

    if (normalizedCourse.length < 2) {
      setError(t('modal.errCourse'));
      return;
    }
    if (normalizedComment.length < 15) {
      setError(t('modal.errComment'));
      return;
    }

    setError(null);
    onSubmit({
      courseCode: normalizedCourse,
      quality,
      difficulty,
      wouldTakeAgain,
      attendanceMandatory,
      grade: grade || undefined,
      comment: normalizedComment,
      tags,
    });
  }

  return (
    <div
      role='dialog'
      aria-modal='true'
      aria-labelledby='rate-modal-title'
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs'
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className='bg-white w-full max-w-xl max-h-[92vh] rounded-2xl border border-surface-border shadow-2xl flex flex-col overflow-hidden'
      >
        <div className='flex items-start justify-between gap-4 px-6 py-4 border-b border-surface-border shrink-0'>
          <div>
            <h3
              id='rate-modal-title'
              className='text-lg font-extrabold text-slate-900'
            >
              {t('modal.title', { name: professor.name[locale] })}
            </h3>
            <p className='text-xs text-slate-500 mt-0.5'>
              {t('modal.subtitle')}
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

        <form
          onSubmit={handleSubmit}
          noValidate
          className='overflow-y-auto p-6 space-y-5'
        >
          {/* Course Code */}
          <div>
            <label
              htmlFor='rate-course'
              className='block text-xs font-bold text-slate-700 mb-1.5'
            >
              {t('modal.courseCode')}
            </label>
            <input
              id='rate-course'
              list='course-suggestions'
              type='text'
              value={courseCode}
              onChange={(event) => setCourseCode(event.target.value)}
              placeholder='CS-204'
              className='w-full h-10 px-3.5 rounded-xl border border-surface-border text-sm font-semibold text-slate-900 focus:outline-none focus:border-brand-indigo focus:ring-2 focus:ring-brand-indigo/15'
            />
            <datalist id='course-suggestions'>
              {courses.map((course) => (
                <option key={course} value={course} />
              ))}
            </datalist>
          </div>

          {/* Quality & Difficulty Pickers */}
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
            <div>
              <span className='block text-xs font-bold text-slate-700 mb-1.5'>
                {t('modal.quality')}
              </span>
              <div className='grid grid-cols-5 gap-1.5'>
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type='button'
                    onClick={() => setQuality(n)}
                    className={`h-10 rounded-xl text-sm font-extrabold border transition cursor-pointer ${
                      quality === n
                        ? `${toneBoxClass(n)} border-transparent ring-2 ring-slate-900/15`
                        : 'bg-slate-50 border-surface-border text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className='block text-xs font-bold text-slate-700 mb-1.5'>
                {t('modal.difficulty')}
              </span>
              <div className='grid grid-cols-5 gap-1.5'>
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type='button'
                    onClick={() => setDifficulty(n)}
                    className={`h-10 rounded-xl text-sm font-extrabold border transition cursor-pointer ${
                      difficulty === n
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-slate-50 border-surface-border text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Toggles & Grade */}
          <div className='grid grid-cols-1 sm:grid-cols-3 gap-3'>
            <div>
              <span className='block text-xs font-bold text-slate-700 mb-1.5'>
                {t('modal.wouldTakeAgain')}
              </span>
              <div className='grid grid-cols-2 gap-1.5'>
                {[true, false].map((value) => (
                  <button
                    key={String(value)}
                    type='button'
                    onClick={() => setWouldTakeAgain(value)}
                    className={`h-9 rounded-xl text-xs font-bold border transition cursor-pointer ${
                      wouldTakeAgain === value
                        ? 'bg-brand-indigo text-white border-brand-indigo'
                        : 'bg-white border-surface-border text-slate-600'
                    }`}
                  >
                    {value ? t('review.yes') : t('review.no')}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className='block text-xs font-bold text-slate-700 mb-1.5'>
                {t('modal.attendance')}
              </span>
              <div className='grid grid-cols-2 gap-1.5'>
                {[true, false].map((value) => (
                  <button
                    key={String(value)}
                    type='button'
                    onClick={() => setAttendanceMandatory(value)}
                    className={`h-9 rounded-xl text-xs font-bold border transition cursor-pointer ${
                      attendanceMandatory === value
                        ? 'bg-brand-indigo text-white border-brand-indigo'
                        : 'bg-white border-surface-border text-slate-600'
                    }`}
                  >
                    {value ? t('review.yes') : t('review.no')}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor='rate-grade'
                className='block text-xs font-bold text-slate-700 mb-1.5'
              >
                {t('modal.grade')}
              </label>
              <select
                id='rate-grade'
                value={grade}
                onChange={(event) => setGrade(event.target.value)}
                className='w-full h-9 px-2.5 rounded-xl border border-surface-border bg-white text-xs font-bold text-slate-900 focus:outline-none focus:border-brand-indigo'
              >
                <option value=''>{t('modal.gradeOptional')}</option>
                {GRADES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Selectable Tags */}
          <div>
            <div className='flex items-center justify-between mb-1.5'>
              <span className='text-xs font-bold text-slate-700'>
                {t('modal.tags')}
              </span>
              <span className='text-[11px] font-bold text-brand-indigo tabular-nums'>
                {tags.length} / 3
              </span>
            </div>
            <div className='flex flex-wrap gap-1.5'>
              {ALL_TAGS.map((tagId) => {
                const active = tags.includes(tagId);
                return (
                  <button
                    key={tagId}
                    type='button'
                    onClick={() => toggleTag(tagId)}
                    className={`px-3 py-1 rounded-full text-xs font-bold border transition cursor-pointer ${
                      active
                        ? 'bg-brand-indigo text-white border-brand-indigo'
                        : 'bg-slate-50 border-surface-border text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {t(`tags.${tagId}`)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Comment */}
          <div>
            <div className='flex items-center justify-between mb-1.5'>
              <label
                htmlFor='rate-comment'
                className='text-xs font-bold text-slate-700'
              >
                {t('modal.comment')}
              </label>
              <span className='text-[11px] font-semibold text-slate-400 tabular-nums'>
                {comment.length} / 1200
              </span>
            </div>
            <textarea
              id='rate-comment'
              rows={4}
              maxLength={1200}
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              placeholder={t('modal.commentPlaceholder')}
              className='w-full rounded-xl border border-surface-border p-3 text-sm text-slate-900 focus:outline-none focus:border-brand-indigo focus:ring-2 focus:ring-brand-indigo/15'
            />
          </div>

          {error && (
            <p className='rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-brand-crimson'>
              {error}
            </p>
          )}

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
              className='h-10 px-6 rounded-full bg-brand-crimson hover:bg-brand-crimson-dark text-white text-xs font-bold cursor-pointer'
            >
              {t('modal.submit')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
