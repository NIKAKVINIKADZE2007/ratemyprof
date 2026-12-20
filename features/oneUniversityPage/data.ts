import type {
  CampusReview,
  MetricKey,
  MetricScores,
  University,
} from './types';

export const METRIC_LEFT: readonly MetricKey[] = [
  'reputation',
  'location',
  'opportunities',
  'facilities',
  'internet',
  'admin',
];

export const METRIC_RIGHT: readonly MetricKey[] = [
  'food',
  'clubs',
  'social',
  'happiness',
  'safety',
];

export const ALL_METRICS: readonly MetricKey[] = [
  ...METRIC_LEFT,
  ...METRIC_RIGHT,
];

export const DEFAULT_METRICS: MetricScores = {
  reputation: 3,
  location: 3,
  opportunities: 3,
  facilities: 3,
  internet: 3,
  admin: 3,
  food: 3,
  clubs: 3,
  social: 3,
  happiness: 3,
  safety: 3,
};

export const UNIVERSITIES: Record<string, University> = {
  tsu: {
    slug: 'tsu',
    shortName: 'TSU',
    accentHex: '#1E3A8A',
    name: {
      en: 'Ivane Javakhishvili Tbilisi State University',
      ka: 'ივანე ჯავახიშვილის სახელობის თბილისის სახელმწიფო უნივერსიტეტი',
    },
    type: 'public',
    location: { en: 'Tbilisi', ka: 'თბილისი' },
    address: {
      en: '1 Ilia Chavchavadze Ave',
      ka: 'ილია ჭავჭავაძის გამზ. 1',
    },
    founded: 1918,
    website: 'https://www.tsu.ge/en',
    baseReviewCount: 412,
    faculties: [
      {
        id: 'exact-natural',
        name: {
          en: 'Exact and Natural Sciences',
          ka: 'ზუსტ და საბუნებისმეტყველო მეცნიერებათა',
        },
        professorCount: 64,
        avgRating: 4.3,
      },
      {
        id: 'law',
        name: { en: 'Law', ka: 'იურიდიული' },
        professorCount: 41,
        avgRating: 4.2,
      },
      {
        id: 'economics-business',
        name: { en: 'Economics and Business', ka: 'ეკონომიკისა და ბიზნესის' },
        professorCount: 49,
        avgRating: 4.0,
      },
      {
        id: 'social-political',
        name: {
          en: 'Social and Political Sciences',
          ka: 'სოციალურ და პოლიტიკურ მეცნიერებათა',
        },
        professorCount: 45,
        avgRating: 4.1,
      },
      {
        id: 'humanities',
        name: { en: 'Humanities', ka: 'ჰუმანიტარულ მეცნიერებათა' },
        professorCount: 58,
        avgRating: 3.9,
      },
      {
        id: 'medicine',
        name: { en: 'Medicine', ka: 'მედიცინის' },
        professorCount: 52,
        avgRating: 4.0,
      },
    ],
    professors: [
      {
        slug: 'giorgi-beridze-tsu',
        name: { en: 'Giorgi Beridze (Demo)', ka: 'გიორგი ბერიძე (დემო)' },
        facultyId: 'exact-natural',
        department: { en: 'Computer Science', ka: 'კომპიუტერული მეცნიერება' },
        tag: { en: 'Clear lectures', ka: 'გასაგები ლექციები' },
        rating: 4.8,
        difficulty: 3.1,
        wouldTakeAgain: 94,
        reviewCount: 48,
      },
      {
        slug: 'nino-kapanadze-tsu',
        name: { en: 'Nino Kapanadze (Demo)', ka: 'ნინო კაპანაძე (დემო)' },
        facultyId: 'law',
        department: { en: 'Constitutional Law', ka: 'კონსტიტუციური სამართალი' },
        tag: { en: 'Tough grader', ka: 'მკაცრი შეფასება' },
        rating: 4.5,
        difficulty: 3.9,
        wouldTakeAgain: 86,
        reviewCount: 62,
      },
      {
        slug: 'levan-maisuradze-tsu',
        name: { en: 'Levan Maisuradze (Demo)', ka: 'ლევან მაისურაძე (დემო)' },
        facultyId: 'economics-business',
        department: { en: 'Macroeconomics', ka: 'მაკროეკონომიკა' },
        tag: { en: 'Fair exams', ka: 'სამართლიანი გამოცდები' },
        rating: 4.2,
        difficulty: 3.4,
        wouldTakeAgain: 81,
        reviewCount: 35,
      },
      {
        slug: 'mariam-gelashvili-tsu',
        name: { en: 'Mariam Gelashvili (Demo)', ka: 'მარიამ გელაშვილი (დემო)' },
        facultyId: 'social-political',
        department: {
          en: 'International Relations',
          ka: 'საერთაშორისო ურთიერთობები',
        },
        tag: { en: 'Engaging seminars', ka: 'საინტერესო სემინარები' },
        rating: 4.6,
        difficulty: 2.8,
        wouldTakeAgain: 91,
        reviewCount: 29,
      },
    ],
    reviews: [
      {
        id: 'tsu-r1',
        date: '2026-11-05',
        facultyId: 'exact-natural',
        comment: {
          en: 'Honestly mixed overall. Chavchavadze location is unbeatable and the reputation opens doors, but Wi-Fi drops during lectures and admin queues drag during registration week. Student clubs and campus events make it worth it.',
          ka: 'საერთო ჯამში შერეული გამოცდილებაა. ჭავჭავაძის ლოკაცია საუკეთესოა და რეპუტაცია ფასობს, თუმცა Wi-Fi ხშირად წყდება და რეგისტრაციის კვირაში ადმინისტრაციული რიგები იწელება. სტუდენტური კლუბები და ივენთები დიდი პლუსია.',
        },
        metrics: {
          reputation: 5,
          location: 5,
          opportunities: 4,
          facilities: 3,
          internet: 2,
          admin: 2,
          food: 3,
          clubs: 4,
          social: 4,
          happiness: 3,
          safety: 4,
        },
        helpful: 24,
        notHelpful: 2,
      },
      {
        id: 'tsu-r2',
        date: '2026-10-18',
        facultyId: 'social-political',
        comment: {
          en: 'Guest speakers, exchange programs, and student clubs stay super active all semester. Courtyard life around Campus I is great if you actually get involved and attend events.',
          ka: 'სემესტრის განმავლობაში ბევრი საჯარო ლექცია, გაცვლითი პროგრამა და კლუბების აქტივობაა. პირველი კორპუსის ეზო და სტუდენტური ატმოსფერო ნამდვილად გამორჩეულია.',
        },
        metrics: {
          reputation: 5,
          location: 5,
          opportunities: 5,
          facilities: 4,
          internet: 3,
          admin: 4,
          food: 4,
          clubs: 5,
          social: 5,
          happiness: 4,
          safety: 5,
        },
        helpful: 19,
        notHelpful: 1,
      },
      {
        id: 'tsu-r3',
        date: '2026-09-29',
        facultyId: 'law',
        comment: {
          en: 'The degree carries weight and transport access is easy, yet getting official paperwork signed and dealing with portal slowdowns every semester is frustrating. Food options on campus are very basic.',
          ka: 'დიპლომს წონა აქვს და ტრანსპორტით მისვლა მარტივია, მაგრამ ცნობების აღება და რეგისტრაციის ბაზის ხარვეზები ყოველ სემესტრში დამღლელია. კამპუსში კვების არჩევანიც მწირია.',
        },
        metrics: {
          reputation: 4,
          location: 4,
          opportunities: 3,
          facilities: 2,
          internet: 1,
          admin: 1,
          food: 2,
          clubs: 3,
          social: 3,
          happiness: 2,
          safety: 4,
        },
        helpful: 15,
        notHelpful: 3,
      },
    ],
  },
  iliauni: {
    slug: 'iliauni',
    shortName: 'IliaUni',
    accentHex: '#C81E3A',
    name: {
      en: 'Ilia State University',
      ka: 'ილიას სახელმწიფო უნივერსიტეტი',
    },
    type: 'public',
    location: { en: 'Tbilisi', ka: 'თბილისი' },
    address: {
      en: '3/5 Kakutsa Cholokashvili Ave',
      ka: 'ქაქუცა ჩოლოყაშვილის გამზ. 3/5',
    },
    founded: 2006,
    website: 'https://iliauni.edu.ge/en/',
    baseReviewCount: 289,
    faculties: [
      {
        id: 'arts-sciences',
        name: {
          en: 'School of Arts and Sciences',
          ka: 'მეცნიერებათა და ხელოვნების ფაკულტეტი',
        },
        professorCount: 51,
        avgRating: 4.3,
      },
      {
        id: 'business-tech-ed',
        name: {
          en: 'School of Business, Technology and Education',
          ka: 'ბიზნესის, ტექნოლოგიისა და განათლების ფაკულტეტი',
        },
        professorCount: 44,
        avgRating: 4.4,
      },
      {
        id: 'natural-medicine',
        name: {
          en: 'School of Natural Sciences and Medicine',
          ka: 'საბუნებისმეტყველო მეცნიერებებისა და მედიცინის ფაკულტეტი',
        },
        professorCount: 38,
        avgRating: 4.1,
      },
      {
        id: 'school-of-law',
        name: { en: 'School of Law', ka: 'სამართლის სკოლა' },
        professorCount: 27,
        avgRating: 4.2,
      },
    ],
    professors: [
      {
        slug: 'tamar-lomidze-iliauni',
        name: { en: 'Tamar Lomidze (Demo)', ka: 'თამარ ლომიძე (დემო)' },
        facultyId: 'business-tech-ed',
        department: { en: 'Software Engineering', ka: 'პროგრამული ინჟინერია' },
        tag: { en: 'Practical projects', ka: 'პრაქტიკული პროექტები' },
        rating: 4.7,
        difficulty: 3.2,
        wouldTakeAgain: 92,
        reviewCount: 34,
      },
      {
        slug: 'davit-maisuradze-iliauni',
        name: { en: 'Davit Maisuradze (Demo)', ka: 'დავით მაისურაძე (დემო)' },
        facultyId: 'arts-sciences',
        department: { en: 'Sociology', ka: 'სოციოლოგია' },
        tag: { en: 'Open discussions', ka: 'თავისუფალი დისკუსიები' },
        rating: 4.4,
        difficulty: 2.7,
        wouldTakeAgain: 88,
        reviewCount: 22,
      },
      {
        slug: 'nino-chikovani-iliauni',
        name: { en: 'Nino Chikovani (Demo)', ka: 'ნინო ჩიქოვანი (დემო)' },
        facultyId: 'school-of-law',
        department: {
          en: 'Human Rights Law',
          ka: 'ადამიანის უფლებათა სამართალი',
        },
        tag: { en: 'Fast feedback', ka: 'სწრაფი უკუკავშირი' },
        rating: 4.5,
        difficulty: 3.5,
        wouldTakeAgain: 89,
        reviewCount: 19,
      },
    ],
    reviews: [
      {
        id: 'ilia-r1',
        date: '2026-11-28',
        facultyId: 'business-tech-ed',
        comment: {
          en: 'Modern labs, solid online course portal, and a welcoming student vibe. Cafeteria seating gets crowded between morning lectures, so plan a few extra minutes for coffee.',
          ka: 'თანამედროვე ლაბორატორიები, მოქნილი საგნების არჩევის სისტემა და მეგობრული გარემო. დილის ლექციებს შორის კაფეტერია გადატვირთულია.',
        },
        metrics: {
          reputation: 4,
          location: 4,
          opportunities: 4,
          facilities: 4,
          internet: 4,
          admin: 4,
          food: 4,
          clubs: 5,
          social: 5,
          happiness: 5,
          safety: 4,
        },
        helpful: 19,
        notHelpful: 1,
      },
      {
        id: 'ilia-r2',
        date: '2026-10-12',
        facultyId: 'arts-sciences',
        comment: {
          en: 'Flexible curriculum makes it easy to explore electives outside your major. Admin responds quicker than most public universities, and clubs host events nearly every week.',
          ka: 'მოქნილი პროგრამა საშუალებას გაძლევს შენს მიმართულებას გარეთაც აირჩიო საგნები. ადმინისტრაცია სწრაფად პასუხობს და კლუბებიც ყოველკვირეულად ატარებენ შეხვედრებს.',
        },
        metrics: {
          reputation: 4,
          location: 4,
          opportunities: 5,
          facilities: 4,
          internet: 4,
          admin: 4,
          food: 3,
          clubs: 4,
          social: 4,
          happiness: 4,
          safety: 5,
        },
        helpful: 12,
        notHelpful: 0,
      },
    ],
  },
  freeuni: {
    slug: 'freeuni',
    shortName: 'FreeUni',
    accentHex: '#0F766E',
    name: {
      en: 'Free University of Tbilisi',
      ka: 'თავისუფალი უნივერსიტეტი',
    },
    type: 'private',
    location: { en: 'Tbilisi', ka: 'თბილისი' },
    address: {
      en: '240 David Aghmashenebeli Alley',
      ka: 'დავით აღმაშენებლის ხეივანი 240',
    },
    founded: 2007,
    website: 'https://freeuni.edu.ge',
    baseReviewCount: 0,
    faculties: [],
    professors: [],
    reviews: [],
  },
};

