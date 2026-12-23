export type LocaleCode = 'en' | 'ka';

export interface LocalizedText {
  en: string;
  ka: string;
}

export type ProfessorDetailTagKey =
  | 'clearLectures'
  | 'fairExams'
  | 'toughGrader'
  | 'practicalProjects'
  | 'fastFeedback'
  | 'accessibleOutside'
  | 'participationMatters'
  | 'highValue';

export type ReviewSortKey = 'newest' | 'highest' | 'lowest' | 'helpful';

export type VoteDirection = 'up' | 'down';

export type ReportReason =
  | 'spam'
  | 'offensive'
  | 'wrongProfessor'
  | 'personalInfo';

export interface ProfessorReview {
  id: string;
  courseCode: string;
  date: string;
  quality: number;
  difficulty: number;
  wouldTakeAgain: boolean;
  forCredit: boolean;
  attendanceMandatory: boolean;
  grade?: string;
  comment: LocalizedText;
  tags: ProfessorDetailTagKey[];
  helpful: number;
  notHelpful: number;
}

export interface ProfessorDetail {
  slug: string;
  name: LocalizedText;
  title: LocalizedText;
  universitySlug: string;
  universityShort: string;
  universityName: LocalizedText;
  department: LocalizedText;
  courses: string[];
  reviews: ProfessorReview[];
}

export interface ProfessorStats {
  total: number;
  avgQ: number;
  avgD: number;
  takeAgainPct: number;
  dist: Record<number, number>;
  topTags: [ProfessorDetailTagKey, number][];
}

export interface NewProfessorReviewInput {
  courseCode: string;
  quality: number;
  difficulty: number;
  wouldTakeAgain: boolean;
  attendanceMandatory: boolean;
  grade?: string;
  comment: string;
  tags: ProfessorDetailTagKey[];
}
