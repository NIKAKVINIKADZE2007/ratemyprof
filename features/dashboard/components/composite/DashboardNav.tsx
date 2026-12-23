'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import type { DashboardTab, Locale } from '../../types';
import { SETTINGS_ROUTE } from '../../utils';

interface DashboardNavProps {
  activeTab: DashboardTab;
  locale: Locale;
  reviewsCount: number;
  savedCount: number;
  onSelectTab: (tab: DashboardTab) => void;
}

function ReviewsIcon() {
  return (
    <svg
      className='w-4 h-4 shrink-0'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
      aria-hidden='true'
    >
      <path d='M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z' />
    </svg>
  );
}

function SavedIcon() {
  return (
    <svg
      className='w-4 h-4 shrink-0'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
      aria-hidden='true'
    >
      <path d='M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z' />
    </svg>
  );
}

function SettingsIcon() {
  return (
    <svg
      className='w-4 h-4 shrink-0'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
      aria-hidden='true'
    >
      <circle cx='12' cy='12' r='3' />
      <path d='M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z' />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg
      className='w-3.5 h-3.5 text-slate-400'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2.5'
      strokeLinecap='round'
      strokeLinejoin='round'
      aria-hidden='true'
    >
      <polyline points='9 18 15 12 9 6' />
    </svg>
  );
}

export function DashboardMobileTabs({
  activeTab,
  locale,
  reviewsCount,
  savedCount,
  onSelectTab,
}: DashboardNavProps) {
  const t = useTranslations('dashboard');

  const tabs: {
    id: DashboardTab;
    label: string;
    count: number;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'reviews',
      label: t('tabs.reviews'),
      count: reviewsCount,
      icon: <ReviewsIcon />,
    },
    {
      id: 'saved',
      label: t('tabs.saved'),
      count: savedCount,
      icon: <SavedIcon />,
    },
  ];

  return (
    <nav
      aria-label={t('nav.dashboard')}
      className='lg:hidden flex items-center gap-2 overflow-x-auto no-scrollbar pb-1'
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type='button'
            onClick={() => onSelectTab(tab.id)}
            className={`shrink-0 inline-flex items-center gap-1.5 h-10 px-4 rounded-full text-xs font-bold border transition cursor-pointer ${
              isActive
                ? 'bg-brand-indigo text-white border-brand-indigo shadow-sm'
                : 'bg-white text-slate-700 border-surface-border hover:bg-slate-50'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
            <span
              className={`px-1.5 py-0.5 rounded-full text-[10px] font-extrabold tabular-nums ${
                isActive
                  ? 'bg-white/20 text-white'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              {tab.count}
            </span>
          </button>
        );
      })}

      {/* Settings lives on a separate route */}
      <Link
        href={`/${locale}${SETTINGS_ROUTE}`}
        className='shrink-0 inline-flex items-center gap-1.5 h-10 px-4 rounded-full text-xs font-bold border bg-white text-slate-700 border-surface-border hover:bg-slate-50 transition'
      >
        <SettingsIcon />
        <span>{t('tabs.settings')}</span>
      </Link>
    </nav>
  );
}

export function DashboardDesktopSidebar({
  activeTab,
  locale,
  reviewsCount,
  savedCount,
  onSelectTab,
}: DashboardNavProps) {
  const t = useTranslations('dashboard');

  const tabs: {
    id: DashboardTab;
    label: string;
    count: number;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'reviews',
      label: t('tabs.reviews'),
      count: reviewsCount,
      icon: <ReviewsIcon />,
    },
    {
      id: 'saved',
      label: t('tabs.saved'),
      count: savedCount,
      icon: <SavedIcon />,
    },
  ];

  return (
    <aside className='hidden lg:block space-y-4 sticky top-24'>
      <nav
        aria-label={t('nav.dashboard')}
        className='rounded-2xl bg-white border border-surface-border shadow-sm p-2.5 space-y-1'
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type='button'
              onClick={() => onSelectTab(tab.id)}
              className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-sm transition cursor-pointer ${
                isActive
                  ? 'bg-brand-indigo-soft text-brand-indigo font-bold border border-indigo-200/70'
                  : 'text-slate-600 font-semibold hover:bg-slate-50 hover:text-ink border border-transparent'
              }`}
            >
              <span className='flex items-center gap-2.5 truncate'>
                {tab.icon}
                <span className='truncate'>{tab.label}</span>
              </span>
              <span
                className={`px-2 py-0.5 rounded-full text-[11px] font-extrabold tabular-nums ${
                  isActive
                    ? 'bg-brand-indigo text-white'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}

        {/* Settings lives on a separate route */}
        <Link
          href={`/${locale}${SETTINGS_ROUTE}`}
          className='w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-sm text-slate-600 font-semibold hover:bg-slate-50 hover:text-ink border border-transparent transition'
        >
          <span className='flex items-center gap-2.5 truncate'>
            <SettingsIcon />
            <span className='truncate'>{t('tabs.settings')}</span>
          </span>
          <ChevronRightIcon />
        </Link>
      </nav>

      {/* Explore Directory Card */}
      <div className='rounded-2xl bg-white border border-surface-border shadow-sm p-4 space-y-3'>
        <div className='text-xs font-extrabold uppercase tracking-wider text-slate-400'>
          {t('sidebar.exploreTitle')}
        </div>
        <p className='text-xs text-slate-600 leading-relaxed'>
          {t('sidebar.exploreBody')}
        </p>
        <div className='space-y-1.5'>
          <Link
            href={`/${locale}/universities`}
            className='w-full h-9 px-3 rounded-xl bg-surface border border-surface-border hover:border-brand-indigo/40 hover:bg-brand-indigo-soft text-xs font-bold text-ink flex items-center justify-between transition'
          >
            <span>{t('nav.universities')}</span>
            <ChevronRightIcon />
          </Link>
          <Link
            href={`/${locale}/professors`}
            className='w-full h-9 px-3 rounded-xl bg-surface border border-surface-border hover:border-brand-indigo/40 hover:bg-brand-indigo-soft text-xs font-bold text-ink flex items-center justify-between transition'
          >
            <span>{t('nav.professors')}</span>
            <ChevronRightIcon />
          </Link>
        </div>
      </div>
    </aside>
  );
}
