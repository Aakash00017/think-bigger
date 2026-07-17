import { motion } from 'framer-motion';
import { cn } from '../../lib/cn';

export function GlassCard({ children, className, hover = true, ...rest }) {
  return (
    <motion.div
      className={cn(
        'rounded-2xl border backdrop-blur-xl',
        'border-black/10 bg-black/[0.03] dark:border-white/10 dark:bg-white/[0.04]',
        'shadow-[0_1px_0_0_rgba(255,255,255,0.06)_inset]',
        className
      )}
      whileHover={
        hover ? { y: -6, scale: 1.015, transition: { duration: 0.25 } } : undefined
      }
      {...rest}
    >
      {children}
    </motion.div>
  );
}
