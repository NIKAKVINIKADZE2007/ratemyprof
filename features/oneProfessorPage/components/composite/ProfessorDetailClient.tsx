'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/features/i18/navigation';
import type {
  LocaleCode,
  NewProfessorReviewInput,
  ProfessorDetail,
  ProfessorDetailTagKey,
  ProfessorReview,
  ReportReason,
  ReviewSortKey,
  VoteDirection,
} from '../../types';
import { computeProfessorStats } from '../../data';
import { ProfessorToast } from '../primitive/ProfessorToast';
import { ProfessorHero } from './ProfessorHero';
import { ReviewsToolbar } from './ReviewsToolbar';
import { ProfessorReviewCard } from './ProfessorReviewCard';
import { ColleaguesSection } from './ColleaguesSection';
import { RateProfessorModal } from './RateProfessorModal';
import { CompareProfessorsModal } from './CompareProfessorsModal';

interface ProfessorDetailClientProps {
  professor: ProfessorDetail;
  colleagues: ProfessorDetail[];
  comparisonProfessors: ProfessorDetail[];
}

export function ProfessorDetailClient({
  professor,
  colleagues,
  comparisonProfessors,
}: ProfessorDetailClientProps) {
  const t = useTranslations('professorDetail');
  const locale = (useLocale() === 'ka' ? 'ka' : 'en') as LocaleCode;

  const [reviews, setReviews] = useState<ProfessorReview[]>(
    professor.reviews,
  );
  const [courses, setCourses] = useState<string[]>(professor.courses);
  const [saved, setSaved] = useState(false);

  const [courseFilter, setCourseFilter] = useState('all');
  const [starFilter, setStarFilter] = useState<number | null>(null);
  const [tagFilter, setTagFilter] = useState<ProfessorDetailTagKey | null>(
    null,
  );
  const [sortBy, setSortBy] = useState<ReviewSortKey>('newest');

  const [votes, setVotes] = useState<
    Record<string, VoteDirection | undefined>
  >({});
  const [openReportId, setOpenReportId] = useState<string | null>(null);
  const [reportReason, setReportReason] = useState<ReportReason>('spam');
  const [reportedIds, setReportedIds] = useState<Record<string, boolean>>({});

  const [rateOpen, setRateOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  function showToast(message: string) {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  }

  const stats = useMemo(() => computeProfessorStats(reviews), [reviews]);

  const filteredReviews = useMemo(() => {
    return [...reviews]
      .filter((review) => {
        if (courseFilter !== 'all' && review.courseCode !== courseFilter) {
          return false;
        }
        if (starFilter !== null && review.quality !== starFilter) {
          return false;
        }
        if (tagFilter !== null && !review.tags.includes(tagFilter)) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'highest') return b.quality - a.quality;
        if (sortBy === 'lowest') return a.quality - b.quality;
        if (sortBy === 'helpful') return b.helpful - a.helpful;
        return b.date.localeCompare(a.date);
      });
  }, [reviews, courseFilter, starFilter, tagFilter, sortBy]);

  const compareList = useMemo(() => {
    const base = comparisonProfessors.some(
      (item) => item.slug === professor.slug,
    )
      ? comparisonProfessors
      : [...comparisonProfessors, professor];

    return base.map((item) =>
      item.slug === professor.slug
        ? { ...item, courses, reviews }
        : item,
    );
  }, [comparisonProfessors, professor, courses, reviews]);

  function toggleCourseFilter(code: string) {
    setCourseFilter((prev) => (prev === code ? 'all' : code));
  }

  function toggleStarFilter(star: number) {
    setStarFilter((prev) => (prev === star ? null : star));
  }

  function toggleTagFilter(tag: ProfessorDetailTagKey) {
    setTagFilter((prev) => (prev === tag ? null : tag));
  }

  function clearAllFilters() {
    setCourseFilter('all');
    setStarFilter(null);
    setTagFilter(null);
  }

  function toggleSave() {
    setSaved((prev) => {
      const next = !prev;
      showToast(next ? t('toasts.saved') : t('toasts.unsaved'));
      return next;
    });
  }

  function toggleVote(reviewId: string, direction: VoteDirection) {
    setVotes((prev) => ({
      ...prev,
      [reviewId]: prev[reviewId] === direction ? undefined : direction,
    }));
  }

  function toggleReportDrawer(reviewId: string) {
    setOpenReportId((prev) => (prev === reviewId ? null : reviewId));
    setReportReason('spam');
  }

  function submitReport(reviewId: string) {
    setReportedIds((prev) => ({ ...prev, [reviewId]: true }));
    setOpenReportId(null);
    showToast(t('toasts.reported'));
  }

  function handleAddReview(payload: NewProfessorReviewInput) {
    if (!courses.includes(payload.courseCode)) {
      setCourses((prev) => [...prev, payload.courseCode]);
    }

    const today = new Date();
    const isoDate = `${today.getFullYear()}-${String(
      today.getMonth() + 1,
    ).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

    const newReview: ProfessorReview = {
      id: `local-${Date.now()}`,
      courseCode: payload.courseCode,
      date: isoDate,
      quality: payload.quality,
      difficulty: payload.difficulty,
      wouldTakeAgain: payload.wouldTakeAgain,
      forCredit: true,
      attendanceMandatory: payload.attendanceMandatory,
      grade: payload.grade,
      comment: { en: payload.comment, ka: payload.comment },
      tags: payload.tags,
      helpful: 0,
      notHelpful: 0,
    };

    setReviews((prev) => [newReview, ...prev]);
    clearAllFilters();
    setSortBy('newest');
    setRateOpen(false);
    showToast(t('toasts.posted'));
  }

  const hasActiveFilters =
    courseFilter !== 'all' || starFilter !== null || tagFilter !== null;

  return (
    <div className='bg-slate-50 text-slate-900 min-h-screen overflow-x-hidden animate-fade-in'>
      {/* Demo Notice Bar */}
      <div className='bg-amber-50/90 border-b border-amber-200/80'>
        <div className='max-w-6xl mx-auto px-4 sm:px-6 py-2 flex items-center gap-2 text-xs font-medium text-amber-900'>
          <svg
            className='w-4 h-4 text-amber-600 shrink-0'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth={2}
            strokeLinecap='round'
            strokeLinejoin='round'
            aria-hidden='true'
          >
            <circle cx='12' cy='12' r='10' />
            <line x1='12' y1='8' x2='12' y2='12' />
            <line x1='12' y1='16' x2='12.01' y2='16' />
          </svg>
          <span>{t('demoBanner')}</span>
        </div>
      </div>

      <main className='flex-1'>
        {/* Breadcrumb + Hero Summary */}
        <section className='bg-white border-b border-surface-border'>
          <div className='max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-9'>
            <nav className='mb-5 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-500'>
              <Link href='/' className='hover:text-slate-900'>
                {t('breadcrumb.home')}
              </Link>
              <span className='text-slate-300'>/</span>
              <Link href='/professors' className='hover:text-slate-900'>
                {t('breadcrumb.professors')}
              </Link>
              <span className='text-slate-300'>/</span>
              <Link
                href={`/universities/${professor.universitySlug}`}
                className='hover:text-brand-indigo'
              >
                {professor.universityShort}
              </Link>
              <span className='text-slate-300'>/</span>
              <span className='text-slate-900'>
                {professor.name[locale]}
              </span>
            </nav>

            <ProfessorHero
              professor={professor}
              stats={stats}
              courses={courses}
              courseFilter={courseFilter}
              starFilter={starFilter}
              tagFilter={tagFilter}
              isSaved={saved}
              onToggleCourse={toggleCourseFilter}
              onToggleStar={toggleStarFilter}
              onClearStarFilter={() => setStarFilter(null)}
              onToggleTag={toggleTagFilter}
              onRate={() => setRateOpen(true)}
              onToggleSave={toggleSave}
              onCompare={() => setCompareOpen(true)}
            />
          </div>
        </section>

        {/* Toolbar + Reviews List */}
        <section className='max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-10 space-y-5'>
          <ReviewsToolbar
            courses={courses}
            filteredReviews={filteredReviews}
            courseFilter={courseFilter}
            starFilter={starFilter}
            tagFilter={tagFilter}
            sortBy={sortBy}
            onCourseFilterChange={setCourseFilter}
            onStarFilterClear={() => setStarFilter(null)}
            onTagFilterClear={() => setTagFilter(null)}
            onClearAllFilters={clearAllFilters}
            onSortChange={setSortBy}
          />

          <div className='space-y-4'>
            {filteredReviews.length === 0 ? (
              <div className='rounded-2xl border-2 border-dashed border-slate-300 bg-white p-10 text-center'>
                <div className='mx-auto w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400'>
                  <svg
                    className='w-6 h-6'
                    viewBox='0 0 24 24'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth={2}
                    aria-hidden='true'
                  >
                    <path d='M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z' />
                  </svg>
                </div>
                <h3 className='mt-4 text-base font-extrabold text-slate-900'>
                  {reviews.length > 0 && hasActiveFilters
                    ? t('empty.titleFiltered')
                    : t('empty.titleNoReviews')}
                </h3>
                <p className='mt-1.5 text-sm text-slate-500 max-w-md mx-auto'>
                  {reviews.length > 0 && hasActiveFilters
                    ? t('empty.bodyFiltered')
                    : t('empty.bodyNoReviews')}
                </p>
                <button
                  type='button'
                  onClick={
                    reviews.length > 0 && hasActiveFilters
                      ? clearAllFilters
                      : () => setRateOpen(true)
                  }
                  className={`mt-5 h-10 px-6 rounded-full ${
                    reviews.length > 0 && hasActiveFilters
                      ? 'bg-slate-900 hover:bg-slate-800'
                      : 'bg-brand-crimson hover:bg-brand-crimson-dark'
                  } text-white text-xs font-bold transition cursor-pointer`}
                >
                  {reviews.length > 0 && hasActiveFilters
                    ? t('empty.clearCta')
                    : t('empty.rateCta')}
                </button>
              </div>
            ) : (
              filteredReviews.map((review) => (
                <ProfessorReviewCard
                  key={review.id}
                  review={review}
                  vote={votes[review.id]}
                  reported={Boolean(reportedIds[review.id])}
                  reportOpen={
                    openReportId === review.id && !reportedIds[review.id]
                  }
                  reportReason={reportReason}
                  onToggleVote={toggleVote}
                  onToggleReport={toggleReportDrawer}
                  onSelectReportReason={setReportReason}
                  onSubmitReport={submitReport}
                  onCancelReport={() => setOpenReportId(null)}
                />
              ))
            )}
          </div>
        </section>

        <ColleaguesSection
          colleagues={colleagues}
          onCompare={() => setCompareOpen(true)}
        />
      </main>

      {rateOpen && (
        <RateProfessorModal
          professor={professor}
          courses={courses}
          onClose={() => setRateOpen(false)}
          onSubmit={handleAddReview}
        />
      )}

      {compareOpen && (
        <CompareProfessorsModal
          professors={compareList}
          onClose={() => setCompareOpen(false)}
        />
      )}

      <ProfessorToast message={toastMessage} />
    </div>
  );
}
