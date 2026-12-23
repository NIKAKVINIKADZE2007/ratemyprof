'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/features/i18/navigation';
import type { LocaleCode, University } from '../../types';

interface UniversityHeroProps {
  university: University;
  onRateClick: () => void;
  onCompareClick: () => void;
}

export function UniversityHero({
  university,
  onRateClick,
  onCompareClick,
}: UniversityHeroProps) {
  const t = useTranslations('universityDetail');
  const locale = (useLocale() === 'ka' ? 'ka' : 'en') as LocaleCode;
  const typeLabel =
    university.type === 'public' ? t('hero.public') : t('hero.private');

  return (
    <section id='top' className='w-full bg-white border-b border-slate-200'>
      <div className='max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10'>
        {/* Breadcrumb */}
        <nav className='mb-5 flex items-center gap-2 text-xs font-semibold text-slate-500'>
          <Link
            href='/universities'
            className='inline-flex items-center gap-1 hover:text-slate-900 transition'
          >
            <svg
              className='w-3.5 h-3.5'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth={2.5}
              strokeLinecap='round'
              strokeLinejoin='round'
            >
              <line x1='19' y1='12' x2='5' y2='12' />
              <polyline points='12 19 5 12 12 5' />
            </svg>
            {t('hero.breadcrumbRoot')}
          </Link>
          <span className='text-slate-300'>/</span>
          <span className='text-slate-900'>{university.shortName}</span>
        </nav>

        {/* Main Hero Row */}
        <div className='flex flex-col md:flex-row md:items-start justify-between gap-6'>
          <div className='flex items-start gap-4 sm:gap-5 min-w-0'>
            <div
              className='w-16 h-16 sm:w-20 sm:h-20 rounded-2xl shrink-0 flex items-center justify-center text-white text-lg sm:text-xl font-extrabold shadow-sm'
              style={{ backgroundColor: university.accentHex }}
            >
              {university.shortName}
            </div>
            <div className='min-w-0'>
              <h1 className='text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight'>
                {university.name[locale]}
              </h1>

              <div className='mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-slate-600'>
                <span className='inline-flex items-center gap-1 font-medium'>
                  <svg
                    className='w-4 h-4 text-slate-400'
                    viewBox='0 0 24 24'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth={2}
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  >
                    <path d='M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z' />
                    <circle cx='12' cy='10' r='3' />
                  </svg>
                  {university.location[locale]}
                </span>
                <span className='px-2 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200'>
                  {typeLabel}
                </span>
                <span className='text-xs font-medium text-slate-500'>
                  {t('hero.founded')} {university.founded}
                </span>
                <span className='hidden sm:inline text-slate-300'>•</span>
                <span className='text-xs text-slate-500'>
                  {university.address[locale]}
                </span>
              </div>

              <div className='mt-3.5 flex flex-wrap items-center gap-4 text-sm'>
                <a
                  href='#professors-section'
                  className='font-bold text-slate-900 underline underline-offset-4 decoration-slate-400 hover:decoration-slate-900 transition'
                >
                  {t('hero.viewAllProfessors')}
                </a>
                <a
                  href={university.website}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='inline-flex items-center gap-1 font-semibold text-[#1E3A8A] hover:underline'
                >
                  {t('hero.officialWebsite')}
                  <svg
                    className='w-3.5 h-3.5'
                    viewBox='0 0 24 24'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth={2}
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  >
                    <path d='M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6' />
                    <polyline points='15 3 21 3 21 9' />
                    <line x1='10' y1='14' x2='21' y2='3' />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Right Stacked Pill Buttons */}
          <div className='flex flex-row md:flex-col gap-2.5 shrink-0 w-full md:w-44'>
            <button
              type='button'
              onClick={onRateClick}
              className='flex-1 h-11 px-6 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold transition shadow-sm cursor-pointer'
            >
              {t('hero.rate')}
            </button>
            <button
              type='button'
              onClick={onCompareClick}
              className='flex-1 h-11 px-6 rounded-full bg-white hover:bg-slate-50 text-slate-900 border-2 border-slate-900 text-sm font-bold transition cursor-pointer'
            >
              {t('hero.compare')}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
