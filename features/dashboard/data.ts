import type {
  Review,
  SavedProfessor,
  SelectOption,
  TagOption,
  University,
  UserProfile,
} from './types';

// Mock stand-in until features/dashboard/api.ts is wired up

export const MOCK_USER: UserProfile = {
  displayName: 'Nino G.',
  email: 'nino.g@tsu.ge',
  uniSlug: 'tsu',
  facultyId: 'exact-natural',
  year: '3',
  verifiedEdu: true,
};

export const UNIVERSITIES: University[] = [
  {
    slug: 'tsu',
    shortName: 'TSU',
    accentHex: '#1E3A8A',
    name: {
      en: 'Ivane Javakhishvili Tbilisi State University',
      ka: 'ივანე ჯავახიშვილის სახელობის თბილისის სახელმწიფო უნივერსიტეტი',
    },
  },
  {
    slug: 'iliauni',
    shortName: 'IliaUni',
    accentHex: '#C81E3A',
    name: {
      en: 'Ilia State University',
      ka: 'ილიას სახელმწიფო უნივერსიტეტი',
    },
  },
  {
    slug: 'freeuni',
    shortName: 'FreeUni',
    accentHex: '#0F766E',
    name: {
      en: 'Free University of Tbilisi',
      ka: 'თავისუფალი უნივერსიტეტი',
    },
  },
  {
    slug: 'gtu',
    shortName: 'GTU',
    accentHex: '#334155',
    name: {
      en: 'Georgian Technical University',
      ka: 'საქართველოს ტექნიკური უნივერსიტეტი',
    },
  },
  {
    slug: 'cu',
    shortName: 'CU',
    accentHex: '#991B1B',
    name: {
      en: 'Caucasus University',
      ka: 'კავკასიის უნივერსიტეტი',
    },
  },
  {
    slug: 'btu',
    shortName: 'BTU',
    accentHex: '#4338CA',
    name: {
      en: 'Business and Technology University',
      ka: 'ბიზნესისა და ტექნოლოგიების უნივერსიტეტი',
    },
  },
  {
    slug: 'tsmu',
    shortName: 'TSMU',
    accentHex: '#0369A1',
    name: {
      en: 'Tbilisi State Medical University',
      ka: 'თბილისის სახელმწიფო სამედიცინო უნივერსიტეტი',
    },
  },
  {
    slug: 'ibsu',
    shortName: 'IBSU',
    accentHex: '#1D4ED8',
    name: {
      en: 'International Black Sea University',
      ka: 'შავი ზღვის საერთაშორისო უნივერსიტეტი',
    },
  },
  {
    slug: 'ug',
    shortName: 'UG',
    accentHex: '#B45309',
    name: {
      en: 'University of Georgia',
      ka: 'საქართველოს უნივერსიტეტი',
    },
  },
];

export const AVAILABLE_TAGS: TagOption[] = [
  { id: 'clear', label: { en: 'Clear lectures', ka: 'გასაგები ლექციები' } },
  { id: 'fair', label: { en: 'Fair exams', ka: 'სამართლიანი გამოცდები' } },
  {
    id: 'projects',
    label: { en: 'Practical projects', ka: 'პრაქტიკული პროექტები' },
  },
  { id: 'feedback', label: { en: 'Fast feedback', ka: 'სწრაფი უკუკავშირი' } },
  { id: 'tough', label: { en: 'Tough grader', ka: 'მკაცრი შეფასება' } },
  { id: 'value', label: { en: 'High value', ka: 'მაღალი ხარისხი' } },
  {
    id: 'attendance',
    label: { en: 'Attendance matters', ka: 'დასწრება მნიშვნელოვანია' },
  },
  {
    id: 'engaging',
    label: { en: 'Engaging seminars', ka: 'საინტერესო სემინარები' },
  },
];

export const FACULTIES_OPTIONS: SelectOption[] = [
  {
    id: 'exact-natural',
    label: {
      en: 'Exact & Natural Sciences',
      ka: 'ზუსტ და საბუნებისმეტყველო მეცნიერებათა',
    },
  },
  { id: 'law', label: { en: 'Law', ka: 'იურიდიული' } },
  {
    id: 'economics-business',
    label: { en: 'Economics & Business', ka: 'ეკონომიკისა და ბიზნესის' },
  },
  {
    id: 'social-political',
    label: {
      en: 'Social & Political Sciences',
      ka: 'სოციალურ და პოლიტიკურ მეცნიერებათა',
    },
  },
  {
    id: 'computer-science',
    label: { en: 'Computer Science & IT', ka: 'კომპიუტერული მეცნიერება და IT' },
  },
  { id: 'medicine', label: { en: 'Medicine', ka: 'მედიცინის' } },
];

