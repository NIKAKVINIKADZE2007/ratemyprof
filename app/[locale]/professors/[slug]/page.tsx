import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  resolveAllProfessorSlugs,
  resolveColleagues,
  resolveComparisonProfessors,
  resolveProfessor,
} from '@/features/oneProfessorPage/resolve';
import { ProfessorDetailClient } from '@/features/oneProfessorPage/components/composite/ProfessorDetailClient';

interface ProfessorPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  return resolveAllProfessorSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProfessorPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const professor = resolveProfessor(slug);

  if (!professor) {
    return { title: 'Professor Not Found | ProfRating.ge' };
  }

  const lang = locale === 'ka' ? 'ka' : 'en';
  const description = `${professor.name[lang]} — ${professor.department[lang]}, ${professor.universityShort}. Student ratings, difficulty, and anonymous reviews on ProfRating.ge.`;

  return {
    title: `${professor.name[lang]} — ${professor.universityShort} | ProfRating.ge`,
    description,
  };
}

async function ProfessorContent({ params }: ProfessorPageProps) {
  const { slug } = await params;
  const professor = resolveProfessor(slug);

  if (!professor) {
    notFound();
  }

  return (
    <ProfessorDetailClient
      key={professor.slug}
      professor={professor}
      colleagues={resolveColleagues(professor.slug)}
      comparisonProfessors={resolveComparisonProfessors(professor.slug)}
    />
  );
}

function ProfessorDetailSkeleton() {
  return (
    <div className='bg-slate-50 min-h-screen animate-pulse'>
      <div className='h-9 bg-amber-50 border-b border-amber-200/80' />
      <div className='bg-white border-b border-surface-border py-9'>
        <div className='max-w-6xl mx-auto px-4 sm:px-6 space-y-4'>
          <div className='h-3 w-56 rounded bg-slate-200' />
          <div className='grid grid-cols-1 lg:grid-cols-12 gap-8'>
            <div className='lg:col-span-7 space-y-4'>
              <div className='h-14 w-32 rounded-2xl bg-slate-200' />
              <div className='h-10 w-2/3 rounded-lg bg-slate-200' />
              <div className='h-4 w-1/2 rounded bg-slate-200' />
              <div className='h-16 w-full rounded-xl bg-slate-100' />
              <div className='flex gap-2.5'>
                <div className='h-11 w-28 rounded-full bg-slate-200' />
                <div className='h-11 w-28 rounded-full bg-slate-200' />
                <div className='h-11 w-28 rounded-full bg-slate-200' />
              </div>
            </div>
            <div className='lg:col-span-5'>
              <div className='h-52 rounded-2xl bg-slate-100 border border-surface-border' />
            </div>
          </div>
        </div>
      </div>
      <div className='max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-4'>
        <div className='h-8 w-56 rounded-lg bg-slate-200' />
        <div className='h-48 rounded-2xl bg-white border border-surface-border' />
        <div className='h-48 rounded-2xl bg-white border border-surface-border' />
      </div>
    </div>
  );
}

export default function ProfessorDetailPage({ params }: ProfessorPageProps) {
  return (
    <Suspense fallback={<ProfessorDetailSkeleton />}>
      <ProfessorContent params={params} />
    </Suspense>
  );
}
