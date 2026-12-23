'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/features/i18/navigation';
import type {
  AuthSuccessMode,
  ToastTone,
  UniversityDomainInfo,
} from '../../types';

interface AuthSuccessCardProps {
  mode: AuthSuccessMode;
  handle: string;
  uni: UniversityDomainInfo | null;
  hash: string;
  onCopyNotify: (message: string, tone: ToastTone) => void;
  onTestAnother: () => void;
}

export function AuthSuccessCard({
  mode,
  handle,
  uni,
  hash,
  onCopyNotify,
  onTestAnother,
}: AuthSuccessCardProps) {
  const t = useTranslations('authPage');
  const locale = useLocale();

  const uniLabel = uni
    ? `${locale === 'ka' ? uni.nameKa : uni.nameEn} (${uni.short})`
    : null;

  let title = t('success.signinTitle');
  let subtitle = t('success.signinSub');
  let badgeText = uni ? t('success.verifiedBadge') : t('success.signinBadge');
  let badgeClass = uni
    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
    : 'bg-slate-600/40 text-slate-200 border-slate-500/40';
  let cardUni = uniLabel ?? t('success.signinUniFallback');

  if (mode === 'verified') {
    title = t('success.verifiedTitle');
    subtitle = t('success.verifiedSub');
    badgeText = t('success.verifiedBadge');
    badgeClass = 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';
    cardUni = uniLabel ?? t('success.verifiedBadge');
  } else if (mode === 'faculty') {
    title = t('success.facultyTitle');
    subtitle = t('success.facultySub');
    badgeText = t('success.facultyBadge');
    badgeClass = 'bg-amber-500/20 text-amber-300 border-amber-500/30';
    cardUni = t('success.facultyUniFallback');
  } else if (mode === 'signup-basic') {
    title = t('success.signupBasicTitle');
    subtitle = t('success.signupBasicSub');
    badgeText = t('success.signupBasicBadge');
    badgeClass = 'bg-slate-600/40 text-slate-200 border-slate-500/40';
    cardUni = t('success.signupBasicUni');
  }

  const displayHash = hash || 'a94a8fe5ccb19ba61c4c0873d391e987982fbbd3...';

  async function handleCopyHash() {
    try {
      await navigator.clipboard.writeText(displayHash);
      onCopyNotify(t('success.copied'), 'success');
    } catch {
      onCopyNotify(t('success.copyFailed'), 'error');
    }
  }

  return (
    <div className='animate-fade-in text-center py-2'>
      <div className='w-16 h-16 mx-auto mb-4 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 flex items-center justify-center shadow-inner'>
        <svg
          className='w-8 h-8'
          fill='none'
          stroke='currentColor'
          strokeWidth={2.5}
          viewBox='0 0 24 24'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            d='M5 13l4 4L19 7'
          />
        </svg>
      </div>

      <h2 className='text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-1.5'>
        {title}
      </h2>
      <p className='text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto mb-6'>
        {subtitle}
      </p>

      {/* Digital Anonymous Badge Card */}
      <div className='max-w-sm mx-auto text-left p-5 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 text-white border border-slate-700 shadow-lg mb-6 relative overflow-hidden'>
        <div className='pointer-events-none absolute -right-10 -top-10 w-32 h-32 bg-emerald-500/20 blur-2xl rounded-full' />
        <div className='flex items-center justify-between gap-2 mb-3'>
          <span className='text-xs font-extrabold tracking-tight'>
            Lector<span className='text-rose-400'>.ge</span>{' '}
            {t('success.passLabel')}
          </span>
          <span
            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${badgeClass}`}
          >
            {badgeText}
          </span>
        </div>

        <div className='text-lg font-extrabold tracking-tight'>@{handle}</div>
        <div className='text-xs text-slate-300 mt-0.5'>{cardUni}</div>

        <div className='mt-4 pt-3 border-t border-white/10'>
          <div className='flex items-center justify-between text-[10px] text-slate-400 mb-1'>
            <span>{t('success.storedHashLabel')}</span>
            <button
              type='button'
              onClick={handleCopyHash}
              className='text-emerald-300 hover:underline font-bold'
            >
              {t('success.copy')}
            </button>
          </div>
          <div className='font-mono text-[10px] text-slate-300 truncate'>
            {displayHash}
          </div>
        </div>
      </div>

      <div className='flex flex-col sm:flex-row gap-3 justify-center'>
        <Link
          href='/professors'
          className='px-6 py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold shadow-md shadow-rose-600/20 transition-all'
        >
          {t('success.browseCta')}
        </Link>
        <button
          type='button'
          onClick={onTestAnother}
          className='px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors'
        >
          {t('success.testAnother')}
        </button>
      </div>
    </div>
  );
}
