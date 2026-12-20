'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/features/i18/navigation';
import { computeSha256, generateOtpCode } from '../../api';
import type {
  AuthSuccessMode,
  AuthView,
  InfoModalType,
  InitialAuthMode,
  ToastItem,
  ToastTone,
  UniversityDomainInfo,
} from '../../types';

import { SignInForm } from './SignInForm';
import { SignUpForm } from './SignUpForm';

import { VerifyEmailForm } from './VerifyEmailForm';
import { ForgotPasswordForm } from './ForgotPassword';
import { FacultyClaimForm } from './FacultyClaimForm';
import { InfoModal } from './InfoModal';
import { AuthSuccessCard } from '../primitive/AuthSuccessCard';
import { TrustShowcase } from './TrustShowcase';
import { OtpVerificationForm } from './OtpVerificationFrom';
import { AuthToast } from './AuthToast';

interface AuthPortalProps {
  initialMode?: InitialAuthMode;
}

const PRIMARY_TABS: ReadonlyArray<{
  view: 'signin' | 'signup' | 'verify';
  key: 'tabSignIn' | 'tabSignUp' | 'tabVerify';
}> = [
  { view: 'signin', key: 'tabSignIn' },
  { view: 'signup', key: 'tabSignUp' },
  { view: 'verify', key: 'tabVerify' },
];

