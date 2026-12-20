'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import type { CampusReview, MetricScores, University } from '../../types';
import { UniversityToast } from '../primitive/UniversityToast';
import { CampusReviewsSection } from './CampusReviewsSection';
import { CompareUniversitiesModal } from './CompareUniversitiesModal';

import { RateUniversityModal } from './RateUniversityModal';
import { ScoreSummaryCard } from './ScoreSummaryCard';
import { UniversityHero } from './UniversityHero';
import { UniversityProfessorsSection } from './UniversityProfessorsSection';
import { FacultyGrid } from './FacultyGrid';

interface UniversityDetailClientProps {
  university: University;
  comparisonPair: [University, University];
}

export function UniversityDetailClient({
  university,
  comparisonPair,
}: UniversityDetailClientProps) {
  const t = useTranslations('universityDetail');

  const [reviews, setReviews] = useState<CampusReview[]>(university.reviews);
  const [totalCount, setTotalCount] = useState<number>(
    university.baseReviewCount,
  );
  const [selectedFacultyId, setSelectedFacultyId] = useState<string | null>(
    null,
  );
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
    }, 2800);
  }

  function handleAddReview(payload: {
    facultyId: string | null;
    metrics: MetricScores;
    comment: string;
  }) {
    const newReview: CampusReview = {
      id: `user-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      facultyId: payload.facultyId,
      comment: { en: payload.comment, ka: payload.comment },
      metrics: payload.metrics,
      helpful: 0,
      notHelpful: 0,
    };

    setReviews((prev) => [newReview, ...prev]);
    setTotalCount((prev) => prev + 1);
    setRateOpen(false);
    showToast(t('rateModal.success'));

    document
      .getElementById('reviews-section')
      ?.scrollIntoView({ behavior: 'smooth' });
  }

  const resolvedFirst: University =
    comparisonPair[0].slug === university.slug
      ? { ...comparisonPair[0], reviews, baseReviewCount: totalCount }
      : comparisonPair[0];
  const resolvedSecond: University =
    comparisonPair[1].slug === university.slug
      ? { ...comparisonPair[1], reviews, baseReviewCount: totalCount }
      : comparisonPair[1];

  return (
    <div className='bg-[#F8FAFC] text-slate-900 min-h-screen overflow-x-hidden'>
      <UniversityHero
        university={university}
        onRateClick={() => setRateOpen(true)}
        onCompareClick={() => setCompareOpen(true)}
      />

      <main className='max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-12 pb-16'>
        {/* Demo Notice Pill */}
        <div className='flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-xs text-amber-900'>
          <svg
            className='w-4 h-4 text-amber-600 shrink-0 mt-0.5'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth={2}
            strokeLinecap='round'
            strokeLinejoin='round'
          >
            <circle cx='12' cy='12' r='10' />
            <line x1='12' y1='8' x2='12' y2='12' />
            <line x1='12' y1='16' x2='12.01' y2='16' />
          </svg>
          <span>{t('demoNotice')}</span>
        </div>

        <ScoreSummaryCard
          reviews={reviews}
          totalReviewCount={totalCount}
          onRateClick={() => setRateOpen(true)}
        />

        <FacultyGrid
          faculties={university.faculties}
          selectedFacultyId={selectedFacultyId}
          onSelectFaculty={setSelectedFacultyId}
        />

        <UniversityProfessorsSection
          schoolShortName={university.shortName}
          professors={university.professors}
          faculties={university.faculties}
          selectedFacultyId={selectedFacultyId}
        />

        <CampusReviewsSection
          reviews={reviews}
          faculties={university.faculties}
          selectedFacultyId={selectedFacultyId}
          onRateClick={() => setRateOpen(true)}
          onFlagged={() => showToast(t('reviews.flaggedDone'))}
        />

        <footer className='border-t border-slate-200 pt-8 pb-4 text-center space-y-2'>
          <p className='text-xs text-slate-500 max-w-2xl mx-auto leading-relaxed'>
            {t('footer.disclaimer')}
          </p>
          <p className='text-xs font-semibold text-slate-400'>
            © 2026 ProfRating.ge · Clean Academic Design System
          </p>
        </footer>
      </main>

      {rateOpen && (
        <RateUniversityModal
          university={university}
          onClose={() => setRateOpen(false)}
          onSubmitReview={handleAddReview}
        />
      )}

      {compareOpen && (
        <CompareUniversitiesModal
          first={resolvedFirst}
          second={resolvedSecond}
          onClose={() => setCompareOpen(false)}
        />
      )}

      <UniversityToast message={toastMessage} />
    </div>
  );
}
