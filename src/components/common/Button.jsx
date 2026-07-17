import { motion } from 'framer-motion';
import { cn } from '../../lib/cn';

export function Button({
  children,
  variant = 'primary',
  className,
  as: Component = 'button',
  ...rest
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-colors duration-300';

  const variants = {
    primary:
      'bg-gradient-to-r from-accent-blue to-accent-violet text-white shadow-glow hover:brightness-110',
    secondary:
      'border border-white/20 text-white hover:bg-white/10 dark:border-white/20 dark:text-white',
  };

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className="inline-block"
    >
      <Component className={cn(base, variants[variant], className)} {...rest}>
        {children}
      </Component>
    </motion.div>
  );
}
