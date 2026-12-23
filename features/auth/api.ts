import type { DomainDetectionResult, UniversityDomainInfo } from './types';

export const UNI_DOMAINS: Record<string, UniversityDomainInfo> = {
  'tsu.ge': {
    short: 'TSU',
    nameEn: 'Tbilisi State University',
    nameKa: 'თბილისის სახელმწიფო უნივერსიტეტი',
  },
  'freeuni.edu.ge': {
    short: 'FreeUni',
    nameEn: 'Free University of Tbilisi',
    nameKa: 'თავისუფალი უნივერსიტეტი',
  },
  'agruni.edu.ge': {
    short: 'AgrUni',
    nameEn: 'Agricultural University of Georgia',
    nameKa: 'საქართველოს აგრარული უნივერსიტეტი',
  },
  'iliauni.edu.ge': {
    short: 'Iliauni',
    nameEn: 'Ilia State University',
    nameKa: 'ილიას სახელმწიფო უნივერსიტეტი',
  },
  'kiu.edu.ge': {
    short: 'KIU',
    nameEn: 'Kutaisi International University',
    nameKa: 'ქუთაისის საერთაშორისო უნივერსიტეტი',
  },
  'btu.edu.ge': {
    short: 'BTU',
    nameEn: 'Business & Technology University',
    nameKa: 'ბიზნესისა და ტექნოლოგიების უნივერსიტეტი',
  },
  'cu.edu.ge': {
    short: 'CU',
    nameEn: 'Caucasus University',
    nameKa: 'კავკასიის უნივერსიტეტი',
  },
  'gtu.ge': {
    short: 'GTU',
    nameEn: 'Georgian Technical University',
    nameKa: 'საქართველოს ტექნიკური უნივერსიტეტი',
  },
  'tsmu.edu': {
    short: 'TSMU',
    nameEn: 'Tbilisi State Medical University',
    nameKa: 'თბილისის სახელმწიფო სამედიცინო უნივერსიტეტი',
  },
  'ug.edu.ge': {
    short: 'UG',
    nameEn: 'University of Georgia',
    nameKa: 'საქართველოს უნივერსიტეტი',
  },
  'ibsu.edu.ge': {
    short: 'IBSU',
    nameEn: 'International Black Sea University',
    nameKa: 'შავი ზღვის საერთაშორისო უნივერსიტეტი',
  },
  'gau.edu.ge': {
    short: 'GAU',
    nameEn: 'Georgian American University',
    nameKa: 'ქართულ-ამერიკული უნივერსიტეტი',
  },
  'bsu.edu.ge': {
    short: 'BSU',
    nameEn: 'Batumi Shota Rustaveli State Univ.',
    nameKa: 'ბათუმის სახელმწიფო უნივერსიტეტი',
  },
  'sangu.edu.ge': {
    short: 'SANGU',
    nameEn: 'St. Andrew the First-Called Univ.',
    nameKa: 'საქართველოს საპატრიარქოს წმ. ანდრია პირველწოდებულის უნ.',
  },
  'newvision.ge': {
    short: 'NVU',
    nameEn: 'New Vision University',
    nameKa: 'ნიუ ვიჟენ უნივერსიტეტი',
  },
  'alte.edu.ge': {
    short: 'ALTE',
    nameEn: 'Alte University',
    nameKa: 'ალტე უნივერსიტეტი',
  },
};

export const SUPPORTED_DOMAIN_CHIPS = [
  '@tsu.ge',
  '@freeuni.edu.ge',
  '@iliauni.edu.ge',
  '@kiu.edu.ge',
  '@btu.edu.ge',
  '@cu.edu.ge',
  '@tsmu.edu',
  '@gtu.ge',
] as const;

export const QUICK_DEMO_EMAILS = [
  'student@tsu.ge',
  'student@freeuni.edu.ge',
  'student@iliauni.edu.ge',
  'student@kiu.edu.ge',
  'student@btu.edu.ge',
] as const;

const HANDLE_PREFIXES = [
  'Vake',
  'Vera',
  'Saburtalo',
  'Sololaki',
  'Tbilisi',
  'Kutaisi',
  'Batumi',
  'Khinkali',
  'Svaneti',
  'Mtatsminda',
  'Marjanishvili',
] as const;

const HANDLE_NOUNS = [
  'Owl',
  'Coder',
  'Scholar',
  'Reader',
  'Fox',
  'Math',
  'Dev',
  'Coffee',
  'Hawk',
  'Notes',
  'Student',
] as const;

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function generateRandomHandle(): string {
  const prefix =
    HANDLE_PREFIXES[Math.floor(Math.random() * HANDLE_PREFIXES.length)];
  const noun = HANDLE_NOUNS[Math.floor(Math.random() * HANDLE_NOUNS.length)];
  const num = Math.floor(10 + Math.random() * 89);
  return `${prefix}${noun}${num}`;
}

export function generateOtpCode(): string {
  return String(Math.floor(100000 + Math.random() * 900000));
}

export function detectUniversity(email: string): DomainDetectionResult | null {
  if (!email || !email.includes('@')) return null;
  const domain = email.split('@')[1]?.trim().toLowerCase();
  if (!domain) return null;

  for (const [suffix, info] of Object.entries(UNI_DOMAINS)) {
    if (domain === suffix || domain.endsWith(`.${suffix}`)) {
      return { ...info, domain: suffix, verifiedEligible: true };
    }
  }

  if (domain.endsWith('.edu.ge')) {
    const prefix =
      domain.replace('.edu.ge', '').split('.').pop()?.toUpperCase() || 'EDU';
    return {
      short: prefix,
      nameEn: `${prefix} Academic Institution`,
      nameKa: `${prefix} უმაღლესი სასწავლებელი`,
      domain,
      verifiedEligible: true,
    };
  }

  return { personal: true, domain, verifiedEligible: false };
}

export async function computeSha256(message: string): Promise<string> {
  try {
    if (typeof window !== 'undefined' && window.crypto?.subtle) {
      const encoder = new TextEncoder();
      const data = encoder.encode(`lector.ge::salt::${message}`);
      const buffer = await window.crypto.subtle.digest('SHA-256', data);
      return Array.from(new Uint8Array(buffer))
        .map((byte) => byte.toString(16).padStart(2, '0'))
        .join('');
    }
  } catch {
    // Deterministic fallback below when Web Crypto is unavailable
  }

  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < message.length; i++) {
    const ch = message.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  const part = (n: number) => (n >>> 0).toString(16).padStart(8, '0');
  return (part(h1) + part(h2) + part(h1 ^ h2) + part(h2 + h1)).repeat(2);
}
