import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  getAllUniversitySlugs,
  getComparisonPair,
  getUniversityBySlug,
} from '@/features/oneUniversityPage/data';
import { UniversityDetailClient } from '@/features/oneUniversityPage/components/composite/UniversityDetailClient';

interface UniversityPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  return getAllUniversitySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: UniversityPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const university = getUniversityBySlug(slug);

  if (!university) {
    return { title: 'University Not Found | ProfRating.ge' };
  }

  const lang = locale === 'ka' ? 'ka' : 'en';
  return {
    title: `${university.shortName} — ${university.name[lang]} | ProfRating.ge`,
  };
}

async function UniversityContent({ params }: UniversityPageProps) {
  const { slug } = await params;
  const university = getUniversityBySlug(slug);

  if (!university) {
    notFound();
  }

  const comparisonPair = getComparisonPair(university.slug);

  return (
    <UniversityDetailClient
      key={university.slug}
      university={university}
      comparisonPair={comparisonPair}
    />
  );
}

function UniversityDetailSkeleton() {
  return (
    <div className='bg-[#F8FAFC] min-h-screen animate-pulse'>
      <div className='bg-white border-b border-slate-200 py-10'>
        <div className='max-w-6xl mx-auto px-4 sm:px-6 flex items-start gap-5'>
          <div className='w-20 h-20 rounded-2xl bg-slate-200 shrink-0' />
          <div className='flex-1 space-y-3'>
            <div className='h-8 w-2/3 rounded-lg bg-slate-200' />
            <div className='h-4 w-1/3 rounded bg-slate-200' />
          </div>
        </div>
      </div>
      <div className='max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8'>
        <div className='h-64 rounded-2xl bg-white border border-slate-200' />
        <div className='h-48 rounded-2xl bg-white border border-slate-200' />
      </div>
    </div>
  );
}

export default function UniversityDetailPage({ params }: UniversityPageProps) {
  return (
    <Suspense fallback={<UniversityDetailSkeleton />}>
      <UniversityContent params={params} />
    </Suspense>
  );
}
