'use client';

import Link from 'next/link';
import { GraduationCap } from 'lucide-react';
import { useLocale } from '../lib/locale-context';

const FOOTER_COPY = {
  en: {
    tagline: 'Anonymous student reviews for universities across Georgia.',
    explore: 'Explore',
    legal: 'Trust & Legal',
    universities: 'Universities',
    professors: 'Professors',
    addProf: 'Add a Professor',
    guidelines: 'Review Guidelines',
    privacy: 'Privacy Policy',
    terms: 'Terms of Use',
    about: 'About & Contact',
  },
  ka: {
    tagline: 'ანონიმური სტუდენტური შეფასებები საქართველოს უნივერსიტეტებისთვის.',
    explore: 'ნავიგაცია',
    legal: 'წესები და კონფიდენციალურობა',
    universities: 'უნივერსიტეტები',
    professors: 'ლექტორები',
    addProf: 'ლექტორის დამატება',
    guidelines: 'შეფასების წესები',
    privacy: 'კონფიდენციალურობის პოლიტიკა',
    terms: 'გამოყენების პირობები',
    about: 'ჩვენს შესახებ',
  },
} as const;

export function Footer() {
  const { locale } = useLocale();
  const t = FOOTER_COPY[locale];

  return (
    <footer className='border-t border-slate-200 bg-white'>
      <div className='mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3 sm:px-6'>
        <div>
          <Link href='/' className='inline-flex items-center gap-2'>
            <span className='flex h-8 w-8 items-center justify-center rounded-lg bg-crimson text-white'>
              <GraduationCap className='h-4 w-4' />
            </span>
            <span className='text-base font-extrabold text-slate-900'>
              ProfRating<span className='text-crimson'>.ge</span>
            </span>
          </Link>
          <p className='mt-3 max-w-xs text-sm text-slate-500'>{t.tagline}</p>
        </div>

        <div>
          <h3 className='text-xs font-bold uppercase tracking-wider text-slate-900'>
            {t.explore}
          </h3>
          <ul className='mt-3 space-y-2 text-sm text-slate-600'>
            <li>
              <Link href='/universities' className='hover:text-slate-900'>
                {t.universities}
              </Link>
            </li>
            <li>
              <Link href='/professors' className='hover:text-slate-900'>
                {t.professors}
              </Link>
            </li>
            <li>
              <Link href='/professors/new' className='hover:text-slate-900'>
                {t.addProf}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className='text-xs font-bold uppercase tracking-wider text-slate-900'>
            {t.legal}
          </h3>
          <ul className='mt-3 space-y-2 text-sm text-slate-600'>
            <li>
              <Link href='/guidelines' className='hover:text-slate-900'>
                {t.guidelines}
              </Link>
            </li>
            <li>
              <Link href='/privacy' className='hover:text-slate-900'>
                {t.privacy}
              </Link>
            </li>
            <li>
              <Link href='/terms' className='hover:text-slate-900'>
                {t.terms}
              </Link>
            </li>
            <li>
              <Link href='/about' className='hover:text-slate-900'>
                {t.about}
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className='border-t border-slate-100 py-4 text-center text-xs text-slate-400'>
        © {new Date().getFullYear()} ProfRating.ge
      </div>
    </footer>
  );
}
