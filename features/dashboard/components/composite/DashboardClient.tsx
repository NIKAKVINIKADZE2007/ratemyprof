'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import type {
  DashboardTab,
  EditCampusDraft,
  EditProfessorDraft,
  Locale,
  PriorityLevel,
  Review,
  SavedProfessor,
  SelectOption,
  TagOption,
  ToastState,
  University,
  UserProfile,
} from '../../types';
import { getNextPriority, getUniversityBySlug } from '../../utils';
import { ToastNotification } from '../primitive/ToastNotification';
import { CompareProfessorsModal } from './CompareProfessorsModal';
import { DashboardDesktopSidebar, DashboardMobileTabs } from './DashboardNav';
import { DeleteReviewModal } from './DeleteReviewModal';
import { EditCampusReviewModal } from './EditCampusReviewModal';
import { ProfileSummaryCard } from './ProfileSummaryCard';
import { ReviewsTab } from './ReviewsTab';
import { SavedProfessorsTab } from './SavedProfessorsTab';
import { EditProfessorReviewModal } from './EditProfessorsReviewModel';
import { RateNewModal } from './RateModal';

interface DashboardClientProps {
  locale: Locale;
  initialUser: UserProfile;
  initialReviews: Review[];
  initialSavedProfessors: SavedProfessor[];
  universities: University[];
  availableTags: TagOption[];
  faculties: SelectOption[];
}

const MAX_COMPARE = 3;

const PRIORITY_KEY: Record<PriorityLevel, string> = {
  top: 'saved.priorityTop',
  spring: 'saved.prioritySpring',
  backup: 'saved.priorityBackup',
};

