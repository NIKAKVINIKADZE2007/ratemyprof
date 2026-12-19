import type { ReactNode } from 'react';

interface StatCardProps {
  value: string;
  label: string;
  iconBgClass: string;
  iconTextClass: string;
  icon: ReactNode;
}

export function StatCard({
  value,
  label,
  iconBgClass,
  iconTextClass,
  icon,
}: StatCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-surface-border p-5 shadow-card flex items-center gap-4">
      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${iconBgClass} ${iconTextClass}`}
      >
        {icon}
      </div>
      <div>
        <p className="text-2xl font-extrabold text-slate-900">{value}</p>
        <p className="text-xs font-semibold text-slate-500">{label}</p>
      </div>
    </div>
  );
}
