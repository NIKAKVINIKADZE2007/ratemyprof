'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/features/i18/navigation';
import { RatingBadge } from '@/features/home/components/primitive/RatingBadge';
import type { University } from '../../types';

interface UniversityCardProps {
  university: University;
}

export function UniversityCard({ university }: UniversityCardProps) {
  const t = useTranslations('universities');
  const locale = useLocale();

  const displayName = locale === 'ka' ? university.nameKa : university.name;
  const cityLabel =
    university.city === 'Tbilisi' ? t('cityTbilisi') : university.city;
  const typeLabel =
    university.type === 'Public' ? t('typePublic') : t('typePrivate');

  return (
    <Link
      href={`/professors?uni=${university.id}`}
      className='group bg-white rounded-2xl border border-surface-border p-5 shadow-card hover:shadow-card-hover hover:border-slate-300 transition-all flex flex-col'
    >
      <div className='flex items-start justify-between gap-3 mb-4'>
        <div
          className='w-12 h-12 rounded-2xl text-white font-extrabold text-sm flex items-center justify-center shrink-0 shadow-sm'
          style={{ backgroundColor: university.color }}
        >
          {university.code.slice(0, 3)}
        </div>
        <RatingBadge
          score={university.rating}
          suffix='★'
          className='rounded-xl'
        />
      </div>

      <h3 className='text-base font-extrabold text-slate-900 group-hover:text-brand-indigo transition-colors leading-snug mb-1'>
        {displayName}
      </h3>

      <p className='text-xs font-medium text-slate-500 mb-4'>
        {cityLabel} • {typeLabel}
      </p>

      <div className='mt-auto pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-600'>
        <span>{t('faculties', { count: university.faculties })}</span>
        <span>
          {t('reviews', { count: university.reviews.toLocaleString('en-US') })}
        </span>
      </div>
    </Link>
  );
}
