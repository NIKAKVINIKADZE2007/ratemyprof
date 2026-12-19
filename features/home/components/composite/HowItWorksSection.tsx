import { StepCard } from '../primitive/StepCard';
import type { HomeCopy } from '../../types';
import { useTranslations } from 'next-intl';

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

export function HowItWorksSection() {
  const t = useTranslations('home');
  return (
    <div className='bg-white border-y border-surface-border py-14'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center max-w-2xl mx-auto mb-10'>
          <h2 className='text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight'>
            {t('howTitle')}
          </h2>
          <p className='text-sm text-slate-600 mt-2'>{t('howSub')}</p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
          <StepCard
            step={1}
            title={t('step1Title')}
            description={t('step1Desc')}
            accentBgClass='bg-brand-indigo'
          />
          <StepCard
            step={2}
            title={t('step2Title')}
            description={t('step2Desc')}
            accentBgClass='bg-brand-crimson'
          />
          <StepCard
            step={3}
            title={t('step3Title')}
            description={t('step3Desc')}
            accentBgClass='bg-rating-good'
          />
        </div>
      </div>
    </div>
  );
}
