import type { ProfessorTagKey } from '@/features/professors/types';
import type { RateProfessorPayload, RateProfessorResult } from './types';

export const MAX_REVIEW_LENGTH = 350;
export const MIN_REVIEW_LENGTH = 20;
export const MAX_TAGS = 3;

export const TAG_OPTIONS: readonly ProfessorTagKey[] = [
  'clearLectures',
  'toughGrader',
  'lotsOfHomework',
  'helpful',
  'attendanceMandatory',
  'fairExams',
  'engaging',
  'gradedByFew',
  'inspirational',
];

export const ECTS_GRADES = ['A', 'B', 'C', 'D', 'E', 'FX', 'F'] as const;

// Replace with a POST request to your Route Handler / Server Action when your backend is ready.
export async function submitProfessorRating(
  payload: RateProfessorPayload,
): Promise<RateProfessorResult> {
  await new Promise((resolve) => setTimeout(resolve, 400));

  return {
    id: `review-${Date.now()}`,
    submittedAt: new Date().toISOString(),
    payload,
  };
}
