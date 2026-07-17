import { SectionHeading } from '../components/common/SectionHeading';
import { NewsletterForm } from '../components/common/NewsletterForm';
import { SocialIcons } from '../components/common/SocialIcons';
import { GradientBackground } from '../components/common/GradientBackground';

export function Community() {
  return (
    <section
      id="community"
      className="relative scroll-mt-16 overflow-hidden bg-background px-6 py-24 sm:py-32"
    >
      <GradientBackground />
      <div className="relative mx-auto max-w-3xl text-center">
        <SectionHeading
          eyebrow="Join The Movement"
          title="Join The Vision"
          subtitle="Ambition is contagious. Follow along for stories of innovation, engineering, and the relentless pursuit of what's next — and start challenging your own limits."
          className="mb-10"
        />

        <NewsletterForm />

        <p className="mt-10 mb-6 text-xs uppercase tracking-[0.2em] text-slate-500">
          Follow The Movement
        </p>
        <SocialIcons />
      </div>
    </section>
  );
}
