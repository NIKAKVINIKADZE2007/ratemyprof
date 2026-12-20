'use client';

import { useLocale, useTranslations } from 'next-intl';
import type { DomainDetectionResult } from '../../types';

interface DomainDetectBannerProps {
  detection: DomainDetectionResult | null;
}

export function DomainDetectBanner({ detection }: DomainDetectBannerProps) {
  const t = useTranslations('authPage');
  const locale = useLocale();

  if (!detection) return null;

  if (detection.verifiedEligible) {
    const uniName = locale === 'ka' ? detection.nameKa : detection.nameEn;

    return (
      <div className='mt-2 flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs font-semibold text-emerald-700 dark:text-emerald-300'>
        <span className='shrink-0'>✓</span>
        <span>
          {t('detectedPrefix')} <strong>{uniName}</strong> ({detection.short})
        </span>
      </div>
    );
  }

  return (
    <div className='mt-2 flex items-start gap-2 px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/25 text-[11px] font-medium text-amber-800 dark:text-amber-300 leading-relaxed'>
      <span className='shrink-0 mt-0.5'>ℹ️</span>
      <span>{t('personalEmailHint')}</span>
    </div>
  );
}
