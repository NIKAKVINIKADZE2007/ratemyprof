import { Suspense } from 'react';
import { getUniversities } from '@/features/universities/api';
import { UniversitiesDirectory } from '@/features/universities/components/composite/UniversitiesDirectory';

interface UniversitiesPageProps {
  searchParams: Promise<{ q?: string }>;
}

async function UniversitiesContent({ searchParams }: UniversitiesPageProps) {
  const [{ q }, universities] = await Promise.all([
    searchParams,
    getUniversities(),
  ]);

  const initialQuery = typeof q === 'string' ? q : '';

  return (
    <UniversitiesDirectory
      key={initialQuery}
      universities={universities}
      initialQuery={initialQuery}
    />
  );
}

function UniversitiesSkeleton() {
  return (
    <>
      <div className='bg-white border-b border-surface-border py-10'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-pulse'>
          <div className='flex flex-col md:flex-row md:items-end justify-between gap-6'>
            <div className='space-y-2'>
              <div className='h-9 w-72 rounded-xl bg-slate-200' />
              <div className='h-4 w-96 max-w-full rounded-lg bg-slate-100' />
            </div>
            <div className='h-10 w-full md:w-80 rounded-xl bg-slate-100' />
          </div>
          <div className='mt-6 flex items-center justify-between gap-4'>
            <div className='flex gap-2'>
              <div className='h-7 w-14 rounded-full bg-slate-200' />
              <div className='h-7 w-16 rounded-full bg-slate-100' />
              <div className='h-7 w-16 rounded-full bg-slate-100' />
              <div className='h-7 w-16 rounded-full bg-slate-100' />
            </div>
            <div className='h-8 w-36 rounded-xl bg-slate-100' />
          </div>
        </div>
      </div>

      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10'>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 animate-pulse'>
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className='h-48 rounded-2xl bg-white border border-surface-border'
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default function UniversitiesPage({
  searchParams,
}: UniversitiesPageProps) {
  return (
    <main className='flex-1 w-full animate-fade-in'>
      <Suspense fallback={<UniversitiesSkeleton />}>
        <UniversitiesContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
