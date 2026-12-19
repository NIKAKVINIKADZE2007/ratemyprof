import type { ProfessorTagKey } from '@/features/professors/types';

export type ReviewTeachingLanguage = 'GE' | 'EN';

export type YesNoChoice = 'yes' | 'no';

export type OptionalYesNo = '' | YesNoChoice;

export type AttendanceChoice = '' | 'mandatory' | 'notMandatory';

export type GradeChoice =
  | ''
  | 'A'
  | 'B'
  | 'C'
  | 'D'
  | 'E'
  | 'FX'
  | 'F'
  | 'pass'
  | 'withdraw'
  | 'notDisclosed';

export interface RateProfessorPayload {
  universityId: string;
  professorId: string;
  courseCode: string;
  language: ReviewTeachingLanguage;
  quality: number;
  difficulty: number;
  wouldTakeAgain: boolean;
  forCredit?: boolean;
  attendance?: 'mandatory' | 'notMandatory';
  textbookRequired?: boolean;
  grade?: Exclude<GradeChoice, ''>;
  tags: ProfessorTagKey[];
  comment: string;
}

export interface RateProfessorResult {
  id: string;
  submittedAt: string;
  payload: RateProfessorPayload;
}

export type RateFormField =
  | 'universityId'
  | 'professorId'
  | 'courseCode'
  | 'quality'
  | 'difficulty'
  | 'wouldTakeAgain'
  | 'comment';

export type RateFormErrors = Partial<Record<RateFormField, string>>;
