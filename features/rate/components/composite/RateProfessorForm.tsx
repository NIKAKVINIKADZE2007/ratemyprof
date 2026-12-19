'use client';

import { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/features/i18/navigation';
import type { University } from '@/features/universities/types';
import type { Professor, ProfessorTagKey } from '@/features/professors/types';
import {
  ECTS_GRADES,
  MAX_REVIEW_LENGTH,
  MAX_TAGS,
  MIN_REVIEW_LENGTH,
  TAG_OPTIONS,
  submitProfessorRating,
} from '../../api';
import type {
  AttendanceChoice,
  GradeChoice,
  OptionalYesNo,
  RateFormErrors,
  RateProfessorResult,
  ReviewTeachingLanguage,
  YesNoChoice,
} from '../../types';
import { RatingScaleSelector } from '../primitive/RatingScaleSelector';
import { TagToggleChip } from '../primitive/TagToggleChip';
import { RateSuccessState } from './RateSuccessState';

interface RateProfessorFormProps {
  universities: University[];
  professors: Professor[];
  initialUniversityId?: string;
  initialProfessorId?: string;
}

export function RateProfessorForm({
  universities,
  professors,
  initialUniversityId = '',
  initialProfessorId = '',
}: RateProfessorFormProps) {
  const t = useTranslations('rate');
  const tTags = useTranslations('professors.tags');
  const locale = useLocale();

  const initialProf = professors.find((p) => p.id === initialProfessorId);
  const defaultLanguage: ReviewTeachingLanguage =
    initialProf?.language === 'EN'
      ? 'EN'
      : initialProf?.language === 'GE'
        ? 'GE'
        : locale === 'ka'
          ? 'GE'
          : 'EN';

  const [universityId, setUniversityId] = useState(initialUniversityId);
  const [professorId, setProfessorId] = useState(initialProfessorId);
  const [courseCode, setCourseCode] = useState('');
  const [language, setLanguage] =
    useState<ReviewTeachingLanguage>(defaultLanguage);
  const [quality, setQuality] = useState<number | null>(null);
  const [difficulty, setDifficulty] = useState<number | null>(null);
  const [wouldTakeAgain, setWouldTakeAgain] = useState<YesNoChoice | null>(
    null,
  );

  const [forCredit, setForCredit] = useState<OptionalYesNo>('');
  const [attendance, setAttendance] = useState<AttendanceChoice>('');
  const [textbookRequired, setTextbookRequired] = useState<OptionalYesNo>('');
  const [grade, setGrade] = useState<GradeChoice>('');

  const [selectedTags, setSelectedTags] = useState<ProfessorTagKey[]>([]);
  const [tagCapWarning, setTagCapWarning] = useState(false);
  const [comment, setComment] = useState('');

  const [errors, setErrors] = useState<RateFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedResult, setSubmittedResult] =
    useState<RateProfessorResult | null>(null);

  const availableProfessors = useMemo(() => {
    if (!universityId) return [];
    return professors
      .filter((p) => p.universityId === universityId)
      .sort((a, b) => {
        const aName = locale === 'ka' ? a.nameKa : a.name;
        const bName = locale === 'ka' ? b.nameKa : b.name;
        return aName.localeCompare(bName, locale);
      });
  }, [professors, universityId, locale]);

  const selectedProfessor = useMemo(
    () => professors.find((p) => p.id === professorId) ?? null,
    [professors, professorId],
  );

  const addMissingProfessorHref = universityId
    ? `/professors/new?uni=${universityId}`
    : '/professors/new';

  const qualityScaleLabels: Record<number, string> = {
    1: t('qualityScale.1'),
    2: t('qualityScale.2'),
    3: t('qualityScale.3'),
    4: t('qualityScale.4'),
    5: t('qualityScale.5'),
  };

  const difficultyScaleLabels: Record<number, string> = {
    1: t('difficultyScale.1'),
    2: t('difficultyScale.2'),
    3: t('difficultyScale.3'),
    4: t('difficultyScale.4'),
    5: t('difficultyScale.5'),
  };

  function clearError(field: keyof RateFormErrors) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  function handleUniversityChange(nextUniId: string) {
    setUniversityId(nextUniId);
    setProfessorId('');
    clearError('universityId');
    clearError('professorId');
  }

  function handleProfessorChange(nextProfId: string) {
    setProfessorId(nextProfId);
    clearError('professorId');

    const prof = professors.find((p) => p.id === nextProfId);
    if (prof?.language === 'GE' || prof?.language === 'EN') {
      setLanguage(prof.language);
    }
  }

  function handleToggleTag(tag: ProfessorTagKey) {
    setSelectedTags((prev) => {
      if (prev.includes(tag)) {
        setTagCapWarning(false);
        return prev.filter((item) => item !== tag);
      }

      if (prev.length >= MAX_TAGS) {
        setTagCapWarning(true);
        return prev;
      }

      setTagCapWarning(false);
      return [...prev, tag];
    });
  }

  function validate(): RateFormErrors {
    const next: RateFormErrors = {};

    if (!universityId) next.universityId = t('errors.universityRequired');
    if (!professorId) next.professorId = t('errors.professorRequired');
    if (!courseCode.trim()) next.courseCode = t('errors.courseRequired');
    if (quality === null) next.quality = t('errors.qualityRequired');
    if (difficulty === null) next.difficulty = t('errors.difficultyRequired');
    if (wouldTakeAgain === null) {
      next.wouldTakeAgain = t('errors.wouldTakeAgainRequired');
    }
    if (comment.trim().length < MIN_REVIEW_LENGTH) {
      next.comment = t('errors.reviewTooShort', { min: MIN_REVIEW_LENGTH });
    }

    return next;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitProfessorRating({
        universityId,
        professorId,
        courseCode: courseCode.trim().toUpperCase(),
        language,
        quality: quality as number,
        difficulty: difficulty as number,
        wouldTakeAgain: wouldTakeAgain === 'yes',
        forCredit: forCredit === '' ? undefined : forCredit === 'yes',
        attendance: attendance === '' ? undefined : attendance,
        textbookRequired:
          textbookRequired === '' ? undefined : textbookRequired === 'yes',
        grade: grade === '' ? undefined : grade,
        tags: selectedTags,
        comment: comment.trim(),
      });

      setSubmittedResult(result);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleRateAnother() {
    setUniversityId('');
    setProfessorId('');
    setCourseCode('');
    setQuality(null);
    setDifficulty(null);
    setWouldTakeAgain(null);
    setForCredit('');
    setAttendance('');
    setTextbookRequired('');
    setGrade('');
    setSelectedTags([]);
    setTagCapWarning(false);
    setComment('');
    setErrors({});
    setSubmittedResult(null);
  }

  if (submittedResult && selectedProfessor) {
    return (
      <RateSuccessState
        professor={selectedProfessor}
        result={submittedResult}
        onRateAnother={handleRateAnother}
      />
    );
  }

  const remainingChars = MAX_REVIEW_LENGTH - comment.length;
  const counterColor =
    remainingChars <= 0
      ? 'text-brand-crimson'
      : remainingChars <= 50
        ? 'text-amber-600'
        : 'text-slate-400';

  return (
    <form onSubmit={handleSubmit} noValidate className='space-y-6'>
      {/* Section 1: University, Professor, Course & Language */}
      <section className='bg-white rounded-3xl border border-surface-border shadow-card p-6 sm:p-8 space-y-5'>
        <h2 className='text-lg font-extrabold text-slate-900'>
          {t('sectionBasics')}
        </h2>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
          {/* University */}
          <div>
            <label
              htmlFor='rate-university'
              className='block text-sm font-bold text-slate-900 mb-1.5'
            >
              {t('universityLabel')}
              <span className='text-brand-crimson ml-0.5'>*</span>
            </label>
            <select
              id='rate-university'
              value={universityId}
              onChange={(e) => handleUniversityChange(e.target.value)}
              className='w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-indigo/20 focus:border-brand-indigo'
            >
              <option value=''>{t('selectUniversity')}</option>
              {universities.map((uni) => (
                <option key={uni.id} value={uni.id}>
                  {uni.code} — {locale === 'ka' ? uni.nameKa : uni.name}
                </option>
              ))}
            </select>
            {errors.universityId && (
              <p
                role='alert'
                className='text-xs font-semibold text-brand-crimson mt-1.5'
              >
                {errors.universityId}
              </p>
            )}
          </div>

          {/* Dependent Professor */}
          <div>
            <div className='flex items-center justify-between gap-2 mb-1.5'>
              <label
                htmlFor='rate-professor'
                className='text-sm font-bold text-slate-900'
              >
                {t('professorLabel')}
                <span className='text-brand-crimson ml-0.5'>*</span>
              </label>
              <Link
                href={addMissingProfessorHref}
                className='text-xs font-bold text-brand-indigo hover:text-blue-900 transition-colors'
              >
                {t('missingProfessorLink')}
              </Link>
            </div>
            <select
              id='rate-professor'
              value={professorId}
              disabled={!universityId || availableProfessors.length === 0}
              onChange={(e) => handleProfessorChange(e.target.value)}
              className='w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-indigo/20 focus:border-brand-indigo disabled:opacity-60 disabled:cursor-not-allowed'
            >
              <option value=''>
                {!universityId ? t('selectUniFirst') : t('selectProfessor')}
              </option>
              {availableProfessors.map((prof) => (
                <option key={prof.id} value={prof.id}>
                  {locale === 'ka' ? prof.nameKa : prof.name} —{' '}
                  {locale === 'ka' ? prof.departmentKa : prof.department}
                </option>
              ))}
            </select>
            {universityId && availableProfessors.length === 0 && (
              <p className='text-xs text-slate-500 mt-1.5'>
                {t('noProfessorsForUni')}
              </p>
            )}
            {errors.professorId && (
              <p
                role='alert'
                className='text-xs font-semibold text-brand-crimson mt-1.5'
              >
                {errors.professorId}
              </p>
            )}
          </div>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
          {/* Course Code */}
          <div>
            <label
              htmlFor='rate-course'
              className='block text-sm font-bold text-slate-900 mb-1.5'
            >
              {t('courseCodeLabel')}
              <span className='text-brand-crimson ml-0.5'>*</span>
            </label>
            <input
              id='rate-course'
              type='text'
              value={courseCode}
              onChange={(e) => {
                setCourseCode(e.target.value);
                clearError('courseCode');
              }}
              placeholder={t('courseCodePlaceholder')}
              className='w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-indigo/20 focus:border-brand-indigo'
            />
            {selectedProfessor && selectedProfessor.courses.length > 0 && (
              <div className='mt-2 flex flex-wrap items-center gap-1.5'>
                <span className='text-[11px] font-medium text-slate-400'>
                  {t('courseSuggestions')}
                </span>
                {selectedProfessor.courses.map((course) => (
                  <button
                    key={course}
                    type='button'
                    onClick={() => {
                      setCourseCode(course);
                      clearError('courseCode');
                    }}
                    className='px-2 py-0.5 rounded-md bg-slate-100 hover:bg-slate-200 text-[11px] font-bold text-slate-700 transition-colors'
                  >
                    {course}
                  </button>
                ))}
              </div>
            )}
            {errors.courseCode && (
              <p
                role='alert'
                className='text-xs font-semibold text-brand-crimson mt-1.5'
              >
                {errors.courseCode}
              </p>
            )}
          </div>

          {/* Teaching Language */}
          <div>
            <span className='block text-sm font-bold text-slate-900 mb-1.5'>
              {t('teachingLanguageLabel')}
            </span>
            <div className='grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-100 border border-slate-200/70'>
              {(['GE', 'EN'] as const).map((option) => {
                const active = language === option;
                return (
                  <button
                    key={option}
                    type='button'
                    aria-pressed={active}
                    onClick={() => setLanguage(option)}
                    className={`py-2 rounded-lg text-xs font-bold transition-all ${
                      active
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {option === 'GE' ? t('langGe') : t('langEn')}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Quality, Difficulty & Would Take Again */}
      <section className='bg-white rounded-3xl border border-surface-border shadow-card p-6 sm:p-8 space-y-6'>
        <h2 className='text-lg font-extrabold text-slate-900'>
          {t('sectionScores')}
        </h2>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-7'>
          <RatingScaleSelector
            id='rate-quality'
            label={t('qualityLabel')}
            required
            value={quality}
            onChange={(score) => {
              setQuality(score);
              clearError('quality');
            }}
            tone='quality'
            scaleLabels={qualityScaleLabels}
            error={errors.quality}
          />

          <RatingScaleSelector
            id='rate-difficulty'
            label={t('difficultyLabel')}
            required
            value={difficulty}
            onChange={(score) => {
              setDifficulty(score);
              clearError('difficulty');
            }}
            tone='difficulty'
            scaleLabels={difficultyScaleLabels}
            error={errors.difficulty}
          />
        </div>

        {/* Would Take Again */}
        <div className='pt-2 border-t border-slate-100'>
          <span className='block text-sm font-bold text-slate-900 mb-2.5'>
            {t('wouldTakeAgainLabel')}
            <span className='text-brand-crimson ml-0.5'>*</span>
          </span>
          <div className='inline-flex gap-2'>
            {(['yes', 'no'] as const).map((choice) => {
              const selected = wouldTakeAgain === choice;
              const activeClass =
                choice === 'yes'
                  ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm'
                  : 'bg-brand-crimson border-brand-crimson text-white shadow-sm';

              return (
                <button
                  key={choice}
                  type='button'
                  aria-pressed={selected}
                  onClick={() => {
                    setWouldTakeAgain(choice);
                    clearError('wouldTakeAgain');
                  }}
                  className={`px-6 py-2.5 rounded-xl border text-sm font-bold transition-all ${
                    selected
                      ? activeClass
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {choice === 'yes' ? t('yes') : t('no')}
                </button>
              );
            })}
          </div>
          {errors.wouldTakeAgain && (
            <p
              role='alert'
              className='text-xs font-semibold text-brand-crimson mt-1.5'
            >
              {errors.wouldTakeAgain}
            </p>
          )}
        </div>
      </section>

      {/* Section 3: Optional Course Metadata */}
      <section className='bg-white rounded-3xl border border-surface-border shadow-card p-6 sm:p-8 space-y-5'>
        <div className='flex items-center gap-2.5'>
          <h2 className='text-lg font-extrabold text-slate-900'>
            {t('sectionDetails')}
          </h2>
          <span className='px-2.5 py-0.5 rounded-full bg-slate-100 text-[11px] font-bold text-slate-500'>
            {t('optionalBadge')}
          </span>
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
          <div>
            <label
              htmlFor='rate-credit'
              className='block text-xs font-bold text-slate-700 mb-1.5'
            >
              {t('forCreditLabel')}
            </label>
            <select
              id='rate-credit'
              value={forCredit}
              onChange={(e) => setForCredit(e.target.value as OptionalYesNo)}
              className='w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-indigo/20'
            >
              <option value=''>{t('selectOptional')}</option>
              <option value='yes'>{t('yes')}</option>
              <option value='no'>{t('no')}</option>
            </select>
          </div>

          <div>
            <label
              htmlFor='rate-attendance'
              className='block text-xs font-bold text-slate-700 mb-1.5'
            >
              {t('attendanceLabel')}
            </label>
            <select
              id='rate-attendance'
              value={attendance}
              onChange={(e) =>
                setAttendance(e.target.value as AttendanceChoice)
              }
              className='w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-indigo/20'
            >
              <option value=''>{t('selectOptional')}</option>
              <option value='mandatory'>{t('attendanceMandatory')}</option>
              <option value='notMandatory'>
                {t('attendanceNotMandatory')}
              </option>
            </select>
          </div>

          <div>
            <label
              htmlFor='rate-textbook'
              className='block text-xs font-bold text-slate-700 mb-1.5'
            >
              {t('textbookLabel')}
            </label>
            <select
              id='rate-textbook'
              value={textbookRequired}
              onChange={(e) =>
                setTextbookRequired(e.target.value as OptionalYesNo)
              }
              className='w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-indigo/20'
            >
              <option value=''>{t('selectOptional')}</option>
              <option value='yes'>{t('yes')}</option>
              <option value='no'>{t('no')}</option>
            </select>
          </div>

          <div>
            <label
              htmlFor='rate-grade'
              className='block text-xs font-bold text-slate-700 mb-1.5'
            >
              {t('gradeLabel')}
            </label>
            <select
              id='rate-grade'
              value={grade}
              onChange={(e) => setGrade(e.target.value as GradeChoice)}
              className='w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-indigo/20'
            >
              <option value=''>{t('selectOptional')}</option>
              {ECTS_GRADES.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
              <option value='pass'>{t('gradePass')}</option>
              <option value='withdraw'>{t('gradeWithdraw')}</option>
              <option value='notDisclosed'>{t('gradeNotDisclosed')}</option>
            </select>
          </div>
        </div>
      </section>

      {/* Section 4: Tags (max 3) */}
      <section className='bg-white rounded-3xl border border-surface-border shadow-card p-6 sm:p-8 space-y-4'>
        <div className='flex items-center justify-between gap-2'>
          <h2 className='text-lg font-extrabold text-slate-900'>
            {t('sectionTags')}
          </h2>
          <span className='text-xs font-bold text-slate-500'>
            {t('tagsCounter', { count: selectedTags.length, max: MAX_TAGS })}
          </span>
        </div>

        <div className='flex flex-wrap gap-2'>
          {TAG_OPTIONS.map((tag) => (
            <TagToggleChip
              key={tag}
              label={tTags(tag)}
              selected={selectedTags.includes(tag)}
              onClick={() => handleToggleTag(tag)}
            />
          ))}
        </div>

        {tagCapWarning && (
          <p
            role='status'
            className='text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200/80 rounded-xl px-3.5 py-2'
          >
            {t('maxTagsWarning', { max: MAX_TAGS })}
          </p>
        )}
      </section>

      {/* Section 5: Written Review & Submit */}
      <section className='bg-white rounded-3xl border border-surface-border shadow-card p-6 sm:p-8 space-y-4'>
        <div className='flex items-center justify-between gap-2'>
          <label
            htmlFor='rate-comment'
            className='text-lg font-extrabold text-slate-900'
          >
            {t('sectionReview')}
            <span className='text-brand-crimson ml-0.5'>*</span>
          </label>
          <span className={`text-xs font-bold ${counterColor}`}>
            {t('charCount', {
              count: comment.length,
              max: MAX_REVIEW_LENGTH,
            })}
          </span>
        </div>

        <textarea
          id='rate-comment'
          rows={5}
          maxLength={MAX_REVIEW_LENGTH}
          value={comment}
          onChange={(e) => {
            setComment(e.target.value);
            clearError('comment');
          }}
          placeholder={t('reviewPlaceholder')}
          className='w-full px-4 py-3 rounded-2xl border border-slate-200 bg-slate-50 text-sm text-slate-800 resize-none focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-indigo/20 focus:border-brand-indigo'
        />

        <p className='text-xs text-slate-500'>{t('reviewHint')}</p>

        {errors.comment && (
          <p role='alert' className='text-xs font-semibold text-brand-crimson'>
            {errors.comment}
          </p>
        )}

        <div className='pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4'>
          <p className='text-xs text-slate-500 max-w-md'>{t('disclaimer')}</p>

          <button
            type='submit'
            disabled={isSubmitting}
            className='px-7 py-3 rounded-xl bg-brand-indigo hover:bg-blue-900 text-white text-sm font-bold shadow-sm transition-colors disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap'
          >
            {isSubmitting ? t('submitting') : t('submit')}
          </button>
        </div>
      </section>
    </form>
  );
}
