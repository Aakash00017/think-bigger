import { ScrollReveal } from './ScrollReveal';
import { GlassCard } from './GlassCard';
import { cn } from '../../lib/cn';

export function TimelineItem({ item, index, labelKey }) {
  const isEven = index % 2 === 0;

  return (
    <div
      className={cn(
        'relative flex flex-col gap-4 pl-9',
        'sm:flex-row sm:pl-0',
        isEven ? 'sm:flex-row' : 'sm:flex-row-reverse'
      )}
    >
      <div className="absolute left-0 top-1.5 h-6 w-6 rounded-full border-2 border-accent-blue bg-white dark:bg-background sm:left-1/2 sm:-translate-x-1/2" />

      <div className="hidden sm:block sm:w-1/2" />

      <ScrollReveal
        className="sm:w-1/2"
        y={isEven ? 24 : -24}
      >
        <GlassCard className="p-6" hover={false}>
          <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-accent-blue">
            {item[labelKey]}
          </p>
          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            {item.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {item.description}
          </p>
        </GlassCard>
      </ScrollReveal>
    </div>
  );
}
