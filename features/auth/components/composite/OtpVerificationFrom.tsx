'use client';

import { useEffect, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { otpSchema, type AuthErrorKey, type OtpValues } from '../../schema';

interface OtpVerificationFormProps {
  targetEmail: string;
  demoOtp: string;
  onChangeEmail: () => void;
  onVerified: () => void;
  onResendOtp: () => void;
}

export function OtpVerificationForm({
  targetEmail,
  demoOtp,
  onChangeEmail,
  onVerified,
  onResendOtp,
}: OtpVerificationFormProps) {
  const t = useTranslations('authPage');
  const [secondsLeft, setSecondsLeft] = useState(45);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  const {
    control,
    setValue,
    setError,
    clearErrors,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<OtpValues>({
    resolver: zodResolver(otpSchema),
    defaultValues: { code: '' },
  });

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (secondsLeft <= 0) return;

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [secondsLeft]);

  function onSubmit(data: OtpValues) {
    if (data.code !== demoOtp) {
      setError('code', { type: 'manual', message: 'errors.otpMismatch' });
      return;
    }

    onVerified();
  }

  function handleAutoFill() {
    setValue('code', demoOtp, { shouldValidate: true, shouldDirty: true });
    clearErrors('code');
    inputRefs.current[5]?.focus();
  }

  function handleResendClick() {
    setSecondsLeft(45);
    clearErrors('code');
    onResendOtp();
  }

  return (
    <div className='animate-fade-in'>
      <button
        type='button'
        onClick={onChangeEmail}
        className='inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white mb-4 transition-colors'
      >
        ← <span>{t('btnChangeEmail')}</span>
      </button>

      <div className='mb-5'>
        <h2 className='text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white'>
          {t('otpTitle')}
        </h2>
        <p className='text-sm text-slate-500 dark:text-slate-400 mt-1'>
          {t('otpSentTo')}{' '}
          <strong className='text-slate-900 dark:text-white font-bold break-all'>
            {targetEmail}
          </strong>
        </p>
      </div>

      {/* Prototype Demo Code Banner */}
      <div className='mb-5 p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/70 flex flex-wrap items-center justify-between gap-2 text-xs'>
        <div className='text-amber-800 dark:text-amber-300 font-medium'>
          <span>{t('otpDemoLabel')}</span>{' '}
          <strong className='font-mono font-extrabold text-sm tracking-widest'>
            {demoOtp}
          </strong>
        </div>
        <button
          type='button'
          onClick={handleAutoFill}
          className='px-2.5 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold text-[11px] transition-colors'
        >
          {t('otpAutoFill')}
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className='space-y-5' noValidate>
        <Controller
          control={control}
          name='code'
          render={({ field }) => {
            const digits = Array.from({ length: 6 }, (_, i) => {
              const ch = field.value[i];
              return ch && ch !== ' ' ? ch : '';
            });

            function commitDigits(next: string[]) {
              field.onChange(next.map((ch) => ch || ' ').join(''));
              if (errors.code) clearErrors('code');
            }

            return (
              <div className='grid grid-cols-6 gap-2 sm:gap-3' dir='ltr'>
                {digits.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => {
                      inputRefs.current[index] = el;
                    }}
                    type='text'
                    inputMode='numeric'
                    maxLength={1}
                    value={digit}
                    aria-invalid={Boolean(errors.code)}
                    aria-label={t('otpDigitAria', { digit: index + 1 })}
                    onChange={(e) => {
                      const cleaned = e.target.value
                        .replace(/\D/g, '')
                        .slice(-1);
                      const next = [...digits];
                      next[index] = cleaned;
                      commitDigits(next);
                      if (cleaned && index < 5) {
                        inputRefs.current[index + 1]?.focus();
                      }
                    }}
                    onKeyDown={(e) => {
                      if (
                        e.key === 'Backspace' &&
                        !digits[index] &&
                        index > 0
                      ) {
                        inputRefs.current[index - 1]?.focus();
                      }
                    }}
                    onPaste={(e) => {
                      e.preventDefault();
                      const pasted = e.clipboardData
                        .getData('text')
                        .replace(/\D/g, '')
                        .slice(0, 6);
                      if (!pasted) return;
                      const next = Array.from(
                        { length: 6 },
                        (_, i) => pasted[i] ?? '',
                      );
                      commitDigits(next);
                      inputRefs.current[Math.min(pasted.length, 5)]?.focus();
                    }}
                    className='w-full h-12 sm:h-14 text-center text-xl font-extrabold rounded-xl bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:border-emerald-500 focus:bg-white dark:focus:bg-slate-900 focus:outline-none transition-all'
                  />
                ))}
              </div>
            );
          }}
        />

        {errors.code?.message && (
          <p className='text-center text-xs font-semibold text-rose-600 dark:text-rose-400'>
            {t(errors.code.message as AuthErrorKey)}
          </p>
        )}

        <button
          type='submit'
          disabled={isSubmitting}
          className='w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-sm font-bold shadow-md shadow-emerald-600/20 transition-all min-h-[48px]'
        >
          {t('btnConfirmOtp')}
        </button>
      </form>

      <div className='mt-5 text-center text-xs text-slate-500 dark:text-slate-400'>
        {t('otpDidntGet')}{' '}
        <button
          type='button'
          onClick={handleResendClick}
          disabled={secondsLeft > 0}
          className='font-bold disabled:text-slate-400 disabled:cursor-not-allowed enabled:text-rose-600 dark:enabled:text-rose-400 enabled:hover:underline'
        >
          {secondsLeft > 0
            ? t('otpResendIn', { seconds: secondsLeft })
            : t('otpResend')}
        </button>
      </div>
    </div>
  );
}
