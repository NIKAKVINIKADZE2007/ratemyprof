'use client';

import { useTranslations } from 'next-intl';
import type { TeachingLanguage } from '../../types';

interface LanguageBadgeProps {
  language: TeachingLanguage;
}

const LANGUAGE_STYLES: Record<TeachingLanguage, string> = {
  GE: 'bg-red-50 text-brand-crimson border-red-200/70',
  EN: 'bg-blue-50 text-brand-indigo border-blue-200/70',
  Both: 'bg-slate-100 text-slate-700 border-slate-200',
};

const LANGUAGE_KEYS: Record<
  TeachingLanguage,
  'langGe' | 'langEn' | 'langBoth'
> = {
  GE: 'langGe',
  EN: 'langEn',
  Both: 'langBoth',
};

export function LanguageBadge({ language }: LanguageBadgeProps) {
  const t = useTranslations('professors');

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-md border text-[11px] font-bold tracking-wide ${LANGUAGE_STYLES[language]}`}
    >
      {t(LANGUAGE_KEYS[language])}
    </span>
  );
}
