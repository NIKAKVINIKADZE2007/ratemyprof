export type UniversityFilter = 'All' | 'Public' | 'Private' | 'Tbilisi';

export type UniversitySort = 'rating' | 'reviews' | 'alpha';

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
