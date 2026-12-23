import type {
  LocaleCode,
  ProfessorDetail,
  ProfessorDetailTagKey,
  ProfessorReview,
  ProfessorStats,
  ReportReason,
} from './types';

export const ALL_TAGS: readonly ProfessorDetailTagKey[] = [
  'clearLectures',
  'fairExams',
  'toughGrader',
  'practicalProjects',
  'fastFeedback',
  'accessibleOutside',
  'participationMatters',
  'highValue',
] as const;

export const REPORT_REASONS: readonly ReportReason[] = [
  'spam',
  'offensive',
  'wrongProfessor',
  'personalInfo',
] as const;

// Mock professor profiles ported from the HTML professor-detail prototype.
// Replace with a real database/API lookup when the backend is ready.
export const PROFESSORS: Record<string, ProfessorDetail> = {
  'giorgi-beridze-tsu': {
    slug: 'giorgi-beridze-tsu',
    name: { en: 'Giorgi Beridze (Demo)', ka: 'გიორგი ბერიძე (დემო)' },
    title: { en: 'Associate Professor', ka: 'ასოცირებული პროფესორი' },
    universitySlug: 'tsu',
    universityShort: 'TSU',
    universityName: {
      en: 'Ivane Javakhishvili Tbilisi State University',
      ka: 'ივანე ჯავახიშვილის სახელობის თბილისის სახელმწიფო უნივერსიტეტი',
    },
    department: { en: 'Computer Science', ka: 'კომპიუტერული მეცნიერება' },
    courses: ['CS-204', 'CS-301', 'CS-105'],
    reviews: [
      {
        id: 'gb-1',
        courseCode: 'CS-204',
        date: '2026-12-10',
        quality: 5,
        difficulty: 3,
        wouldTakeAgain: true,
        forCredit: true,
        attendanceMandatory: false,
        grade: 'A',
        comment: {
          en: 'Explains data structures with live coding demos instead of reading slides. Midterm is completely fair if you finish the weekly lab assignments.',
          ka: 'მონაცემთა სტრუქტურებს რეალური კოდის მაგალითებით ხსნის და არა სლაიდების კითხვით. შუალედური სრულიად სამართლიანია, თუ ყოველკვირეულ ლაბორატორიულებს აკეთებ.',
        },
        tags: ['clearLectures', 'fairExams', 'practicalProjects'],
        helpful: 18,
        notHelpful: 1,
      },
      {
        id: 'gb-2',
        courseCode: 'CS-301',
        date: '2026-11-19',
        quality: 5,
        difficulty: 4,
        wouldTakeAgain: true,
        forCredit: true,
        attendanceMandatory: false,
        grade: 'B',
        comment: {
          en: 'Fast-paced algorithms class. Problem sets push you hard, yet office hours are genuinely helpful and he always replies to emails the same evening.',
          ka: 'სწრაფი ტემპის ალგორითმების კურსია. დავალებები რთულია, მაგრამ კონსულტაციებზე ძალიან გეხმარება და მეილებზეც იმავე საღამოს პასუხობს.',
        },
        tags: ['accessibleOutside', 'fastFeedback', 'highValue'],
        helpful: 14,
        notHelpful: 0,
      },
      {
        id: 'gb-3',
        courseCode: 'CS-204',
        date: '2026-10-08',
        quality: 4,
        difficulty: 3,
        wouldTakeAgain: true,
        forCredit: true,
        attendanceMandatory: true,
        grade: 'B',
        comment: {
          en: "Solid lectures and clear grading rubric. Final project takes real planning, so don't leave it to the last weekend before exams.",
          ka: 'კარგი ლექციები და გამჭვირვალე შეფასების კრიტერიუმები. ფინალური პროექტი დროს მოითხოვს, ბოლო კვირას ნუ გადადებთ.',
        },
        tags: ['clearLectures', 'practicalProjects'],
        helpful: 9,
        notHelpful: 1,
      },
      {
        id: 'gb-4',
        courseCode: 'CS-105',
        date: '2026-06-14',
        quality: 3,
        difficulty: 4,
        wouldTakeAgain: false,
        forCredit: true,
        attendanceMandatory: false,
        grade: 'C',
        comment: {
          en: 'Very knowledgeable, though beginners might struggle with the pace during the first three weeks if they have zero prior coding experience.',
          ka: 'ძალიან კომპეტენტურია, თუმცა დამწყებებისთვის პირველი სამი კვირა რთულია, თუ კოდთან შეხება საერთოდ არ გქონიათ.',
        },
        tags: ['toughGrader', 'highValue'],
        helpful: 6,
        notHelpful: 2,
      },
    ],
  },
  'nino-kapanadze-tsu': {
    slug: 'nino-kapanadze-tsu',
    name: { en: 'Nino Kapanadze (Demo)', ka: 'ნინო კაპანაძე (დემო)' },
    title: { en: 'Professor', ka: 'პროფესორი' },
    universitySlug: 'tsu',
    universityShort: 'TSU',
    universityName: {
      en: 'Ivane Javakhishvili Tbilisi State University',
      ka: 'ივანე ჯავახიშვილის სახელობის თბილისის სახელმწიფო უნივერსიტეტი',
    },
    department: { en: 'Constitutional Law', ka: 'კონსტიტუციური სამართალი' },
    courses: ['LAW-108', 'LAW-214'],
    reviews: [
      {
        id: 'nk-1',
        courseCode: 'LAW-108',
        date: '2026-11-29',
        quality: 4,
        difficulty: 4,
        wouldTakeAgain: true,
        forCredit: true,
        attendanceMandatory: true,
        grade: 'B',
        comment: {
          en: 'Demanding grader, especially on case citations, yet you walk out actually understanding constitutional precedent.',
          ka: 'მკაცრად აფასებს განსაკუთრებით ქეისების განხილვას, მაგრამ საგნის ბოლოს კონსტიტუციურ პრეცედენტებს რეალურად იგებ.',
        },
        tags: ['toughGrader', 'highValue', 'participationMatters'],
        helpful: 21,
        notHelpful: 2,
      },
      {
        id: 'nk-2',
        courseCode: 'LAW-214',
        date: '2026-10-15',
        quality: 3,
        difficulty: 4,
        wouldTakeAgain: false,
        forCredit: true,
        attendanceMandatory: true,
        grade: 'C',
        comment: {
          en: 'Very strict on seminar participation and attendance. Great depth of knowledge, just heavy weekly reading load.',
          ka: 'დასწრებასა და სემინარებში ჩართულობაზე ძალიან მკაცრია. საგანი საინტერესოა, უბრალოდ ყოველკვირეული საკითხავი ბევრია.',
        },
        tags: ['participationMatters', 'toughGrader'],
        helpful: 11,
        notHelpful: 3,
      },
      {
        id: 'nk-3',
        courseCode: 'LAW-108',
        date: '2026-06-20',
        quality: 4,
        difficulty: 3,
        wouldTakeAgain: true,
        forCredit: true,
        attendanceMandatory: true,
        grade: 'B',
        comment: {
          en: 'Clear exam structure and fair partial credit if your legal reasoning is well-argued.',
          ka: 'გამოცდის სტრუქტურა გასაგებია და არგუმენტირებულ მსჯელობაში ქულებს სამართლიანად წერს.',
        },
        tags: ['fairExams', 'clearLectures'],
        helpful: 8,
        notHelpful: 0,
      },
    ],
  },
  'levan-maisuradze-tsu': {
    slug: 'levan-maisuradze-tsu',
    name: { en: 'Levan Maisuradze (Demo)', ka: 'ლევან მაისურაძე (დემო)' },
    title: { en: 'Assistant Professor', ka: 'ასისტენტ-პროფესორი' },
    universitySlug: 'tsu',
    universityShort: 'TSU',
    universityName: {
      en: 'Ivane Javakhishvili Tbilisi State University',
      ka: 'ივანე ჯავახიშვილის სახელობის თბილისის სახელმწიფო უნივერსიტეტი',
    },
    department: { en: 'Macroeconomics', ka: 'მაკროეკონომიკა' },
    courses: ['ECON-202', 'ECON-101'],
    reviews: [],
  },
};

