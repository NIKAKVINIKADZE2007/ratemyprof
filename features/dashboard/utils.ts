import type {
  CampusMetricKey,
  CampusMetrics,
  Locale,
  PriorityLevel,
  University,
} from './types';

export const METRIC_LEFT: CampusMetricKey[] = [
  'reputation',
  'location',
  'opportunities',
  'facilities',
  'internet',
  'admin',
];

export const METRIC_RIGHT: CampusMetricKey[] = [
  'food',
  'clubs',
  'social',
  'happiness',
  'safety',
];

export const ALL_METRICS: CampusMetricKey[] = [...METRIC_LEFT, ...METRIC_RIGHT];

export const PRIORITY_ORDER: PriorityLevel[] = ['top', 'spring', 'backup'];

export const SETTINGS_ROUTE = '/settings'; // Adjust to match your app route

export function getNextPriority(current: PriorityLevel): PriorityLevel {
  const index = PRIORITY_ORDER.indexOf(current);
  return PRIORITY_ORDER[(index + 1) % PRIORITY_ORDER.length];
}

export function computeCampusOverall(metrics: CampusMetrics): number {
  const total = ALL_METRICS.reduce((sum, key) => sum + metrics[key], 0);
  return Number((total / ALL_METRICS.length).toFixed(1));
}

export function getScoreBoxClass(score: number): string {
  if (score >= 4.0)
    return 'bg-emerald-100 text-emerald-900 border border-emerald-200';
  if (score >= 3.0)
    return 'bg-amber-100 text-amber-900 border border-amber-200';
  return 'bg-rose-100 text-rose-900 border border-rose-200';
}

export function getSegmentColor(value: number): string {
  if (value >= 4) return 'bg-emerald-400';
  if (value >= 3) return 'bg-amber-300';
  return 'bg-rose-400';
}

export function getDifficultyBarColor(difficulty: number): string {
  if (difficulty >= 4) return 'bg-rose-400';
  if (difficulty >= 3) return 'bg-amber-400';
  return 'bg-emerald-400';
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] || 'N') + (parts[1]?.[0] || '')).toUpperCase();
}

const MONTHS_EN = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];
const MONTHS_KA = [
  'იან',
  'თებ',
  'მარ',
  'აპრ',
  'მაი',
  'ივნ',
  'ივლ',
  'აგვ',
  'სექ',
  'ოქტ',
  'ნოე',
  'დეკ',
];

// Fixed month lookup avoids SSR/client Intl hydration mismatches
export function formatReviewDate(isoDate: string, locale: Locale): string {
  const [year, month, day] = isoDate.split('-').map(Number);
  const monthIndex = (month ?? 1) - 1;

  if (locale === 'ka') {
    return `${day} ${MONTHS_KA[monthIndex] ?? ''}, ${year}`;
  }
  return `${MONTHS_EN[monthIndex] ?? ''} ${String(day).padStart(2, '0')}, ${year}`;
}

export function getUniversityBySlug(
  slug: string,
  universities: University[],
): University {
  return universities.find((u) => u.slug === slug) ?? universities[0];
}
