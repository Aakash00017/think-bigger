import { motion } from 'framer-motion';
import { SectionHeading } from '../components/common/SectionHeading';
import { GlassCard } from '../components/common/GlassCard';
import { staggerContainer, staggerItem } from '../components/common/ScrollReveal';
import { CompanyGlyph } from '../components/icons';
import { COMPANIES } from '../data/companies';
import { getUnsplashUrl } from '../data/images';

export function Companies() {
  return (
    <section
      id="companies"
      className="scroll-mt-16 bg-white px-6 py-24 dark:bg-background sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Companies & Innovations"
          title="Engineering The Future, One Industry At A Time"
          subtitle="Five ventures, one thread: solve the problems that matter most, even when the timeline is measured in decades."
          className="mb-16"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {COMPANIES.map((company) => (
            <motion.div key={company.id} variants={staggerItem}>
              <GlassCard className="group h-full overflow-hidden">
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={getUnsplashUrl(company.image, { w: 800, q: 75 })}
                    alt={`${company.name} — ${company.tagline}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <div className="absolute bottom-3 left-4 flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-black/40 text-white backdrop-blur">
                    <CompanyGlyph id={company.id} className="h-5 w-5" />
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    {company.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-accent-blue">
                    {company.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {company.description}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-black/10 pt-4 dark:border-white/10">
                    {company.facts.map((fact) => (
                      <li
                        key={fact}
                        className="flex gap-2 text-xs leading-relaxed text-slate-500 dark:text-slate-500"
                      >
                        <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-accent-blue" />
                        {fact}
                      </li>
                    ))}
                  </ul>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
