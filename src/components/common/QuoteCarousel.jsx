import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useInterval } from '../../hooks/useInterval';
import { ChevronLeftIcon, ChevronRightIcon } from '../icons';
import { cn } from '../../lib/cn';

export function QuoteCarousel({ quotes, autoplayMs = 6000 }) {
  const [[index, direction], setIndex] = useState([0, 0]);
  const [paused, setPaused] = useState(false);

  const go = useCallback(
    (dir) => {
      setIndex(([current]) => {
        const next = (current + dir + quotes.length) % quotes.length;
        return [next, dir];
      });
    },
    [quotes.length]
  );

  useInterval(() => {
    if (!paused) go(1);
  }, autoplayMs);

  const quote = quotes[index];

  const variants = {
    enter: (dir) => ({ opacity: 0, x: dir >= 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0 },
    exit: (dir) => ({ opacity: 0, x: dir >= 0 ? -60 : 60 }),
  };

  return (
    <div
      className="relative mx-auto max-w-3xl text-center"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative min-h-[220px] sm:min-h-[180px]">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.blockquote
            key={index}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-4"
          >
            <p className="text-balance font-display text-2xl font-semibold leading-snug text-white sm:text-3xl">
              &ldquo;{quote.text}&rdquo;
            </p>
            <cite className="text-sm not-italic tracking-wide text-accent-blue">
              {quote.context}
            </cite>
          </motion.blockquote>
        </AnimatePresence>
      </div>

      <div className="mt-6 flex items-center justify-center gap-6">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous quote"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition hover:bg-white/10"
        >
          <ChevronLeftIcon className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2">
          {quotes.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex([i, i > index ? 1 : -1])}
              aria-label={`Go to quote ${i + 1}`}
              className={cn(
                'h-1.5 rounded-full transition-all',
                i === index ? 'w-6 bg-accent-blue' : 'w-1.5 bg-white/25'
              )}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next quote"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition hover:bg-white/10"
        >
          <ChevronRightIcon className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
