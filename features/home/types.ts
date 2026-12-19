export type Locale = 'en' | 'ka';

export type SearchMode = 'professor' | 'university';

export interface University {
  id: string;
  code: string;
  name: string;
  nameKa: string;
  type: 'Public' | 'Private';
  city: string;
  faculties: number;
  rating: number;
  reviews: number;
  color: string;
}

export interface ProfessorSearchSummary {
  id: string;
  name: string;
  dept: string;
  uniCode: string;
  avgRating: number;
}

export interface RecentReviewCardData {
  id: string;
  professorId: string;
  professorName: string;
  uniCode: string;
  course: string;
  quality: number;
  comment: string;
  tags: string[];
}

export interface HomeCopy {
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  searchByProf: string;
  searchByUni: string;
  searchBtn: string;
  placeholderProf: string;
  placeholderUni: string;
  noProfsFound: string;
  noUnisFound: string;
  popularUnis: string;
  statUnis: string;
  statReviews: string;
  statAnon: string;
  topUnisTitle: string;
  topUnisSub: string;
  viewAllUnis: string;
  howTitle: string;
  howSub: string;
  step1Title: string;
  step1Desc: string;
  step2Title: string;
  step2Desc: string;
  step3Title: string;
  step3Desc: string;
  recentReviewsTitle: string;
  recentReviewsSub: string;
  writeReviewBtn: string;
}

export interface HomePageData {
  locale: Locale;
  copy: HomeCopy;
  universities: University[];
  topUniversities: University[];
  professorSummaries: ProfessorSearchSummary[];
  recentReviews: RecentReviewCardData[];
}