export function DashboardClient({
  locale,
  initialUser,
  initialReviews,
  initialSavedProfessors,
  universities,
  availableTags,
  faculties,
}: DashboardClientProps) {
  const t = useTranslations('dashboard');

  const [activeTab, setActiveTab] = useState<DashboardTab>('reviews');
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [savedProfessors, setSavedProfessors] = useState<SavedProfessor[]>(
    initialSavedProfessors,
  );
  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);

  const [editingReview, setEditingReview] = useState<Review | null>(null);
  const [deletingReview, setDeletingReview] = useState<Review | null>(null);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [isRateNewOpen, setIsRateNewOpen] = useState(false);

  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const showToast = useCallback(
    (message: string, onUndo?: () => void) => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);

      setToast({
        message,
        undoLabel: onUndo ? t('toasts.undo') : undefined,
        onUndo,
      });

      toastTimerRef.current = setTimeout(
        () => setToast(null),
        onUndo ? 5000 : 2800,
      );
    },
    [t],
  );

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const kpiStats = useMemo(() => {
    let professorCount = 0;
    let campusCount = 0;
    let totalHelpful = 0;

    for (const review of reviews) {
      if (review.type === 'professor') professorCount += 1;
      else campusCount += 1;
      totalHelpful += review.helpful;
    }

    return { professorCount, campusCount, totalHelpful };
  }, [reviews]);

  const comparedProfessors = useMemo(
    () => savedProfessors.filter((p) => compareSlugs.includes(p.slug)),
    [savedProfessors, compareSlugs],
  );

  const handleSaveProfessorReview = (draft: EditProfessorDraft) => {
    setReviews((prev) =>
      prev.map((item) =>
        item.id === draft.id && item.type === 'professor'
          ? {
              ...item,
              courseCode: draft.courseCode,
              quality: draft.quality,
              difficulty: draft.difficulty,
              wouldTakeAgain: draft.wouldTakeAgain,
              tags: draft.tags,
              comment: { ...item.comment, [locale]: draft.comment },
            }
          : item,
      ),
    );
    setEditingReview(null);
    showToast(t('toasts.reviewUpdated'));
  };

  const handleSaveCampusReview = (draft: EditCampusDraft) => {
    setReviews((prev) =>
      prev.map((item) =>
        item.id === draft.id && item.type === 'campus'
          ? {
              ...item,
              metrics: draft.metrics,
              comment: { ...item.comment, [locale]: draft.comment },
            }
          : item,
      ),
    );
    setEditingReview(null);
    showToast(t('toasts.reviewUpdated'));
  };

  const handleConfirmDeleteReview = (reviewId: string) => {
    const index = reviews.findIndex((item) => item.id === reviewId);
    setDeletingReview(null);
    if (index === -1) return;

    const removed = reviews[index];
    setReviews((prev) => prev.filter((item) => item.id !== reviewId));

    showToast(t('toasts.reviewDeleted'), () => {
      setReviews((prev) => {
        if (prev.some((item) => item.id === removed.id)) return prev;
        const next = [...prev];
        next.splice(Math.min(index, next.length), 0, removed);
        return next;
      });
      showToast(t('toasts.reviewRestored'));
    });
  };

  const handleCyclePriority = (slug: string) => {
    const target = savedProfessors.find((item) => item.slug === slug);
    if (!target) return;

    const nextPriority = getNextPriority(target.priority);
    setSavedProfessors((prev) =>
      prev.map((item) =>
        item.slug === slug ? { ...item, priority: nextPriority } : item,
      ),
    );

    showToast(
      t('toasts.priorityUpdated', { p: t(PRIORITY_KEY[nextPriority]) }),
    );
  };

  const handleSaveNote = (slug: string, note: string) => {
    setSavedProfessors((prev) =>
      prev.map((item) =>
        item.slug === slug
          ? { ...item, note: { ...item.note, [locale]: note } }
          : item,
      ),
    );
    showToast(t('toasts.noteSaved'));
  };

  const handleRemoveSaved = (slug: string) => {
    const index = savedProfessors.findIndex((item) => item.slug === slug);
    if (index === -1) return;

    const removed = savedProfessors[index];
    setSavedProfessors((prev) => prev.filter((item) => item.slug !== slug));
    setCompareSlugs((prev) => prev.filter((item) => item !== slug));

    showToast(t('toasts.profRemoved'), () => {
      setSavedProfessors((prev) => {
        if (prev.some((item) => item.slug === removed.slug)) return prev;
        const next = [...prev];
        next.splice(Math.min(index, next.length), 0, removed);
        return next;
      });
      showToast(t('toasts.profRestored'));
    });
  };

  const handleToggleCompare = (slug: string) => {
    if (compareSlugs.includes(slug)) {
      setCompareSlugs((prev) => prev.filter((item) => item !== slug));
      return;
    }

    if (compareSlugs.length >= MAX_COMPARE) {
      showToast(t('toasts.compareLimit'));
      return;
    }

    setCompareSlugs((prev) => [...prev, slug]);
  };

  const handleCopyShortlist = async () => {
    const lines = savedProfessors.map((prof, index) => {
      const uni = getUniversityBySlug(prof.uniSlug, universities);
      const priorityLabel = t(PRIORITY_KEY[prof.priority]);
      const note = prof.note[locale] ? ` | ${prof.note[locale]}` : '';
      return `${index + 1}. ${prof.name[locale]} (${uni.shortName}, ${prof.courseCode}) — ${prof.rating.toFixed(1)}/5 | ${priorityLabel}${note}`;
    });

    const text = `ProfRating.ge Shortlist:\n${lines.join('\n')}`;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      showToast(t('toasts.shortlistCopied'));
    } catch {
      showToast(t('toasts.shortlistCopyFailed'));
    }
  };

  return (
    <main className='max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6'>
      <ProfileSummaryCard
        user={initialUser}
        locale={locale}
        universities={universities}
        faculties={faculties}
        totalReviews={reviews.length}
        professorReviewsCount={kpiStats.professorCount}
        campusReviewsCount={kpiStats.campusCount}
        savedCount={savedProfessors.length}
        totalHelpful={kpiStats.totalHelpful}
        onSelectTab={setActiveTab}
      />

      <DashboardMobileTabs
        activeTab={activeTab}
        locale={locale}
        reviewsCount={reviews.length}
        savedCount={savedProfessors.length}
        onSelectTab={setActiveTab}
      />

      <div className='grid grid-cols-1 lg:grid-cols-[240px_minmax(0,1fr)] gap-6 items-start'>
        <DashboardDesktopSidebar
          activeTab={activeTab}
          locale={locale}
          reviewsCount={reviews.length}
          savedCount={savedProfessors.length}
          onSelectTab={setActiveTab}
        />

        <section className='min-w-0'>
          {activeTab === 'reviews' ? (
            <ReviewsTab
              reviews={reviews}
              locale={locale}
              universities={universities}
              availableTags={availableTags}
              onEditReview={setEditingReview}
              onDeleteReview={setDeletingReview}
              onOpenRateNew={() => setIsRateNewOpen(true)}
            />
          ) : (
            <SavedProfessorsTab
              professors={savedProfessors}
              locale={locale}
              universities={universities}
              compareSlugs={compareSlugs}
              onToggleCompare={handleToggleCompare}
              onOpenCompare={() => setIsCompareOpen(true)}
              onCopyShortlist={handleCopyShortlist}
              onCyclePriority={handleCyclePriority}
              onSaveNote={handleSaveNote}
              onRemoveProfessor={handleRemoveSaved}
            />
          )}
        </section>
      </div>

      {/* Modals */}
      {editingReview?.type === 'professor' ? (
        <EditProfessorReviewModal
          key={editingReview.id}
          review={editingReview}
          locale={locale}
          university={getUniversityBySlug(editingReview.uniSlug, universities)}
          availableTags={availableTags}
          onClose={() => setEditingReview(null)}
          onSave={handleSaveProfessorReview}
        />
      ) : null}

      {editingReview?.type === 'campus' ? (
        <EditCampusReviewModal
          key={editingReview.id}
          review={editingReview}
          locale={locale}
          onClose={() => setEditingReview(null)}
          onSave={handleSaveCampusReview}
        />
      ) : null}

      {deletingReview ? (
        <DeleteReviewModal
          review={deletingReview}
          locale={locale}
          onClose={() => setDeletingReview(null)}
          onConfirm={handleConfirmDeleteReview}
        />
      ) : null}

      <CompareProfessorsModal
        isOpen={isCompareOpen}
        professors={comparedProfessors}
        locale={locale}
        universities={universities}
        onClose={() => setIsCompareOpen(false)}
      />

      <RateNewModal
        isOpen={isRateNewOpen}
        locale={locale}
        onClose={() => setIsRateNewOpen(false)}
      />

      {toast ? (
        <ToastNotification toast={toast} onDismiss={dismissToast} />
      ) : null}
    </main>
  );
}
