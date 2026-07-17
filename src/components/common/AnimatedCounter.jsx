import { useEffect, useRef } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';

export function AnimatedCounter({ value, suffix = '', className }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: 1.5, bounce: 0 });

  useEffect(() => {
    if (isInView) motionValue.set(value);
  }, [isInView, value, motionValue]);

  const spanRef = useRef(null);

  useEffect(() => {
    return springValue.on('change', (latest) => {
      if (spanRef.current) {
        spanRef.current.textContent = Math.round(latest).toString() + suffix;
      }
    });
  }, [springValue, suffix]);

  return (
    <motion.span ref={ref} className={className}>
      <span ref={spanRef}>0{suffix}</span>
    </motion.span>
  );
}
