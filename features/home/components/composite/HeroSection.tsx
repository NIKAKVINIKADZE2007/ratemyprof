import { UniversityChip } from '../primitive/UniversityChip';
import { HeroSearchBar } from './HeroSearchBar';
import type {
  HomeCopy,
  Locale,
  ProfessorSearchSummary,
  University,
} from '../../types';

import { useTranslations } from 'next-intl';

interface HeroSectionProps {
  universities: University[];
  professors: ProfessorSearchSummary[];
  locale: Locale;
}

export function HeroSection({
  universities,
  professors,
  locale,
}: HeroSectionProps) {
  const t = useTranslations('home');

  return (
    <div className='bg-white border-b border-surface-border'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20'>
        <div className='max-w-3xl mx-auto text-center'>
          <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-crimson-soft border border-rose-200 text-brand-crimson text-xs font-bold mb-6'>
            <span className='w-1.5 h-1.5 rounded-full bg-brand-crimson' />
            <span>{t('heroBadge')}</span>
          </div>

          <h1 className='text-4xl sm:text-5xl lg:text-[56px] font-extrabold text-slate-900 tracking-tight leading-[1.12] mb-5'>
            {t('heroTitle')}
          </h1>

          <p className='text-base sm:text-lg text-slate-600 mb-9 max-w-2xl mx-auto leading-relaxed'>
            {t('heroSubtitle')}
          </p>

          <HeroSearchBar
            universities={universities}
            professors={professors}
            locale={locale}
          />

          <div className='mt-7 flex flex-wrap items-center justify-center gap-2'>
            <span className='text-xs font-semibold text-slate-500 mr-1'>
              {t('popularUnis')}
            </span>
            <div className='flex flex-wrap items-center justify-center gap-2'>
              {universities.map((uni) => (
                <UniversityChip
                  key={uni.id}
                  code={uni.code}
                  href={`/professors?uni=${uni.id}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
