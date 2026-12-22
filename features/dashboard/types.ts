export type Locale = 'en' | 'ka';
export type LocalizedText = Record<Locale, string>;

export type DashboardTab = 'reviews' | 'saved';
export type ReviewFilter = 'all' | 'professor' | 'campus';
export type ReviewSort = 'newest' | 'highest' | 'helpful';
export type SavedSort = 'highest' | 'easiest' | 'reviewed';
export type ReviewStatus = 'published' | 'under_review';
export type PriorityLevel = 'top' | 'spring' | 'backup';

export type CampusMetricKey =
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

export type CampusMetrics = Record<CampusMetricKey, number>;

export interface University {
  slug: string;
  shortName: string;
  accentHex: string;
  name: LocalizedText;
}

export interface TagOption {
  id: string;
  label: LocalizedText;
}

export interface SelectOption {
  id: string;
  label: LocalizedText;
}

interface BaseReview {
  id: string;
  targetName: LocalizedText;
  uniSlug: string;
  date: string; // YYYY-MM-DD
  status: ReviewStatus;
  helpful: number;
  comment: LocalizedText;
}

export interface ProfessorReview extends BaseReview {
  type: 'professor';
  courseCode: string;
  quality: number;
  difficulty: number;
  wouldTakeAgain: boolean;
  tags: string[];
}

export interface CampusReview extends BaseReview {
  type: 'campus';
  metrics: CampusMetrics;
}

export type Review = ProfessorReview | CampusReview;

export interface SavedProfessor {
  slug: string;
  name: LocalizedText;
  uniSlug: string;
  department: LocalizedText;
  courseCode: string;
  rating: number;
  difficulty: number;
  wouldTakeAgain: number;
  reviewCount: number;
  priority: PriorityLevel;
  note: LocalizedText;
}

export interface UserProfile {
  displayName: string;
  email: string;
  uniSlug: string;
  facultyId: string;
  year: string;
  verifiedEdu: boolean;
}

export interface EditProfessorDraft {
  id: string;
  courseCode: string;
  quality: number;
  difficulty: number;
  wouldTakeAgain: boolean;
  tags: string[];
  comment: string;
}

export interface EditCampusDraft {
  id: string;
  metrics: CampusMetrics;
  comment: string;
}

export interface ToastState {
  message: string;
  undoLabel?: string;
  onUndo?: () => void;
}
