export type AuthView =
  | 'signin'
  | 'signup'
  | 'verify'
  | 'otp'
  | 'forgot'
  | 'success'
  | 'faculty';

export type InitialAuthMode =
  | 'signin'
  | 'signup'
  | 'verify'
  | 'forgot'
  | 'faculty';

export type AuthSuccessMode =
  | 'verified'
  | 'faculty'
  | 'signup-basic'
  | 'signin';

export type InfoModalType = 'privacy' | 'guidelines' | null;

export type ToastTone = 'success' | 'error' | 'info';

export interface ToastItem {
  id: number;
  message: string;
  tone: ToastTone;
}

export interface UniversityDomainInfo {
  short: string;
  nameEn: string;
  nameKa: string;
}

export type DomainDetectionResult =
  | (UniversityDomainInfo & {
      domain: string;
      verifiedEligible: true;
      personal?: false;
    })
  | {
      domain: string;
      verifiedEligible: false;
      personal: true;
    };
