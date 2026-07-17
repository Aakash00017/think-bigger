import { motion } from 'framer-motion';
import { SectionHeading } from '../components/common/SectionHeading';
import { GlassCard } from '../components/common/GlassCard';
import { staggerContainer, staggerItem } from '../components/common/ScrollReveal';
import { PrincipleIcon } from '../components/icons';
import { MINDSET_PRINCIPLES } from '../data/mindsetPrinciples';

export function Mindset() {
  return (
    <section
      id="mindset"
      className="relative scroll-mt-16 overflow-hidden bg-slate-50 px-6 py-24 dark:bg-background-surface sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Philosophy"
          title="The Mindset Behind The Mission"
          subtitle="Seven operating principles that turn ambitious ideas into engineered reality."
          className="mb-16"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {MINDSET_PRINCIPLES.map((principle) => (
            <motion.div key={principle.title} variants={staggerItem}>
              <GlassCard className="group h-full p-7">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 text-accent-blue transition-colors group-hover:text-accent-violet">
                  <PrincipleIcon name={principle.icon} className="h-6 w-6" />
                </div>
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  {principle.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {principle.description}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
