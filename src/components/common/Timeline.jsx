import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { TimelineItem } from './TimelineItem';

export function Timeline({ items, labelKey = 'era' }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={containerRef} className="relative mx-auto max-w-3xl">
      <div className="absolute left-[11px] top-0 h-full w-px bg-white/10 sm:left-1/2 sm:-translate-x-1/2" />
      <motion.div
        className="absolute left-[11px] top-0 w-px origin-top bg-gradient-to-b from-accent-blue to-accent-violet sm:left-1/2 sm:-translate-x-1/2"
        style={{ scaleY, height: '100%' }}
      />

      <div className="flex flex-col gap-10">
        {items.map((item, index) => (
          <TimelineItem
            key={item.title}
            item={item}
            index={index}
            labelKey={labelKey}
          />
        ))}
      </div>
    </div>
  );
}
