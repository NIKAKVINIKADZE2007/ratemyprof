'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { GraduationCap, Menu, Plus, X } from 'lucide-react';
import { useLocale } from '../lib/locale-context';
import { LanguageToggle } from './LanguageToggle';

const NAV_COPY = {
  en: {
    universities: 'Universities',
    professors: 'Professors',
    addProf: 'Add Professor',
    login: 'Log in',
  },
  ka: {
    universities: 'უნივერსიტეტები',
    professors: 'ლექტორები',
    addProf: 'ლექტორის დამატება',
    login: 'შესვლა',
  },
} as const;

export function Navbar() {
  const { locale } = useLocale();
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const t = NAV_COPY[locale];

  const links = [
    { href: '/universities', label: t.universities },
    { href: '/professors', label: t.professors },
  ];

  return (
    <header className='sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur'>
      <div className='mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6'>
        <Link
          href='/'
          className='flex shrink-0 items-center gap-2.5'
          onClick={() => setDrawerOpen(false)}
        >
          <span className='flex h-9 w-9 items-center justify-center rounded-xl bg-crimson text-white shadow-sm'>
            <GraduationCap className='h-5 w-5' />
          </span>
          <span className='text-lg font-extrabold tracking-tight text-slate-900'>
            ProfRating<span className='text-crimson'>.ge</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className='hidden items-center gap-6 md:flex'>
          {links.map((link) => {
            const active = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-semibold transition ${
                  active
                    ? 'text-indigo-brand'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className='hidden items-center gap-2.5 md:flex'>
          <LanguageToggle />
          <Link
            href='/professors/new'
            className='inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 transition hover:bg-slate-50'
          >
            <Plus className='h-3.5 w-3.5' />
            {t.addProf}
          </Link>
          <Link
            href='/login'
            className='rounded-xl bg-crimson px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-crimson-dark'
          >
            {t.login}
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className='flex items-center gap-2 md:hidden'>
          <LanguageToggle />
          <button
            type='button'
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={drawerOpen}
            className='inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-700'
          >
            {drawerOpen ? (
              <X className='h-5 w-5' />
            ) : (
              <Menu className='h-5 w-5' />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div className='border-t border-slate-200 bg-white px-4 py-4 md:hidden'>
          <nav className='flex flex-col gap-1'>
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setDrawerOpen(false)}
                className='rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100'
              >
                {link.label}
              </Link>
            ))}
            <Link
              href='/professors/new'
              onClick={() => setDrawerOpen(false)}
              className='rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100'
            >
              {t.addProf}
            </Link>
            <Link
              href='/login'
              onClick={() => setDrawerOpen(false)}
              className='mt-2 rounded-xl bg-crimson px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-crimson-dark'
            >
              {t.login}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
