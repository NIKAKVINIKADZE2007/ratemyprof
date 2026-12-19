import { getHomePageData } from '@/features/home/api';
import { HeroSection } from '@/features/home/components/composite/HeroSection';
import { HowItWorksSection } from '@/features/home/components/composite/HowItWorksSection';
import { RecentReviewsSection } from '@/features/home/components/composite/RecentReviewsSection';
import { StatsStrip } from '@/features/home/components/composite/StatsStrip';
import { TopUniversitiesSection } from '@/features/home/components/composite/TopUniversitiesSection';
import { Locale } from '@/features/home/types';
import { getLocale } from 'next-intl/server';

interface HomePageProps {
  searchParams: Promise<{ lang?: string }>;
}

export default async function HomePage() {
  const locale = (await getLocale()) as Locale;

  const { universities, topUniversities, professorSummaries, recentReviews } =
    await getHomePageData(locale);

  return (
    <main className='flex-1 w-full animate-fade-in'>
      <HeroSection
        universities={universities}
        professors={professorSummaries}
        locale={locale}
      />
      <StatsStrip />
      <TopUniversitiesSection universities={topUniversities} locale={locale} />
      <HowItWorksSection />
      <RecentReviewsSection reviews={recentReviews} />
    </main>
  );
}
