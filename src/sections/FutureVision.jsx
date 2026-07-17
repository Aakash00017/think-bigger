import { motion } from 'framer-motion';
import { SectionHeading } from '../components/common/SectionHeading';
import { staggerContainer, staggerItem } from '../components/common/ScrollReveal';
import { PrincipleIcon } from '../components/icons';
import { FUTURE_VISION } from '../data/futureVision';
import { getUnsplashUrl } from '../data/images';

export function FutureVision() {
  return (
    <section
      id="future"
      className="relative scroll-mt-16 overflow-hidden bg-background px-6 py-24 sm:py-32"
    >
      <div className="absolute inset-0">
        <img
          src={getUnsplashUrl('futureCity', { w: 1920, q: 70 })}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="What Comes Next"
          title="Building The Future"
          subtitle="A civilization that spans planets, runs on clean energy, and treats artificial intelligence as a tool for human flourishing."
          className="mb-16"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5"
        >
          {FUTURE_VISION.map((concept) => (
            <motion.div
              key={concept.title}
              variants={staggerItem}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10"
            >
              <img
                src={getUnsplashUrl(concept.image, { w: 600, q: 70 })}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-40 transition-opacity duration-500 group-hover:opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/20" />
              <div className="relative flex h-full min-h-[220px] flex-col justify-end p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-accent-blue backdrop-blur">
                  <PrincipleIcon name={concept.icon} className="h-5 w-5" />
                </div>
                <h3 className="font-display text-base font-semibold text-white">
                  {concept.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  {concept.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
