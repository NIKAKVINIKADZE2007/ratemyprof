'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { RatingBadge } from '../primitive/RatingBadge';
import type {
  HomeCopy,
  Locale,
  ProfessorSearchSummary,
  SearchMode,
  University,
} from '../../types';

interface HeroSearchBarProps {
  universities: University[];
  professors: ProfessorSearchSummary[];
  locale: Locale;
  copy: Pick<
    HomeCopy,
    | 'searchByProf'
    | 'searchByUni'
    | 'searchBtn'
    | 'placeholderProf'
    | 'placeholderUni'
    | 'noProfsFound'
    | 'noUnisFound'
  >;
}

export function HeroSearchBar({
  universities,
  professors,
  locale,
  copy,
}: HeroSearchBarProps) {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);

  const [mode, setMode] = useState<SearchMode>('professor');
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const normalized = query.trim().toLowerCase();

  const matchingProfessors = normalized
    ? professors.filter(
        (p) =>
          p.name.toLowerCase().includes(normalized) ||
          p.dept.toLowerCase().includes(normalized)
      )
    : [];

  const matchingUniversities = normalized
    ? universities.filter(
        (u) =>
          u.name.toLowerCase().includes(normalized) ||
          u.code.toLowerCase().includes(normalized) ||
          u.nameKa.includes(query.trim())
      )
    : [];

  function handleSearchSubmit() {
    const trimmed = query.trim();
    setIsOpen(false);
    if (mode === 'professor') {
      router.push(trimmed ? `/professors?q=${encodeURIComponent(trimmed)}` : '/professors');
    } else {
      router.push(
        trimmed ? `/universities?q=${encodeURIComponent(trimmed)}` : '/universities'
      );
    }
  }

  return (
    <div
      ref={containerRef}
      className="max-w-2xl mx-auto bg-white p-2 rounded-2xl border border-slate-200 shadow-lg relative text-left"
    >
      {/* Mode Toggle */}
      <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl w-fit mb-2">
        <button
          type="button"
          onClick={() => setMode('professor')}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
            mode === 'professor'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {copy.searchByProf}
        </button>
        <button
          type="button"
          onClick={() => setMode('university')}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
            mode === 'university'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {copy.searchByUni}
        </button>
      </div>

      {/* Input Row */}
      <div className="flex items-center gap-2 px-2 pb-1">
        <svg
          className="w-5 h-5 text-slate-400 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSearchSubmit();
          }}
          placeholder={
            mode === 'professor' ? copy.placeholderProf : copy.placeholderUni
          }
          className="w-full py-2.5 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:outline-none bg-transparent"
        />
        <button
          type="button"
          onClick={handleSearchSubmit}
          className="shrink-0 px-5 py-2.5 rounded-xl bg-brand-crimson hover:bg-brand-crimson-dark text-white text-sm font-bold transition-colors"
        >
          {copy.searchBtn}
        </button>
      </div>

      {/* Live Autocomplete Dropdown */}
      {isOpen && normalized && (
        <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden z-30 max-h-80 overflow-y-auto">
          {mode === 'professor' ? (
            matchingProfessors.length > 0 ? (
              matchingProfessors.map((prof) => (
                <button
                  key={prof.id}
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    router.push(`/professors/${prof.id}`);
                  }}
                  className="w-full px-4 py-3 flex items-center justify-between hover:bg-slate-50 border-b border-slate-100 last:border-0 text-left"
                >
                  <div>
                    <div className="text-sm font-bold text-slate-900">{prof.name}</div>
                    <div className="text-xs text-slate-500">
                      {prof.dept} • {prof.uniCode}
                    </div>
                  </div>
                  <RatingBadge score={prof.avgRating} />
                </button>
              ))
            ) : (
              <div className="p-4 text-sm text-slate-500 text-center">
                {copy.noProfsFound} &ldquo;{query}&rdquo;.
              </div>
            )
          ) : matchingUniversities.length > 0 ? (
            matchingUniversities.map((uni) => (
              <button
                key={uni.id}
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  router.push(`/professors?uni=${uni.id}`);
                }}
                className="w-full px-4 py-3 flex items-center justify-between hover:bg-slate-50 border-b border-slate-100 last:border-0 text-left"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="w-8 h-8 rounded-lg text-white text-xs font-extrabold flex items-center justify-center shrink-0"
                    style={{ backgroundColor: uni.color }}
                  >
                    {uni.code.slice(0, 2)}
                  </span>
                  <div>
                    <div className="text-sm font-bold text-slate-900">
                      {locale === 'ka' ? uni.nameKa : uni.name}
                    </div>
                    <div className="text-xs text-slate-500">
                      {uni.city} • {uni.type}
                    </div>
                  </div>
                </div>
                <RatingBadge score={uni.rating} />
              </button>
            ))
          ) : (
            <div className="p-4 text-sm text-slate-500 text-center">
              {copy.noUnisFound}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
