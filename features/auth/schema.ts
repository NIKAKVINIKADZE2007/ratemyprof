import * as z from 'zod';
import { detectUniversity } from './api';

export type AuthErrorKey =
  | 'errors.invalidEmail'
  | 'errors.signinPassMin'
  | 'errors.signupPassMin'
  | 'errors.acceptTerms'
  | 'errors.requireUniDomain'
  | 'errors.otpIncomplete'
  | 'errors.otpMismatch'
  | 'errors.handleRequired'
  | 'errors.facultyNameRequired'
  | 'errors.invalidUrl';

export const emailField = z
  .string()
  .trim()
  .pipe(z.email({ error: 'errors.invalidEmail' }));

const optionalUrlField = z
  .string()
  .trim()
  .pipe(z.union([z.literal(''), z.url({ error: 'errors.invalidUrl' })]));

export const verifyEmailSchema = z.object({
  email: emailField.refine(
    (value) => Boolean(detectUniversity(value)?.verifiedEligible),
    { error: 'errors.requireUniDomain' },
  ),
});

export const otpSchema = z.object({
  code: z.string().regex(/^\d{6}$/, { error: 'errors.otpIncomplete' }),
});

export const forgotPasswordSchema = z.object({
  email: emailField,
});

export const facultyClaimSchema = z.object({
  name: z.string().trim().min(2, { error: 'errors.facultyNameRequired' }),
  email: emailField,
  directoryUrl: optionalUrlField,
});

export type VerifyEmailValues = z.infer<typeof verifyEmailSchema>;
export type OtpValues = z.infer<typeof otpSchema>;
export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;
export type FacultyClaimValues = z.infer<typeof facultyClaimSchema>;
