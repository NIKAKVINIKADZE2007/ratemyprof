import { getSegmentColor } from '../../utils';

interface SegmentMeterProps {
  label: string;
  value: number;
  interactive?: boolean;
  onChange?: (nextValue: number) => void;
}

export function SegmentMeter({
  label,
  value,
  interactive = false,
  onChange,
}: SegmentMeterProps) {
  const filled = Math.max(0, Math.min(5, Math.round(value)));
  const activeColor = getSegmentColor(value);

  return (
    <div className='flex items-center justify-between gap-2'>
      <span
        className={`text-xs truncate ${
          interactive ? 'font-bold text-ink' : 'font-semibold text-ink'
        }`}
      >
        {label}
      </span>

      <div className='flex items-center gap-1 shrink-0'>
        {[1, 2, 3, 4, 5].map((segment) => {
          const isFilled = segment <= filled;

          if (!interactive) {
            return (
              <span
                key={segment}
                className={`h-2.5 w-4 sm:w-5 rounded-[3px] ${
                  isFilled ? activeColor : 'bg-surface-border'
                }`}
              />
            );
          }

          return (
            <button
              key={segment}
              type='button'
              onClick={() => onChange?.(segment)}
              aria-label={`${label}: ${segment} / 5`}
              className={`w-7 h-5 rounded-[4px] transition cursor-pointer ${
                isFilled ? activeColor : 'bg-surface-border hover:bg-slate-300'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
