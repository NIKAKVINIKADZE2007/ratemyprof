'use client';

import { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { UniversityCard } from '../primitive/UniversityCard';
import { UniversitiesHeader } from './UniversitiesHeader';
import type { University, UniversityFilter, UniversitySort } from '../../types';

interface UniversitiesDirectoryProps {
  universities: University[];
  initialQuery?: string;
}

export function UniversitiesDirectory({
  universities,
  initialQuery = '',
}: UniversitiesDirectoryProps) {
  const t = useTranslations('universities');
  const locale = useLocale();

  const [search, setSearch] = useState(initialQuery);
  const [activeFilter, setActiveFilter] = useState<UniversityFilter>('All');
  const [sortBy, setSortBy] = useState<UniversitySort>('rating');

  const filteredUniversities = useMemo(() => {
    const trimmed = search.trim();
    const lowered = trimmed.toLowerCase();

    const list = universities.filter((uni) => {
      const matchesQuery =
        !trimmed ||
        uni.name.toLowerCase().includes(lowered) ||
        uni.code.toLowerCase().includes(lowered) ||
        uni.nameKa.includes(trimmed);

      const matchesFilter =
        activeFilter === 'All' ||
        uni.type === activeFilter ||
        uni.city === activeFilter;

      return matchesQuery && matchesFilter;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'reviews') return b.reviews - a.reviews;

      const aName = locale === 'ka' ? a.nameKa : a.name;
      const bName = locale === 'ka' ? b.nameKa : b.name;
      return aName.localeCompare(bName, locale);
    });
  }, [universities, search, activeFilter, sortBy, locale]);

  return (
    <>
      <UniversitiesHeader
        search={search}
        onSearchChange={setSearch}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10'>
        {filteredUniversities.length > 0 ? (
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'>
            {filteredUniversities.map((uni) => (
              <UniversityCard key={uni.id} university={uni} />
            ))}
          </div>
        ) : (
          <p className='text-center text-sm text-slate-500 py-10'>
            {t('empty')}
          </p>
        )}
      </div>
    </>
  );
}
