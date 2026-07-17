import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export function LoadingScreen({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 1400;

    let frame;
    function tick(now) {
      const pct = Math.min(1, (now - start) / duration);
      setProgress(Math.floor(pct * 100));
      if (pct < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setDone(true);
      }
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <AnimatePresence onExitComplete={onFinish}>
      {!done && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-xl font-bold tracking-tight text-white"
          >
            Think<span className="text-accent-blue">Bigger</span>
          </motion.p>
          <div className="mt-6 h-px w-40 overflow-hidden bg-white/10">
            <motion.div
              className="h-full bg-gradient-to-r from-accent-blue to-accent-violet"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-3 font-mono text-xs text-slate-500">{progress}%</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
