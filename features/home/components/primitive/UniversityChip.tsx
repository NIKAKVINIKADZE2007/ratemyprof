import Link from 'next/link';

interface UniversityChipProps {
  code: string;
  href: string;
}

export function UniversityChip({ code, href }: UniversityChipProps) {
  return (
    <Link
      href={href}
      className="px-3 py-1 rounded-full bg-slate-100 hover:bg-brand-indigo-soft hover:text-brand-indigo border border-slate-200/80 text-xs font-bold text-slate-700 transition-colors"
    >
      {code}
    </Link>
  );
}
