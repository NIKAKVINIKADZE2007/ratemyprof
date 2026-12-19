import Link from 'next/link';
import { RatingBadge } from '../primitive/RatingBadge';
import type { HomeCopy, Locale, University } from '../../types';
import { useTranslations } from 'next-intl';

interface TopUniversitiesSectionProps {
  universities: University[];
  locale: Locale;
}

export function TopUniversitiesSection({
  universities,
  locale,
}: TopUniversitiesSectionProps) {
  const t = useTranslations('home');
  return (
    <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14'>
      <div className='flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8'>
        <div>
          <h2 className='text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight'>
            {t('topUnisTitle')}
          </h2>
          <p className='text-sm text-slate-600 mt-1'>{t('topUnisSub')}</p>
        </div>
        <Link
          href='/universities'
          className='inline-flex items-center gap-1.5 text-sm font-bold text-brand-indigo hover:text-blue-900 transition-colors'
        >
          <span>{t('viewAllUnis')}</span>
          <svg
            className='w-4 h-4'
            fill='none'
            stroke='currentColor'
            strokeWidth={2.5}
            viewBox='0 0 24 24'
          >
            <path d='m9 18 6-6-6-6' />
          </svg>
        </Link>
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'>
        {universities.map((uni) => (
          <Link
            key={uni.id}
            href={`/professors?uni=${uni.id}`}
            className='group bg-white rounded-2xl border border-surface-border p-5 shadow-card hover:shadow-card-hover hover:border-slate-300 transition-all flex flex-col'
          >
            <div className='flex items-start justify-between gap-3 mb-4'>
              <div
                className='w-12 h-12 rounded-2xl text-white font-extrabold text-sm flex items-center justify-center shrink-0 shadow-sm'
                style={{ backgroundColor: uni.color }}
              >
                {uni.code.slice(0, 3)}
              </div>
              <RatingBadge
                score={uni.rating}
                suffix='★'
                className='rounded-xl'
              />
            </div>

            <h3 className='text-base font-extrabold text-slate-900 group-hover:text-brand-indigo transition-colors leading-snug mb-1'>
              {locale === 'ka' ? uni.nameKa : uni.name}
            </h3>

            <p className='text-xs font-medium text-slate-500 mb-4'>
              {uni.city} • {uni.type} University
            </p>

            <div className='mt-auto pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-600'>
              <span>{uni.faculties} Faculties</span>
              <span>{uni.reviews.toLocaleString()} reviews</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
