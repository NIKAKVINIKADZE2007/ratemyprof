export type LocaleCode = 'en' | 'ka';

export interface LocalizedText {
  en: string;
  ka: string;
}

export type MetricKey =
  | 'reputation'
  | 'location'
  | 'opportunities'
  | 'facilities'
  | 'internet'
  | 'admin'
  | 'food'
  | 'clubs'
  | 'social'
  | 'happiness'
  | 'safety';

export type MetricScores = Record<MetricKey, number>;

export type UniversityType = 'public' | 'private';

export type ProfSortKey = 'rating' | 'reviews';

export type ReviewSortKey = 'newest' | 'highest' | 'lowest' | 'helpful';

export type VoteDirection = 'up' | 'down';

export type ReportReason =
  | 'spam'
  | 'offensive'
  | 'wrongSchool'
  | 'personalInfo';

export interface Faculty {
  id: string;
  name: LocalizedText;
  professorCount: number;
  avgRating: number;
}

export interface ProfessorSummary {
  slug: string;
  name: LocalizedText;
  facultyId: string;
  department: LocalizedText;
  tag: LocalizedText;
  rating: number;
  difficulty: number;
  wouldTakeAgain: number;
  reviewCount: number;
}

export interface CampusReview {
  id: string;
  date: string;
  facultyId: string | null;
  comment: LocalizedText;
  metrics: MetricScores;
  helpful: number;
  notHelpful: number;
}

export interface University {
  slug: string;
  shortName: string;
  accentHex: string;
  name: LocalizedText;
  type: UniversityType;
  location: LocalizedText;
  address: LocalizedText;
  founded: number;
  website: string;
  baseReviewCount: number;
  faculties: Faculty[];
  professors: ProfessorSummary[];
  reviews: CampusReview[];
}