export function getAllUniversitySlugs(): string[] {
  return Object.keys(UNIVERSITIES);
}

export function getUniversityBySlug(slug: string): University | undefined {
  return UNIVERSITIES[slug.toLowerCase()];
}

export function getComparisonPair(
  currentSlug: string,
): [University, University] {
  const rated = Object.values(UNIVERSITIES).filter((u) => u.reviews.length > 0);
  const currentRated = rated.find((u) => u.slug === currentSlug);

  if (currentRated) {
    const peer =
      rated.find((u) => u.slug !== currentRated.slug) ?? currentRated;
    return [currentRated, peer];
  }

  return [UNIVERSITIES.tsu, UNIVERSITIES.iliauni];
}

export function computeOverall(metrics: MetricScores): number {
  const sum = ALL_METRICS.reduce((acc, key) => acc + metrics[key], 0);
  return Number((sum / ALL_METRICS.length).toFixed(1));
}

export function computeAggregateMetrics(
  reviews: CampusReview[],
): MetricScores | null {
  if (!reviews.length) return null;

  const result = {} as MetricScores;
  for (const key of ALL_METRICS) {
    const sum = reviews.reduce((acc, review) => acc + review.metrics[key], 0);
    result[key] = Number((sum / reviews.length).toFixed(1));
  }
  return result;
}

export function scoreBoxClass(score: number): string {
  if (score >= 4.0) return 'bg-emerald-200 text-slate-900';
  if (score >= 3.0) return 'bg-amber-200 text-slate-900';
  return 'bg-rose-200 text-slate-900';
}

export function segmentColorClass(value: number): string {
  if (value >= 4) return 'bg-emerald-400';
  if (value >= 3) return 'bg-amber-300';
  return 'bg-rose-400';
}

const MONTHS_KA = [
  'იან',
  'თებ',
  'მარ',
  'აპრ',
  'მაი',
  'ივნ',
  'ივლ',
  'აგვ',
  'სექ',
  'ოქტ',
  'ნოე',
  'დეკ',
] as const;

const MONTHS_EN = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

export function formatReviewDate(isoDate: string, locale: string): string {
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return isoDate;

  if (locale === 'ka') {
    return `${day} ${MONTHS_KA[month - 1]}, ${year}`;
  }

  const suffix =
    day % 10 === 1 && day !== 11
      ? 'st'
      : day % 10 === 2 && day !== 12
        ? 'nd'
        : day % 10 === 3 && day !== 13
          ? 'rd'
          : 'th';

  return `${MONTHS_EN[month - 1]} ${day}${suffix}, ${year}`;
}