export function computeProfessorStats(reviews: ProfessorReview[]): ProfessorStats {
  const total = reviews.length;
  const dist: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };

  if (!total) {
    return {
      total: 0,
      avgQ: 0,
      avgD: 0,
      takeAgainPct: 0,
      dist,
      topTags: [],
    };
  }

  let qSum = 0;
  let dSum = 0;
  let again = 0;
  const tagMap: Partial<Record<ProfessorDetailTagKey, number>> = {};

  for (const review of reviews) {
    qSum += review.quality;
    dSum += review.difficulty;
    if (review.wouldTakeAgain) again++;
    dist[review.quality] = (dist[review.quality] || 0) + 1;
    for (const tag of review.tags) {
      tagMap[tag] = (tagMap[tag] || 0) + 1;
    }
  }

  const topTags = Object.entries(tagMap)
    .sort((a, b) => (b[1] ?? 0) - (a[1] ?? 0))
    .slice(0, 6) as [ProfessorDetailTagKey, number][];

  return {
    total,
    avgQ: qSum / total,
    avgD: dSum / total,
    takeAgainPct: Math.round((again / total) * 100),
    dist,
    topTags,
  };
}

export function toneBoxClass(value: number): string {
  if (value >= 4) return 'bg-emerald-200 text-emerald-900';
  if (value >= 3) return 'bg-amber-200 text-amber-900';
  return 'bg-rose-200 text-rose-900';
}

export function starBarClass(star: number): string {
  if (star >= 4) return 'bg-emerald-500';
  if (star === 3) return 'bg-amber-500';
  return 'bg-rose-500';
}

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

export function formatProfessorDate(
  isoDate: string,
  locale: LocaleCode,
): string {
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return isoDate;
  const monthName = (locale === 'ka' ? MONTHS_KA : MONTHS_EN)[month - 1];
  return `${monthName} ${day}, ${year}`;
}

export function getProfessorDetailBySlug(
  slug: string,
): ProfessorDetail | undefined {
  return PROFESSORS[slug.toLowerCase()];
}

export function getProfessorDetailSlugs(): string[] {
  return Object.keys(PROFESSORS);
}
