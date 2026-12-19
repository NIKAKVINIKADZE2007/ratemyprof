import { getHomePageData } from '@/features/home/api';
import { HeroSection } from '@/features/home/components/composite/HeroSection';
import { HowItWorksSection } from '@/features/home/components/composite/HowItWorksSection';
import { RecentReviewsSection } from '@/features/home/components/composite/RecentReviewsSection';
import { StatsStrip } from '@/features/home/components/composite/StatsStrip';
import { TopUniversitiesSection } from '@/features/home/components/composite/TopUniversitiesSection';
import { Locale } from '@/features/home/types';

interface HomePageProps {
  searchParams: Promise<{ lang?: string }>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const { lang } = await searchParams;
  const locale: Locale = lang === 'ka' ? 'ka' : 'en';

  const {
    copy,
    universities,
    topUniversities,
    professorSummaries,
    recentReviews,
  } = await getHomePageData(locale);

  return (
    <main className='flex-1 w-full animate-fade-in'>
      <HeroSection
        universities={universities}
        professors={professorSummaries}
        locale={locale}
        copy={copy}
      />
      <StatsStrip copy={copy} />
      <TopUniversitiesSection
        universities={topUniversities}
        locale={locale}
        copy={copy}
      />
      <HowItWorksSection copy={copy} />
      <RecentReviewsSection reviews={recentReviews} copy={copy} />
    </main>
  );
}
