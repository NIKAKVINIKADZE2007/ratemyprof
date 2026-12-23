'use client';

import { useTranslations } from 'next-intl';
import { SUPPORTED_DOMAIN_CHIPS } from '../../api';

interface TrustShowcaseProps {
  handle: string;
  previewSchool: string;
}

export function TrustShowcase({ handle, previewSchool }: TrustShowcaseProps) {
  const t = useTranslations('authPage');

  return (
    <section className='lg:col-span-5 order-2 lg:order-1 bg-slate-900 text-white rounded-3xl p-6 sm:p-8 lg:p-9 border border-slate-800 relative overflow-hidden flex flex-col justify-between shadow-xl'>
      {/* Decorative Ambient Glows */}
      <div className='pointer-events-none absolute -top-24 -right-24 w-72 h-72 bg-rose-600/25 blur-3xl rounded-full' />
      <div className='pointer-events-none absolute -bottom-24 -left-20 w-64 h-64 bg-emerald-500/15 blur-3xl rounded-full' />

      <div className='relative z-10'>
        {/* Status Pill */}
        <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold tracking-wide text-emerald-300 mb-5'>
          <svg
            className='w-3.5 h-3.5 shrink-0'
            fill='none'
            stroke='currentColor'
            strokeWidth={2.4}
            viewBox='0 0 24 24'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              d='M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z'
            />
          </svg>
          <span>{t('leftPill')}</span>
        </div>

        <h1 className='text-2xl sm:text-3xl font-extrabold leading-tight tracking-tight mb-3'>
          {t('leftTitleTop')}
          <br />
          <span className='text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-amber-300'>
            {t('leftTitleHighlight')}
          </span>
        </h1>

        <p className='text-sm text-slate-300 leading-relaxed mb-7'>
          {t('leftSubtitle')}
        </p>

        {/* 3-Step Privacy Architecture */}
        <div className='space-y-3.5 mb-7'>
          <div className='flex items-start gap-3.5'>
            <div className='w-7 h-7 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center text-xs font-extrabold text-white shrink-0 mt-0.5'>
              1
            </div>
            <div>
              <h3 className='text-xs font-bold text-white'>
                {t('step1Title')}
              </h3>
              <p className='text-[11px] text-slate-400 leading-relaxed mt-0.5'>
                {t('step1Sub')}
              </p>
            </div>
          </div>

          <div className='flex items-start gap-3.5'>
            <div className='w-7 h-7 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center text-xs font-extrabold text-emerald-300 shrink-0 mt-0.5'>
              2
            </div>
            <div>
              <h3 className='text-xs font-bold text-white'>
                {t('step2Title')}
              </h3>
              <p className='text-[11px] text-slate-400 leading-relaxed mt-0.5'>
                {t('step2Sub')}
              </p>
            </div>
          </div>

          <div className='flex items-start gap-3.5'>
            <div className='w-7 h-7 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center text-xs font-extrabold text-rose-300 shrink-0 mt-0.5'>
              3
            </div>
            <div>
              <h3 className='text-xs font-bold text-white'>
                {t('step3Title')}
              </h3>
              <p className='text-[11px] text-slate-400 leading-relaxed mt-0.5'>
                {t('step3Sub')}
              </p>
            </div>
          </div>
        </div>

        {/* Live Public View Preview */}
        <div className='rounded-2xl bg-slate-800/80 border border-slate-700/80 p-4 backdrop-blur-sm'>
          <div className='flex items-center justify-between text-[10px] uppercase tracking-wider font-bold text-slate-400 mb-2.5'>
            <span>{t('previewHeader')}</span>
            <span className='text-emerald-400 flex items-center gap-1'>
              <span className='w-1.5 h-1.5 rounded-full bg-emerald-400' />
              <span>{t('previewSafe')}</span>
            </span>
          </div>

          <div className='flex items-center justify-between gap-2 mb-2'>
            <div className='flex items-center gap-2 min-w-0'>
              <div className='w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center justify-center text-xs font-extrabold shrink-0'>
                5.0
              </div>
              <div className='min-w-0'>
                <div className='text-xs font-bold text-white truncate'>
                  @{handle}
                </div>
                <div className='inline-flex items-center gap-1 text-[10px] font-bold text-emerald-300'>
                  <span>✓</span>
                  <span>{t('previewBadge', { school: previewSchool })}</span>
                </div>
              </div>
            </div>
            <span className='text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-700 text-slate-300 shrink-0'>
              CS204
            </span>
          </div>

          <p className='text-[11px] text-slate-300 leading-relaxed italic'>
            {t('previewQuote')}
          </p>

          <div className='mt-2.5 pt-2 border-t border-slate-700/80 flex items-center justify-between text-[10px] text-slate-400'>
            <span>{t('previewEmailLabel')}</span>
            <span className='font-mono text-slate-500 line-through'>
              n.beridze@freeuni.edu.ge
            </span>
          </div>
        </div>
      </div>

      {/* Supported Georgian Domains Strip */}
      <div className='relative z-10 mt-6 pt-5 border-t border-white/10'>
        <div className='text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2.5'>
          {t('supportedLabel')}
        </div>
        <div className='flex flex-wrap gap-1.5 text-[10px] font-mono text-slate-300'>
          {SUPPORTED_DOMAIN_CHIPS.map((domain) => (
            <span
              key={domain}
              className='px-2 py-1 rounded-md bg-white/5 border border-white/10'
            >
              {domain}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
