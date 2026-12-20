import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

interface FacultySummary {
  id: string;
  name: string;
  score: number;
  professorCount: number;
}

interface ProfessorSummary {
  id: string;
  name: string;
  faculty: string;
  score: number;
  reviewCount: number;
}

interface UniversityDetail {
  id: string;
  name: string;
  shortName: string;
  city: string;
  type: 'Public' | 'Private';
  description: string;
  overallScore: number;
  totalReviews: number;
  breakdown: {
    facilities: number;
    administration: number;
    campusLife: number;
    resources: number;
  };
  topFaculties: FacultySummary[];
  professors: ProfessorSummary[];
}

interface UniversityDetailPageProps {
  params: Promise<{
    locale: string;
    id: string;
  }>;
}

// Temporary mock data so you can test /<locale>/universities/1 right away.
// Replace getUniversityById with your real backend API or DB query.
const MOCK_UNIVERSITIES: Record<string, UniversityDetail> = {
  '1': {
    id: '1',
    name: 'Sample University',
    shortName: 'SU',
    city: 'Tbilisi',
    type: 'Private',
    description:
      'Student-submitted ratings covering campus facilities, administration, faculties, and lecturers.',
    overallScore: 4.2,
    totalReviews: 184,
    breakdown: {
      facilities: 4.4,
      administration: 3.7,
      campusLife: 4.3,
      resources: 4.1,
    },
    topFaculties: [
      {
        id: 'cs',
        name: 'Computer Science & Technology',
        score: 4.5,
        professorCount: 28,
      },
      {
        id: 'biz',
        name: 'Business & Economics',
        score: 4.2,
        professorCount: 34,
      },
      {
        id: 'law',
        name: 'Law & Social Sciences',
        score: 3.9,
        professorCount: 19,
      },
    ],
    professors: [
      {
        id: '101',
        name: 'Prof. Example One',
        faculty: 'Computer Science & Technology',
        score: 4.8,
        reviewCount: 32,
      },
      {
        id: '102',
        name: 'Prof. Example Two',
        faculty: 'Business & Economics',
        score: 4.4,
        reviewCount: 21,
      },
      {
        id: '103',
        name: 'Prof. Example Three',
        faculty: 'Law & Social Sciences',
        score: 3.8,
        reviewCount: 14,
      },
    ],
  },
};

async function getUniversityById(id: string): Promise<UniversityDetail | null> {
  // Example when wired to your separate backend:
  // const res = await fetch(`${process.env.API_URL}/universities/${encodeURIComponent(id)}`, {
  //   next: { revalidate: 60 },
  // });
  // if (res.status === 404) return null;
  // if (!res.ok) throw new Error('Failed to load university');
  // return res.json();

  return MOCK_UNIVERSITIES[id] ?? null;
}

function getScoreBarClass(score: number) {
  if (score >= 4) return 'bg-emerald-500';
  if (score >= 3) return 'bg-amber-500';
  return 'bg-rose-500';
}

function getScoreBadgeClass(score: number) {
  if (score >= 4) {
    return 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800';
  }
  if (score >= 3) {
    return 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800';
  }
  return 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800';
}

export async function generateMetadata({
  params,
}: UniversityDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const university = await getUniversityById(id);

  if (!university) {
    return { title: 'University not found' };
  }

  return {
    title: `${university.name} | Campus Profile`,
    description: `${university.overallScore.toFixed(1)}/5 overall rating from ${university.totalReviews} student reviews. View facilities, administration, top faculties, and professors at ${university.name}.`,
  };
}

