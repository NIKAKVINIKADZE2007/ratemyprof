import { Suspense } from 'react';
import { getProfessors } from '@/features/professors/api';
import { getUniversities } from '@/features/universities/api';
import { ProfessorsDirectory } from '@/features/professors/components/composite/ProfessorsDirectory';

interface ProfessorsPageProps {
  searchParams: Promise<{ q?: string; uni?: string; dept?: string }>;
}

async function ProfessorsContent({ searchParams }: ProfessorsPageProps) {
  const [{ q, uni, dept }, professors, universities] = await Promise.all([
    searchParams,
    getProfessors(),
    getUniversities(),
  ]);

  const initialQuery = typeof q === 'string' ? q : '';
  const initialUniversityId =
    typeof uni === 'string' && universities.some((u) => u.id === uni)
      ? uni
      : 'all';

  const matchedDept =
    typeof dept === 'string'
      ? professors.find(
          (p) => p.department.toLowerCase() === dept.toLowerCase(),
        )?.department
      : undefined;
  const initialDepartment = matchedDept ?? 'all';

  return (
    <ProfessorsDirectory
      key={`${initialQuery}-${initialUniversityId}-${initialDepartment}`}
      professors={professors}
      universities={universities}
      initialQuery={initialQuery}
      initialUniversityId={initialUniversityId}
      initialDepartment={initialDepartment}
    />
  );
}

function ProfessorsSkeleton() {
  return (
    <>
      <div className='bg-white border-b border-surface-border py-10'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-pulse space-y-3'>
          <div className='h-9 w-56 rounded-xl bg-slate-200' />
          <div className='h-4 w-96 max-w-full rounded-lg bg-slate-100' />
          <div className='h-3 w-40 rounded bg-slate-100 mt-2' />
        </div>
      </div>

      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10'>
        <div className='grid grid-cols-1 lg:grid-cols-[290px_1fr] gap-8 animate-pulse'>
          <div className='hidden lg:block h-[520px] rounded-2xl bg-white border border-surface-border' />
          <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className='h-56 rounded-2xl bg-white border border-surface-border'
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default function ProfessorsPage({ searchParams }: ProfessorsPageProps) {
  return (
    <main className='flex-1 w-full animate-fade-in'>
      <Suspense fallback={<ProfessorsSkeleton />}>
        <ProfessorsContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
