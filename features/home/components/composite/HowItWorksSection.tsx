import { StepCard } from '../primitive/StepCard';
import type { HomeCopy } from '../../types';

interface HowItWorksSectionProps {
  copy: Pick<
    HomeCopy,
    | 'howTitle'
    | 'howSub'
    | 'step1Title'
    | 'step1Desc'
    | 'step2Title'
    | 'step2Desc'
    | 'step3Title'
    | 'step3Desc'
  >;
}

export function HowItWorksSection({ copy }: HowItWorksSectionProps) {
  return (
    <div className="bg-white border-y border-surface-border py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {copy.howTitle}
          </h2>
          <p className="text-sm text-slate-600 mt-2">{copy.howSub}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StepCard
            step={1}
            title={copy.step1Title}
            description={copy.step1Desc}
            accentBgClass="bg-brand-indigo"
          />
          <StepCard
            step={2}
            title={copy.step2Title}
            description={copy.step2Desc}
            accentBgClass="bg-brand-crimson"
          />
          <StepCard
            step={3}
            title={copy.step3Title}
            description={copy.step3Desc}
            accentBgClass="bg-rating-good"
          />
        </div>
      </div>
    </div>
  );
}
