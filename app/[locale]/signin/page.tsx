import { SignInForm } from '@/features/signin/components/composite/SignInForm';
import React from 'react';

export default function page() {
  return (
    <main className='relative isolate flex min-h-[calc(100svh-4rem)] items-center justify-center overflow-hidden bg-slate-50 px-4 py-12 sm:px-6'>
      <div
        aria-hidden='true'
        className='pointer-events-none absolute inset-0 -z-10 overflow-hidden'
      >
        <div className='absolute -left-32 top-10 h-72 w-72 rounded-full bg-rose-200/40 blur-3xl' />
        <div className='absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-indigo-200/40 blur-3xl' />
      </div>
      <div className='w-full max-w-md rounded-3xl border border-slate-200/80 bg-white/95 p-6 shadow-xl shadow-slate-200/60 backdrop-blur sm:p-9'>
        <SignInForm />
      </div>
    </main>
  );
}
