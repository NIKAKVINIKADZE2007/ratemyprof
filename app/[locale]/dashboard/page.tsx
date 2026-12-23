import { DashboardClient } from '@/features/dashboard/components/composite/DashboardClient';
import {
  AVAILABLE_TAGS,
  FACULTIES_OPTIONS,
  INITIAL_REVIEWS,
  INITIAL_SAVED_PROFESSORS,
  MOCK_USER,
  UNIVERSITIES,
} from '@/features/dashboard/data';
import type { Locale } from '@/features/dashboard/types';

interface DashboardPageProps {
  params: Promise<{ locale: string }>;
}

export default async function DashboardPage({ params }: DashboardPageProps) {
  const { locale } = await params;
  const safeLocale: Locale = locale === 'ka' ? 'ka' : 'en';

  return (
    <DashboardClient
      locale={safeLocale}
      initialUser={MOCK_USER}
      initialReviews={INITIAL_REVIEWS}
      initialSavedProfessors={INITIAL_SAVED_PROFESSORS}
      universities={UNIVERSITIES}
      availableTags={AVAILABLE_TAGS}
      faculties={FACULTIES_OPTIONS}
    />
  );
}
