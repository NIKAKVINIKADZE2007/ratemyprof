'use client';

import { useLocale } from 'next-intl';
import { AppLocale } from '../routing';
import { usePathname, useRouter } from '../navigation';

export function LocaleSwitcher() {
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();
  const router = useRouter();

  function switchLocale(nextLocale: AppLocale) {
    if (nextLocale === locale) return;
    router.replace(pathname, { locale: nextLocale });
  }

  return (
    <div className='inline-flex items-center rounded-xl border border-slate-200 bg-slate-50 p-0.5 text-xs font-bold'>
      <button
        type='button'
        onClick={() => switchLocale('en')}
        className={`px-2.5 py-1.5 rounded-lg transition-all ${
          locale === 'en'
            ? 'bg-white text-slate-900 shadow-sm'
            : 'text-slate-500 hover:text-slate-900'
        }`}
      >
        EN
      </button>
      <button
        type='button'
        onClick={() => switchLocale('ka')}
        className={`px-2.5 py-1.5 rounded-lg transition-all ${
          locale === 'ka'
            ? 'bg-white text-slate-900 shadow-sm'
            : 'text-slate-500 hover:text-slate-900'
        }`}
      >
        ქართ
      </button>
    </div>
  );
}
