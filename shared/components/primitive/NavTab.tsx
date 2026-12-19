'use client';

import { Link } from '@/features/i18/navigation';

interface NavTabProps {
  href: string;
  label: string;
  active: boolean;
  onClick?: () => void;
  className?: string;
}

export function NavTab({
  href,
  label,
  active,
  onClick,
  className = '',
}: NavTabProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-all ${
        active
          ? 'bg-white text-slate-900 shadow-sm'
          : 'text-slate-700 hover:text-slate-900'
      } ${className}`}
    >
      {label}
    </Link>
  );
}
