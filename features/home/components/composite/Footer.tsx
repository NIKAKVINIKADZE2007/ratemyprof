import { Suspense } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/features/i18/navigation';
import { LocaleSwitcher } from '@/features/i18/localSwitcher/LocalSwitcher';

export function Footer() {
  const t = useTranslations('footer');

  return (
    <footer className='bg-white border-t border-surface-border mt-12'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12'>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>
          <div>
            <div className='flex items-center gap-2 mb-3'>
              <div className='w-8 h-8 rounded-lg bg-brand-crimson flex items-center justify-center'>
                <svg
                  className='w-4 h-4 text-white'
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth={2.2}
                >
                  <path d='M22 10v6M2 10l10-5 10 5-10 5z' />
                  <path d='M6 12v5c3 3 9 3 12 0v-5' />
                </svg>
              </div>
              <span className='text-base font-extrabold text-slate-900'>
                ProfRating<span className='text-brand-crimson'>.ge</span>
              </span>
            </div>
            <p className='text-xs text-slate-500 leading-relaxed'>
              {t('tagline')}
            </p>
          </div>

          <div>
            <h4 className='text-xs font-extrabold text-slate-900 uppercase tracking-wider mb-3'>
              {t('platform')}
            </h4>
            <ul className='space-y-2 text-sm text-slate-600'>
              <li>
                <Link href='/' className='hover:text-brand-crimson'>
                  {t('home')}
                </Link>
              </li>
              <li>
                <Link href='/universities' className='hover:text-brand-crimson'>
                  {t('universities')}
                </Link>
              </li>
              <li>
                <Link href='/professors' className='hover:text-brand-crimson'>
                  {t('professors')}
                </Link>
              </li>
              <li>
                <Link href='/rate' className='hover:text-brand-crimson'>
                  {t('rate')}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className='text-xs font-extrabold text-slate-900 uppercase tracking-wider mb-3'>
              {t('guidelines')}
            </h4>
            <ul className='space-y-2 text-sm text-slate-600'>
              <li>
                <span className='text-slate-500'>{t('reviewGuidelines')}</span>
              </li>
              <li>
                <span className='text-slate-500'>{t('privacy')}</span>
              </li>
              <li>
                <span className='text-slate-500'>{t('terms')}</span>
              </li>
              <li>
                <span className='text-slate-500'>{t('contact')}</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className='text-xs font-extrabold text-slate-900 uppercase tracking-wider mb-3'>
              {t('languages')}
            </h4>
            <p className='text-xs text-slate-500 mb-3'>{t('languagesDesc')}</p>
            <Suspense fallback={null}>
              <LocaleSwitcher />
            </Suspense>
          </div>
        </div>

        <div className='mt-10 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500'>
          <span>{t('copyright')}</span>
          <span className='font-semibold text-slate-700'>{t('builtFor')}</span>
        </div>
      </div>
    </footer>
  );
}
