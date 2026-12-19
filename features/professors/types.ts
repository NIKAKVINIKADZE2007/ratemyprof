export type TeachingLanguage = 'GE' | 'EN' | 'Both';

export type LanguageFilter = 'All' | 'GE' | 'EN';

export type ProfessorSort =
  | 'rating'
  | 'reviews'
  | 'wouldTakeAgain'
  | 'difficultyAsc';

export type ProfessorTagKey =
  | 'clearLectures'
  | 'toughGrader'
  | 'lotsOfHomework'
  | 'helpful'
  | 'attendanceMandatory'
  | 'fairExams'
  | 'engaging'
  | 'gradedByFew'
  | 'inspirational';

export interface Professor {
  id: string;
  name: string;
  nameKa: string;
  universityId: string;
  universityCode: string;
  department: string;
  departmentKa: string;
  courses: string[];
  language: TeachingLanguage;
  rating: number;
  difficulty: number;
  wouldTakeAgain: number;
  reviews: number;
  tags: ProfessorTagKey[];
}

export interface ProfessorFiltersState {
  search: string;
  universityId: string;
  department: string;
  minRating: number;
  language: LanguageFilter;
  sortBy: ProfessorSort;
}
