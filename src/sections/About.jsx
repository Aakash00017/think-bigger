import { SectionHeading } from '../components/common/SectionHeading';
import { Timeline } from '../components/common/Timeline';
import { BIO_TIMELINE } from '../data/bioTimeline';

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-16 bg-white px-6 py-24 dark:bg-background sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="The Journey"
          title="From Curious Kid to Relentless Builder"
          subtitle="Early life, self-directed learning, entrepreneurial beginnings, hard failures, and the lessons that shaped a career built on first principles."
          className="mb-20"
        />
        <Timeline items={BIO_TIMELINE} labelKey="era" />
      </div>
    </section>
  );
}