export function AuthPortal({ initialMode = 'signin' }: AuthPortalProps) {
  const t = useTranslations('authPage');

  const [view, setView] = useState<AuthView>(initialMode);
  const [handle, setHandle] = useState('VakeOwl42');
  const [previewSchool, setPreviewSchool] = useState('FreeUni');

  const [pendingEmail, setPendingEmail] = useState('');
  const [pendingUni, setPendingUni] = useState<UniversityDomainInfo | null>(
    null,
  );
  const [currentHash, setCurrentHash] = useState('');
  const [demoOtp, setDemoOtp] = useState('482915');
  const [successMode, setSuccessMode] = useState<AuthSuccessMode>('signin');

  const [infoModal, setInfoModal] = useState<InfoModalType>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [isDark, setIsDark] = useState(false);

  const toastIdRef = useRef(0);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  function pushToast(message: string, tone: ToastTone = 'success') {
    const id = ++toastIdRef.current;
    setToasts((prev) => [...prev, { id, message, tone }]);

    const timerId = window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3400);
    timersRef.current.push(timerId);
  }

  function handleToggleTheme() {
    const nextDark = document.documentElement.classList.toggle('dark');
    setIsDark(nextDark);
  }

  function handleLaunchOtp(
    email: string,
    uni: UniversityDomainInfo,
    hash: string,
  ) {
    const code = generateOtpCode();
    setPendingEmail(email);
    setPendingUni(uni);
    setPreviewSchool(uni.short);
    setCurrentHash(hash);
    setDemoOtp(code);
    setView('otp');
    pushToast(t('toasts.demoCodeSent', { code }), 'info');
  }

  async function handleSignInSuccess(
    email: string,
    uni: UniversityDomainInfo | null,
  ) {
    const hash = await computeSha256(email.toLowerCase());
    setPendingEmail(email);
    setPendingUni(uni);
    if (uni) setPreviewSchool(uni.short);
    setCurrentHash(hash);
    setSuccessMode('signin');
    setView('success');
    pushToast(t('toasts.signedIn'), 'success');
  }

  async function handleGoogleSuccess() {
    const email = 'demo.student@gmail.com';
    const hash = await computeSha256(email);
    setPendingEmail(email);
    setPendingUni(null);
    setCurrentHash(hash);
    setSuccessMode('signin');
    setView('success');
    pushToast(t('toasts.googleDemo'), 'success');
  }

  function handleBasicSignUpSuccess(email: string, hash: string) {
    setPendingEmail(email);
    setPendingUni(null);
    setCurrentHash(hash);
    setSuccessMode('signup-basic');
    setView('success');
  }

  function handleOtpVerified() {
    setSuccessMode('verified');
    setView('success');
    pushToast(t('toasts.verified'), 'success');
  }

  function handleResendOtp() {
    const nextCode = generateOtpCode();
    setDemoOtp(nextCode);
    pushToast(t('toasts.newDemoCodeSent', { code: nextCode }), 'info');
  }

  async function handleFacultySubmitted(facultyEmail: string) {
    const hash = facultyEmail
      ? await computeSha256(facultyEmail.toLowerCase())
      : '';
    setCurrentHash(hash);
    setSuccessMode('faculty');
    setView('success');
    pushToast(t('toasts.facultySubmitted'), 'success');
  }

  const cleanHandle = handle.trim().replace(/^@+/, '') || 'VakeOwl42';
  const showPrimaryTabs =
    view === 'signin' || view === 'signup' || view === 'verify';
  const showFacultyPrompt =
    view !== 'success' && view !== 'faculty' && view !== 'otp';

  return (
    <div className='w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 lg:py-12'>
      {/* Lightweight Page Toolbar (since global Navbar handles logo & locale) */}
      <div className='flex items-center justify-between mb-5'>
        <Link
          href='/professors'
          className='inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors'
        >
          <svg
            className='w-3.5 h-3.5'
            fill='none'
            stroke='currentColor'
            strokeWidth={2.2}
            viewBox='0 0 24 24'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              d='M10 19l-7-7m0 0l7-7m-7 7h18'
            />
          </svg>
          <span>{t('backToProfessors')}</span>
        </Link>

        <button
          type='button'
          onClick={handleToggleTheme}
          aria-label={t('toggleTheme')}
          className='p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors min-h-[36px] min-w-[36px] flex items-center justify-center'
        >
          {isDark ? (
            <svg
              className='w-4 h-4'
              fill='none'
              stroke='currentColor'
              strokeWidth={2}
              viewBox='0 0 24 24'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                d='M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z'
              />
            </svg>
          ) : (
            <svg
              className='w-4 h-4'
              fill='none'
              stroke='currentColor'
              strokeWidth={2}
              viewBox='0 0 24 24'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                d='M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z'
              />
            </svg>
          )}
        </button>
      </div>

      {/* Split-Screen Layout */}
      <div className='grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch'>
        <TrustShowcase handle={cleanHandle} previewSchool={previewSchool} />

        <section className='lg:col-span-7 order-1 lg:order-2 flex flex-col justify-center'>
          <div className='w-full max-w-xl mx-auto bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-200/60 dark:shadow-black/40 p-5 sm:p-8 transition-colors'>
            {/* Segmented Mode Switcher */}
            {showPrimaryTabs && (
              <div className='grid grid-cols-3 p-1 rounded-2xl bg-slate-100 dark:bg-slate-800 mb-7 gap-1'>
                {PRIMARY_TABS.map((tab) => {
                  const active = view === tab.view;
                  return (
                    <button
                      key={tab.view}
                      type='button'
                      onClick={() => setView(tab.view)}
                      className={`py-2.5 px-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-1 min-h-[42px] ${
                        active
                          ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                          : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {tab.view === 'verify' && (
                        <span className='hidden sm:inline'>✓</span>
                      )}
                      <span>{t(tab.key)}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {view === 'signin' && (
              <SignInForm
                onSwitchView={setView}
                onSuccess={handleSignInSuccess}
                onGoogleSuccess={handleGoogleSuccess}
              />
            )}

            {view === 'signup' && (
              <SignUpForm
                handle={handle}
                onHandleChange={setHandle}
                onDetectedSchoolChange={(school) => {
                  if (school) setPreviewSchool(school);
                }}
                onSwitchView={setView}
                onOpenModal={setInfoModal}
                onLaunchOtp={handleLaunchOtp}
                onBasicSuccess={handleBasicSignUpSuccess}
              />
            )}

            {view === 'verify' && (
              <VerifyEmailForm
                initialEmail={pendingEmail}
                onDetectedSchoolChange={(school) => {
                  if (school) setPreviewSchool(school);
                }}
                onOpenModal={setInfoModal}
                onLaunchOtp={handleLaunchOtp}
              />
            )}

            {view === 'otp' && (
              <OtpVerificationForm
                targetEmail={pendingEmail}
                demoOtp={demoOtp}
                onChangeEmail={() => setView('verify')}
                onVerified={handleOtpVerified}
                onResendOtp={handleResendOtp}
              />
            )}

            {view === 'forgot' && (
              <ForgotPasswordForm
                onBack={() => setView('signin')}
                onSent={() => pushToast(t('toasts.resetSent'), 'success')}
              />
            )}

            {view === 'faculty' && (
              <FacultyClaimForm
                onBack={() => setView('signin')}
                onSubmitted={handleFacultySubmitted}
              />
            )}

            {view === 'success' && (
              <AuthSuccessCard
                mode={successMode}
                handle={cleanHandle}
                uni={pendingUni}
                hash={currentHash}
                onCopyNotify={pushToast}
                onTestAnother={() => setView('verify')}
              />
            )}

            {showFacultyPrompt && (
              <div className='mt-7 pt-5 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs'>
                <span className='text-slate-500 dark:text-slate-400'>
                  {t('profQuestion')}
                </span>
                <button
                  type='button'
                  onClick={() => setView('faculty')}
                  className='font-bold text-slate-800 dark:text-slate-200 hover:text-rose-600 dark:hover:text-rose-400 transition-colors'
                >
                  {t('profLink')}
                </button>
              </div>
            )}
          </div>
        </section>
      </div>

      <InfoModal type={infoModal} onClose={() => setInfoModal(null)} />
      <AuthToast toasts={toasts} />
    </div>
  );
}
