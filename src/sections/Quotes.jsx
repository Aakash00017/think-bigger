import { QuoteCarousel } from '../components/common/QuoteCarousel';
import { GradientBackground } from '../components/common/GradientBackground';
import { QUOTES } from '../data/quotes';

export function Quotes() {
  return (
    <section
      id="quotes"
      className="relative scroll-mt-16 overflow-hidden bg-background px-6 py-24 sm:py-32"
    >
      <GradientBackground />
      <div className="relative mx-auto max-w-6xl">
        <p className="mb-14 text-center text-sm font-semibold uppercase tracking-[0.2em] text-accent-blue">
          In His Own Words
        </p>
        <QuoteCarousel quotes={QUOTES} />
      </div>
    </section>
  );
}
