interface StepCardProps {
  step: number;
  title: string;
  description: string;
  accentBgClass: string;
}

export function StepCard({
  step,
  title,
  description,
  accentBgClass,
}: StepCardProps) {
  return (
    <div className="p-6 rounded-2xl bg-surface-bg border border-surface-border">
      <div
        className={`w-10 h-10 rounded-xl text-white font-extrabold flex items-center justify-center mb-4 ${accentBgClass}`}
      >
        {step}
      </div>
      <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
      <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
    </div>
  );
}