export const SAVED_UNI_FILTER_SLUGS = [
  'all',
  'tsu',
  'iliauni',
  'freeuni',
  'btu',
] as const;

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    type: 'professor',
    targetName: { en: 'Giorgi Beridze', ka: 'გიორგი ბერიძე' },
    uniSlug: 'tsu',
    courseCode: 'CS-204',
    date: '2026-12-10',
    status: 'published',
    quality: 4.8,
    difficulty: 3.1,
    wouldTakeAgain: true,
    tags: ['clear', 'fair'],
    helpful: 18,
    comment: {
      en: 'Explains data structures with real coding demos instead of reading slides. Midterm is completely fair if you actually finish the weekly lab assignments.',
      ka: 'მონაცემთა სტრუქტურებს რეალური კოდის მაგალითებით ხსნის და არა სლაიდების კითხვით. შუალედური სრულიად სამართლიანია, თუ ყოველკვირეულ ლაბორატორიულებს აკეთებ.',
    },
  },
  {
    id: 'rev-2',
    type: 'professor',
    targetName: { en: 'Tamar Lomidze', ka: 'თამარ ლომიძე' },
    uniSlug: 'iliauni',
    courseCode: 'SE-310',
    date: '2026-12-06',
    status: 'published',
    quality: 4.6,
    difficulty: 3.2,
    wouldTakeAgain: true,
    tags: ['projects', 'feedback'],
    helpful: 14,
    comment: {
      en: "Fast feedback on pull requests and team projects. Attendance isn't strictly micromanaged, though missing seminars makes the final sprint much harder.",
      ka: 'გუნდურ პროექტებზე სწრაფ უკუკავშირს იძლევა. დასწრებას მკაცრად არ აკონტროლებს, თუმცა სემინარების გაცდენა ფინალურ დავალებას ართულებს.',
    },
  },
  {
    id: 'rev-3',
    type: 'professor',
    targetName: { en: 'Nino Kapanadze', ka: 'ნინო კაპანაძე' },
    uniSlug: 'tsu',
    courseCode: 'LAW-108',
    date: '2026-11-22',
    status: 'under_review',
    quality: 4.3,
    difficulty: 3.9,
    wouldTakeAgain: true,
    tags: ['tough', 'value'],
    helpful: 5,
    comment: {
      en: 'Demanding grader, especially on case citations, yet you walk out actually understanding constitutional precedent and legal reasoning.',
      ka: 'მკაცრად აფასებს განსაკუთრებით ქეისების განხილვას, მაგრამ საგნის ბოლოს კონსტიტუციურ პრეცედენტებსა და სამართლებრივ მსჯელობას რეალურად იგებ.',
    },
  },
  {
    id: 'rev-4',
    type: 'campus',
    targetName: {
      en: 'Ivane Javakhishvili Tbilisi State University (TSU)',
      ka: 'ივანე ჯავახიშვილის სახელობის თბილისის სახელმწიფო უნივერსიტეტი (TSU)',
    },
    uniSlug: 'tsu',
    date: '2026-11-05',
    status: 'published',
    helpful: 24,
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
    comment: {
      en: 'Great location on Chavchavadze and strong reputation across Georgia. Some older buildings still feel dated and Wi-Fi drops during lectures, plus admin queues drag during registration week. Student clubs make up for a lot of it.',
      ka: 'ჭავჭავაძეზე საუკეთესო ლოკაცია და ძლიერი რეპუტაცია. ძველ კორპუსებში ინფრასტრუქტურა და Wi-Fi გასაუმჯობესებელია, რეგისტრაციის კვირაში კი ადმინისტრაციული რიგები იწელება. სტუდენტური კლუბები დიდი პლუსია.',
    },
  },
];

export const INITIAL_SAVED_PROFESSORS: SavedProfessor[] = [
  {
    slug: 'giorgi-beridze-tsu',
    name: { en: 'Giorgi Beridze', ka: 'გიორგი ბერიძე' },
    uniSlug: 'tsu',
    department: { en: 'Computer Science', ka: 'კომპიუტერული მეცნიერება' },
    courseCode: 'CS-204',
    rating: 4.8,
    difficulty: 3.1,
    wouldTakeAgain: 94,
    reviewCount: 48,
    priority: 'top',
    note: {
      en: 'Preferred morning lab — Section 1',
      ka: 'სასურველია დილის ლაბი — ჯგუფი 1',
    },
  },
  {
    slug: 'davit-tsiklauri-freeuni',
    name: { en: 'Davit Tsiklauri', ka: 'დავით წიკლაური' },
    uniSlug: 'freeuni',
    department: { en: 'Algorithms', ka: 'ალგორითმები' },
    courseCode: 'ALGO-201',
    rating: 4.9,
    difficulty: 4.1,
    wouldTakeAgain: 90,
    reviewCount: 41,
    priority: 'spring',
    note: {
      en: 'Hard exams, great lectures',
      ka: 'რთული გამოცდები, შესანიშნავი ლექციები',
    },
  },
  {
    slug: 'tamar-lomidze-iliauni',
    name: { en: 'Tamar Lomidze', ka: 'თამარ ლომიძე' },
    uniSlug: 'iliauni',
    department: { en: 'Software Engineering', ka: 'პროგრამული ინჟინერია' },
    courseCode: 'SE-310',
    rating: 4.7,
    difficulty: 3.2,
    wouldTakeAgain: 92,
    reviewCount: 34,
    priority: 'top',
    note: {
      en: 'Check group project schedule',
      ka: 'გადავამოწმო გუნდური პროექტის გრაფიკი',
    },
  },
  {
    slug: 'nino-kapanadze-tsu',
    name: { en: 'Nino Kapanadze', ka: 'ნინო კაპანაძე' },
    uniSlug: 'tsu',
    department: { en: 'Constitutional Law', ka: 'კონსტიტუციური სამართალი' },
    courseCode: 'LAW-108',
    rating: 4.5,
    difficulty: 3.9,
    wouldTakeAgain: 86,
    reviewCount: 62,
    priority: 'backup',
    note: {
      en: 'Elective backup option',
      ka: 'არჩევითი საგნის სათადარიგო ვარიანტი',
    },
  },
  {
    slug: 'ana-shergelashvili-btu',
    name: { en: 'Ana Shergelashvili', ka: 'ანა შერგელაშვილი' },
    uniSlug: 'btu',
    department: { en: 'Product Management', ka: 'პროდუქტის მენეჯმენტი' },
    courseCode: 'PM-105',
    rating: 4.6,
    difficulty: 2.6,
    wouldTakeAgain: 95,
    reviewCount: 27,
    priority: 'backup',
    note: {
      en: 'Light workload, strong feedback',
      ka: 'მსუბუქი დატვირთვა, კარგი უკუკავშირი',
    },
  },
];
