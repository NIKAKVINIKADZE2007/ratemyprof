import { Suspense } from 'react';
import { getTranslations } from 'next-intl/server';
import { getProfessors } from '@/features/professors/api';
import { getUniversities } from '@/features/universities/api';
import { RateProfessorForm } from '@/features/rate/components/composite/RateProfessorForm';

interface RatePageProps {
  searchParams: Promise<{ uni?: string; prof?: string }>;
}

async function RateHeader() {
  const t = await getTranslations('rate');

  return (
    <div className='bg-white border-b border-surface-border py-10'>
      <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'>
        <span className='inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/70 text-emerald-700 text-xs font-bold mb-3'>
          <svg
            className='w-3.5 h-3.5'
            fill='none'
            stroke='currentColor'
            strokeWidth={2.5}
            viewBox='0 0 24 24'
          >
            <path d='M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' />
          </svg>
          {t('anonymousBadge')}
        </span>
        <h1 className='text-3xl font-extrabold text-slate-900 tracking-tight'>
          {t('title')}
        </h1>
        <p className='text-sm text-slate-600 mt-1 max-w-2xl'>{t('subtitle')}</p>
      </div>
    </div>
  );
}

async function RateContent({ searchParams }: RatePageProps) {
  const [{ uni, prof }, universities, professors] = await Promise.all([
    searchParams,
    getUniversities(),
    getProfessors(),
  ]);

  const matchedProf =
    typeof prof === 'string'
      ? professors.find((p) => p.id === prof)
      : undefined;

  const initialUniversityId = matchedProf
    ? matchedProf.universityId
    : typeof uni === 'string' && universities.some((u) => u.id === uni)
      ? uni
      : '';

  const initialProfessorId = matchedProf ? matchedProf.id : '';

  return (
    <RateProfessorForm
      key={`${initialUniversityId}-${initialProfessorId}`}
      universities={universities}
      professors={professors}
      initialUniversityId={initialUniversityId}
      initialProfessorId={initialProfessorId}
    />
  );
}

function RateFormSkeleton() {
  return (
    <div className='space-y-6 animate-pulse'>
      <div className='h-64 rounded-3xl bg-white border border-surface-border' />
      <div className='h-64 rounded-3xl bg-white border border-surface-border' />
      <div className='h-40 rounded-3xl bg-white border border-surface-border' />
      <div className='h-56 rounded-3xl bg-white border border-surface-border' />
    </div>
  );
}

export default function RatePage({ searchParams }: RatePageProps) {
  return (
    <main className='flex-1 w-full animate-fade-in'>
      <Suspense
        fallback={
          <div className='bg-white border-b border-surface-border py-10 h-36' />
        }
      >
        <RateHeader />
      </Suspense>

      <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10'>
        <Suspense fallback={<RateFormSkeleton />}>
          <RateContent searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}
