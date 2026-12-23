import * as z from 'zod';

export type RateUniversityErrorKey = 'rateModal.errors.commentMin';

const scoreField = z.number().int().min(1).max(5);

export const metricScoresSchema = z.object({
  reputation: scoreField,
  location: scoreField,
  opportunities: scoreField,
  facilities: scoreField,
  internet: scoreField,
  admin: scoreField,
  food: scoreField,
  clubs: scoreField,
  social: scoreField,
  happiness: scoreField,
  safety: scoreField,
});

export const rateUniversitySchema = z.object({
  facultyId: z.string(),
  metrics: metricScoresSchema,
  comment: z.string().trim().min(10, { error: 'rateModal.errors.commentMin' }),
});

export const reportReviewSchema = z.object({
  reason: z.enum(['spam', 'offensive', 'wrongSchool', 'personalInfo']),
});

export type RateUniversityValues = z.infer<typeof rateUniversitySchema>;
export type ReportReviewValues = z.infer<typeof reportReviewSchema>;