export default async function UniversityDetailPage({
  params,
}: UniversityDetailPageProps) {
  const { locale, id } = await params;
  const university = await getUniversityById(id);

  if (!university) {
    notFound();
  }

  const breakdownItems = [
    { label: 'Facilities', score: university.breakdown.facilities },
    { label: 'Administration', score: university.breakdown.administration },
    { label: 'Campus Life', score: university.breakdown.campusLife },
    { label: 'Library & Resources', score: university.breakdown.resources },
  ];

  return (
    <main className='mx-auto max-w-5xl px-4 py-10 text-slate-900 dark:text-slate-100 sm:px-6'>
      {/* Back link */}
      <Link
        href={`/${locale}/universities`}
        className='inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
      >
        <span aria-hidden='true'>&larr;</span>
        Back to Universities
      </Link>

      {/* Hero / Overall score */}
      <section className='mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8'>
        <div className='flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between'>
          <div className='space-y-2'>
            <div className='flex flex-wrap items-center gap-2 text-xs font-medium'>
              <span className='rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'>
                {university.shortName}
              </span>
              <span className='rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'>
                {university.city}
              </span>
              <span className='rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'>
                {university.type}
              </span>
            </div>

            <h1 className='text-2xl font-bold tracking-tight sm:text-3xl'>
              {university.name}
            </h1>
            <p className='max-w-2xl text-sm text-slate-600 dark:text-slate-400'>
              {university.description}
            </p>
          </div>

          <div
            className={`shrink-0 rounded-xl border px-5 py-4 text-center ${getScoreBadgeClass(university.overallScore)}`}
          >
            <div className='text-3xl font-bold leading-none'>
              {university.overallScore.toFixed(1)}
              <span className='text-base font-medium opacity-70'> / 5</span>
            </div>
            <p className='mt-1.5 text-xs font-medium opacity-80'>
              {university.totalReviews} reviews
            </p>
          </div>
        </div>

        <div className='mt-6 flex flex-wrap gap-3'>
          <Link
            href={`/${locale}/professors?universityId=${encodeURIComponent(university.id)}`}
            className='rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500'
          >
            Browse Professors
          </Link>
          <Link
            href={`/${locale}/rate?universityId=${encodeURIComponent(university.id)}`}
            className='rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800'
          >
            Leave a Review
          </Link>
        </div>
      </section>

      {/* Breakdown & Top Faculties */}
      <div className='mt-8 grid gap-6 md:grid-cols-2'>
        {/* Facilities / Admin breakdown */}
        <section className='rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900'>
          <h2 className='text-lg font-semibold'>Campus Breakdown</h2>
          <div className='mt-5 space-y-4'>
            {breakdownItems.map((item) => {
              const widthPercent = `${Math.min(100, Math.max(0, (item.score / 5) * 100))}%`;
              return (
                <div key={item.label}>
                  <div className='mb-1.5 flex items-center justify-between text-sm'>
                    <span className='font-medium text-slate-700 dark:text-slate-300'>
                      {item.label}
                    </span>
                    <span className='font-semibold tabular-nums'>
                      {item.score.toFixed(1)}
                    </span>
                  </div>
                  <div className='h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800'>
                    <div
                      className={`h-full rounded-full ${getScoreBarClass(item.score)}`}
                      style={{ width: widthPercent }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Top Faculties */}
        <section className='rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900'>
          <h2 className='text-lg font-semibold'>Top Faculties</h2>
          <ul className='mt-4 divide-y divide-slate-100 dark:divide-slate-800'>
            {university.topFaculties.map((faculty) => (
              <li
                key={faculty.id}
                className='flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0'
              >
                <div className='min-w-0'>
                  <Link
                    href={`/${locale}/professors?universityId=${encodeURIComponent(university.id)}&facultyId=${encodeURIComponent(faculty.id)}`}
                    className='block truncate text-sm font-medium transition-colors hover:text-emerald-600 dark:hover:text-emerald-400'
                  >
                    {faculty.name}
                  </Link>
                  <p className='text-xs text-slate-500 dark:text-slate-400'>
                    {faculty.professorCount} professors
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-md border px-2 py-0.5 text-xs font-semibold tabular-nums ${getScoreBadgeClass(faculty.score)}`}
                >
                  {faculty.score.toFixed(1)}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Professors list */}
      <section className='mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900'>
        <div className='flex items-center justify-between gap-4'>
          <h2 className='text-lg font-semibold'>
            Professors at {university.shortName}
          </h2>
          <Link
            href={`/${locale}/professors?universityId=${encodeURIComponent(university.id)}`}
            className='text-sm font-medium text-emerald-600 hover:underline dark:text-emerald-400'
          >
            View all &rarr;
          </Link>
        </div>

        <div className='mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3'>
          {university.professors.map((prof) => (
            <Link
              key={prof.id}
              href={`/${locale}/professors/${encodeURIComponent(prof.id)}`}
              className='group rounded-xl border border-slate-200 p-4 transition-colors hover:border-emerald-500 dark:border-slate-800 dark:hover:border-emerald-500'
            >
              <div className='flex items-start justify-between gap-2'>
                <h3 className='text-sm font-semibold group-hover:text-emerald-600 dark:group-hover:text-emerald-400'>
                  {prof.name}
                </h3>
                <span
                  className={`shrink-0 rounded-md border px-1.5 py-0.5 text-xs font-semibold tabular-nums ${getScoreBadgeClass(prof.score)}`}
                >
                  {prof.score.toFixed(1)}
                </span>
              </div>
              <p className='mt-1 truncate text-xs text-slate-500 dark:text-slate-400'>
                {prof.faculty}
              </p>
              <p className='mt-2 text-xs text-slate-400 dark:text-slate-500'>
                {prof.reviewCount} reviews
              </p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
