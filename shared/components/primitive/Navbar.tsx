'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/features/i18/navigation';

import { NavTab } from '../primitive/NavTab';
import { AuthModal, type AuthModalMode } from './AuthModal';
import { LocaleSwitcher } from '@/features/i18/localSwitcher/LocalSwitcher';

const NAV_ITEMS = [
  { href: '/', key: 'home' },
  { href: '/universities', key: 'universities' },
  { href: '/professors', key: 'professors' },
  { href: '/rate', key: 'rate' },
] as const;

export function Navbar() {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthModalMode>(null);

  function isActive(href: string) {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  function openAuth(mode: Exclude<AuthModalMode, null>) {
    setMobileOpen(false);
    setAuthMode(mode);
  }

  return (
    <>
      <header className='sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-surface-border'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex items-center justify-between h-16 gap-4'>
            {/* Logo */}
            <Link
              href='/'
              onClick={() => setMobileOpen(false)}
              className='flex items-center gap-2.5 group focus:outline-none shrink-0'
            >
              <div className='w-9 h-9 rounded-xl bg-brand-crimson flex items-center justify-center shadow-sm group-hover:bg-brand-crimson-dark transition-colors'>
                <svg
                  className='w-5 h-5 text-white'
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth={2}
                  strokeLinecap='round'
                  strokeLinejoin='round'
                >
                  <path d='M22 10v6M2 10l10-5 10 5-10 5z' />
                  <path d='M6 12v5c3 3 9 3 12 0v-5' />
                </svg>
              </div>
              <div className='flex flex-col text-left'>
                <span className='text-lg font-extrabold tracking-tight text-slate-900 leading-none'>
                  ProfRating<span className='text-brand-crimson'>.ge</span>
                </span>
                <span className='text-[10px] font-semibold text-slate-500 tracking-wide uppercase mt-0.5'>
                  {t('brandSub')}
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Tabs */}
            <nav className='hidden md:flex items-center gap-1 bg-slate-100/80 p-1 rounded-xl border border-slate-200/70'>
              {NAV_ITEMS.map((item) => (
                <NavTab
                  key={item.href}
                  href={item.href}
                  label={t(item.key)}
                  active={isActive(item.href)}
                />
              ))}
            </nav>

            {/* Right Controls */}
            <div className='flex items-center gap-2 sm:gap-3'>
              <LocaleSwitcher />

              <button
                type='button'
                onClick={() => openAuth('login')}
                className='hidden sm:inline-flex px-3.5 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100 transition-colors'
              >
                {t('login')}
              </button>

              <button
                type='button'
                onClick={() => openAuth('signup')}
                className='hidden sm:inline-flex px-4 py-2 rounded-xl text-sm font-semibold text-white bg-brand-indigo hover:bg-blue-900 transition-colors shadow-sm'
              >
                {t('signup')}
              </button>

              {/* Mobile Menu Button */}
              <button
                type='button'
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-label={t('toggleMenu')}
                className='md:hidden p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors'
              >
                {mobileOpen ? (
                  <svg
                    className='w-5 h-5'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth={2}
                    viewBox='0 0 24 24'
                  >
                    <path d='M18 6 6 18M6 6l12 12' />
                  </svg>
                ) : (
                  <svg
                    className='w-5 h-5'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth={2}
                    viewBox='0 0 24 24'
                  >
                    <path d='M4 6h16M4 12h16M4 18h16' />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className='md:hidden border-t border-surface-border bg-white'>
            <div className='max-w-7xl mx-auto px-4 py-3 space-y-3'>
              <nav className='flex flex-col gap-1 bg-slate-100/80 p-1.5 rounded-xl border border-slate-200/70'>
                {NAV_ITEMS.map((item) => (
                  <NavTab
                    key={item.href}
                    href={item.href}
                    label={t(item.key)}
                    active={isActive(item.href)}
                    onClick={() => setMobileOpen(false)}
                    className='w-full py-2'
                  />
                ))}
              </nav>

              <div className='grid grid-cols-2 gap-2 sm:hidden'>
                <button
                  type='button'
                  onClick={() => openAuth('login')}
                  className='py-2.5 rounded-xl text-sm font-semibold text-slate-700 border border-slate-200 hover:bg-slate-50 transition-colors'
                >
                  {t('login')}
                </button>
                <button
                  type='button'
                  onClick={() => openAuth('signup')}
                  className='py-2.5 rounded-xl text-sm font-semibold text-white bg-brand-indigo hover:bg-blue-900 transition-colors shadow-sm'
                >
                  {t('signup')}
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      <AuthModal mode={authMode} onClose={() => setAuthMode(null)} />
    </>
  );
}
