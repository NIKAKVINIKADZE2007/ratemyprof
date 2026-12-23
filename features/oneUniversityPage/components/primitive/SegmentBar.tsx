import { segmentColorClass } from '../../data';

interface SegmentBarProps {
  value: number;
}

export function SegmentBar({ value }: SegmentBarProps) {
  const filled = Math.max(0, Math.min(5, Math.round(value)));
  const activeClass = segmentColorClass(value);

  return (
    <div className='flex items-center gap-1 shrink-0' aria-hidden='true'>
      {[1, 2, 3, 4, 5].map((segment) => (
        <span
          key={segment}
          className={`h-3.5 w-6 sm:w-7 rounded-[3px] ${
            segment <= filled ? activeClass : 'bg-slate-200'
          }`}
        />
      ))}
    </div>
  );
}
