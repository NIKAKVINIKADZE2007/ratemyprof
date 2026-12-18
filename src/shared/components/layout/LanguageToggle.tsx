'use client';

import { Globe } from 'lucide-react';
import { useLocale } from '../lib/locale-context';

export function LanguageToggle() {
  const { locale, toggleLocale } = useLocale();

  const isEnglish = locale === 'en';
  const label = isEnglish ? 'ქართ' : 'EN';

  return (
    <button
      type='button'
      onClick={toggleLocale}
      aria-label={
        isEnglish ? 'Switch language to Georgian' : 'Switch language to English'
      }
      className='inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50'
    >
      <Globe className='h-3.5 w-3.5 text-indigo-brand' />
      <span>{label}</span>
    </button>
  );
}
