import { SectionHeading } from '../components/common/SectionHeading';
import { Timeline } from '../components/common/Timeline';
import { ACHIEVEMENTS } from '../data/achievements';

export function Achievements() {
  return (
    <section
      id="achievements"
      className="scroll-mt-16 bg-slate-50 px-6 py-24 dark:bg-background-surface sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Milestones"
          title="A Track Record Of Firsts"
          subtitle="From a city-guide startup to reusable orbital rockets — a timeline of compounding achievement."
          className="mb-20"
        />
        <Timeline items={ACHIEVEMENTS} labelKey="year" />
      </div>
    </section>
  );
}
