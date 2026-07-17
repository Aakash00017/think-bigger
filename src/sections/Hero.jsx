import { motion } from 'framer-motion';
import { StarField } from '../components/common/StarField';
import { Button } from '../components/common/Button';
import { scrollToId } from '../lib/scrollTo';
import { getUnsplashUrl } from '../data/images';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen scroll-mt-16 items-center justify-center overflow-hidden bg-background"
    >
      <div className="absolute inset-0">
        <img
          src={getUnsplashUrl('heroStarfield', { w: 1920, q: 85 })}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
      </div>

      <StarField className="absolute inset-0" density={0.00018} />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center"
      >
        <motion.p
          variants={item}
          className="mb-6 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-accent-blue backdrop-blur"
        >
          An Unofficial Fan Tribute
        </motion.p>

        <motion.h1
          variants={item}
          className="text-balance font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl"
        >
          Think Bigger. <br className="hidden sm:block" />
          Build The Impossible.
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-6 max-w-2xl text-balance text-base text-slate-300 sm:text-lg md:text-xl"
        >
          A journey of innovation, persistence, engineering, and a relentless
          vision for the future.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <Button variant="primary" onClick={() => scrollToId('about')}>
            Explore Journey
          </Button>
          <Button variant="secondary" onClick={() => scrollToId('companies')}>
            Discover Innovations
          </Button>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex h-9 w-6 items-start justify-center rounded-full border border-white/25 p-1.5">
          <motion.div
            animate={{ y: [0, 10, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="h-1.5 w-1.5 rounded-full bg-white"
          />
        </div>
      </motion.div>
    </section>
  );
}
