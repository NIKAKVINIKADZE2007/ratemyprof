'use client';

import { useTranslations } from 'next-intl';
import type {
  DashboardTab,
  Locale,
  SelectOption,
  University,
  UserProfile,
} from '../../types';
import { getInitials, getUniversityBySlug } from '../../utils';

interface ProfileSummaryCardProps {
  user: UserProfile;
  locale: Locale;
  universities: University[];
  faculties: SelectOption[];
  totalReviews: number;
  professorReviewsCount: number;
  campusReviewsCount: number;
  savedCount: number;
  totalHelpful: number;
  onSelectTab: (tab: DashboardTab) => void;
}

export function ProfileSummaryCard({
  user,
  locale,
  universities,
  faculties,
  totalReviews,
  professorReviewsCount,
  campusReviewsCount,
  savedCount,
  totalHelpful,
  onSelectTab,
}: ProfileSummaryCardProps) {
  const t = useTranslations('dashboard');

  const university = getUniversityBySlug(user.uniSlug, universities);
  const faculty =
    faculties.find((f) => f.id === user.facultyId) ?? faculties[0];
  const initials = getInitials(user.displayName);

  return (
    <section className='rounded-2xl bg-white border border-surface-border shadow-sm overflow-hidden'>
      <div className='p-5 sm:p-6'>
        <div className='flex flex-col lg:flex-row lg:items-center justify-between gap-5'>
          {/* Identity */}
          <div className='flex items-start gap-4 min-w-0'>
            <div className='w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-brand-indigo-soft border border-indigo-200 text-brand-indigo flex items-center justify-center text-xl font-extrabold shrink-0'>
              {initials}
            </div>

            <div className='min-w-0 space-y-1.5'>
              <div className='flex flex-wrap items-center gap-2'>
                <h1 className='text-xl sm:text-2xl font-extrabold tracking-tight text-ink'>
                  {user.displayName}
                </h1>
                {user.verifiedEdu ? (
                  <span className='inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold'>
                    <svg
                      className='w-3 h-3'
                      viewBox='0 0 24 24'
                      fill='none'
                      stroke='currentColor'
                      strokeWidth='2.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      aria-hidden='true'
                    >
                      <polyline points='20 6 9 17 4 12' />
                    </svg>
                    {t('profile.verified')}
                  </span>
                ) : null}
              </div>

              <div className='flex flex-wrap items-center gap-2 text-xs'>
                <span className='px-2.5 py-0.5 rounded-full bg-slate-100 border border-surface-border font-bold text-slate-700'>
                  {university.shortName}
                  {faculty ? ` · ${faculty.label[locale]}` : ''}
                </span>
                <span className='text-slate-500 font-medium'>{user.email}</span>
              </div>

              <div className='inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 pt-0.5'>
                <svg
                  className='w-3.5 h-3.5 text-brand-indigo shrink-0'
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  aria-hidden='true'
                >
                  <rect x='3' y='11' width='18' height='11' rx='2' ry='2' />
                  <path d='M7 11V7a5 5 0 0 1 10 0v4' />
                </svg>
                <span>{t('profile.privacyNote')}</span>
              </div>
            </div>
          </div>

          {/* Live KPI Tiles */}
          <div className='grid grid-cols-3 gap-2.5 sm:gap-3 shrink-0 lg:w-[400px]'>
            <button
              type='button'
              onClick={() => onSelectTab('reviews')}
              className='text-left p-3 sm:p-3.5 rounded-xl bg-surface border border-surface-border hover:border-brand-indigo/40 transition cursor-pointer'
            >
              <div className='text-xl sm:text-2xl font-extrabold text-ink tabular-nums'>
                {totalReviews}
              </div>
              <div className='text-xs font-bold text-slate-700 mt-0.5 truncate'>
                {t('profile.kpiReviews')}
              </div>
              <div className='text-[10px] sm:text-[11px] text-slate-500 truncate mt-0.5'>
                {t('profile.kpiReviewsSub', {
                  prof: professorReviewsCount,
                  campus: campusReviewsCount,
                })}
              </div>
            </button>

            <button
              type='button'
              onClick={() => onSelectTab('saved')}
              className='text-left p-3 sm:p-3.5 rounded-xl bg-surface border border-surface-border hover:border-brand-indigo/40 transition cursor-pointer'
            >
              <div className='text-xl sm:text-2xl font-extrabold text-ink tabular-nums'>
                {savedCount}
              </div>
              <div className='text-xs font-bold text-slate-700 mt-0.5 truncate'>
                {t('profile.kpiSaved')}
              </div>
              <div className='text-[10px] sm:text-[11px] text-slate-500 truncate mt-0.5'>
                {t('profile.kpiSavedSub')}
              </div>
            </button>

            <div className='p-3 sm:p-3.5 rounded-xl bg-surface border border-surface-border'>
              <div className='text-xl sm:text-2xl font-extrabold text-emerald-700 tabular-nums'>
                {totalHelpful}
              </div>
              <div className='text-xs font-bold text-slate-700 mt-0.5 truncate'>
                {t('profile.kpiHelpful')}
              </div>
              <div className='text-[10px] sm:text-[11px] text-slate-500 truncate mt-0.5'>
                {t('profile.kpiHelpfulSub')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
