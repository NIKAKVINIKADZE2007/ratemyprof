import { getMockProfessors } from '@/features/professors/api';
import { UNIVERSITIES as UNIVERSITY_DETAILS } from '@/features/oneUniversityPage/data';
import type { ProfessorDetail } from './types';
import { getProfessorDetailBySlug, PROFESSORS } from './data';

const LECTURER_TITLE: ProfessorDetail['title'] = {
  en: 'Lecturer',
  ka: 'ლექტორი',
};

function findUniversitySummaryProfessor(slug: string): ProfessorDetail | null {
  const normalized = slug.toLowerCase();

  for (const university of Object.values(UNIVERSITY_DETAILS)) {
    const summary = university.professors.find(
      (professor) => professor.slug.toLowerCase() === normalized,
    );

    if (summary) {
      return {
        slug: summary.slug,
        name: summary.name,
        title: LECTURER_TITLE,
        universitySlug: university.slug,
        universityShort: university.shortName,
        universityName: university.name,
        department: summary.department,
        courses: [],
        reviews: [],
      };
    }
  }

  return null;
}

function findDirectoryProfessor(slug: string): ProfessorDetail | null {
  const normalized = slug.toLowerCase();
  const match = getMockProfessors().find(
    (professor) => professor.id.toLowerCase() === normalized,
  );

  if (!match) return null;

  const university = Object.values(UNIVERSITY_DETAILS).find(
    (item) => item.slug === match.universityId,
  );

  return {
    slug: match.id,
    name: { en: match.name, ka: match.nameKa },
    title: LECTURER_TITLE,
    universitySlug: match.universityId,
    universityShort: match.universityCode,
    universityName: university?.name ?? {
      en: match.universityCode,
      ka: match.universityCode,
    },
    department: { en: match.department, ka: match.departmentKa },
    courses: match.courses,
    reviews: [],
  };
}

export function resolveProfessor(slug: string): ProfessorDetail | null {
  const normalized = slug.toLowerCase();

  return (
    getProfessorDetailBySlug(normalized) ??
    findUniversitySummaryProfessor(normalized) ??
    findDirectoryProfessor(normalized) ??
    null
  );
}

export function resolveAllProfessorSlugs(): string[] {
  const slugs = new Set<string>(Object.keys(PROFESSORS));

  for (const university of Object.values(UNIVERSITY_DETAILS)) {
    for (const professor of university.professors) {
      slugs.add(professor.slug.toLowerCase());
    }
  }

  for (const professor of getMockProfessors()) {
    slugs.add(professor.id.toLowerCase());
  }

  return Array.from(slugs);
}

export function resolveColleagues(activeSlug: string): ProfessorDetail[] {
  const others = Object.values(PROFESSORS).filter(
    (professor) => professor.slug !== activeSlug,
  );

  return others.length ? others : Object.values(PROFESSORS);
}

export function resolveComparisonProfessors(activeSlug: string): ProfessorDetail[] {
  const list = Object.values(PROFESSORS);
  const active = resolveProfessor(activeSlug);

  if (active && !list.some((professor) => professor.slug === active.slug)) {
    return [...list, active];
  }

  return list;
}
