'use client';

import { forwardRef, useState } from 'react';
import { useTranslations } from 'next-intl';

type PasswordInputProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  'type'
>;

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  function PasswordInput({ className, ...props }, ref) {
    const t = useTranslations('authPage');
    const [visible, setVisible] = useState(false);

    return (
      <div className='relative'>
        <input
          {...props}
          ref={ref}
          type={visible ? 'text' : 'password'}
          className={
            className ??
            'w-full pl-3.5 pr-11 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-500 transition-shadow'
          }
        />
        <button
          type='button'
          onClick={() => setVisible((prev) => !prev)}
          aria-label={t('togglePasswordAria')}
          aria-pressed={visible}
          className={`absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg transition-colors ${
            visible
              ? 'text-rose-600 dark:text-rose-400'
              : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
          }`}
        >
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
              d='M15 12a3 3 0 11-6 0 3 3 0 016 0z'
            />
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              d='M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z'
            />
          </svg>
        </button>
      </div>
    );
  },
);
