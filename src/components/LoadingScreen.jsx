import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const duration = 2000;
    const start = performance.now();

    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setProgress(Math.floor(eased * 100));

      if (p < 1) {
        requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setIsExiting(true);
          setTimeout(onComplete, 500);
        }, 200);
      }
    };

    requestAnimationFrame(tick);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-bg"
          exit={{ opacity: 0, scale: 1.01 }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div className="flex flex-col items-center gap-10 w-72">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="relative"
            >
              <span className="text-4xl font-extrabold tracking-tight text-text">
                KS<span className="text-accent">.</span>
              </span>
            </motion.div>

            {/* Skeleton placeholders */}
            <div className="w-full space-y-3">
              <div className="skeleton h-3 w-full rounded-full" />
              <div className="skeleton h-3 w-4/5 rounded-full" />
              <div className="skeleton h-3 w-3/5 rounded-full" />
              <div className="flex gap-2 mt-5">
                <div className="skeleton h-20 flex-1 rounded-xl" />
                <div className="skeleton h-20 flex-1 rounded-xl" />
                <div className="skeleton h-20 flex-1 rounded-xl" />
              </div>
              <div className="skeleton mt-3 h-28 w-full rounded-xl" />
            </div>

            {/* Progress */}
            <div className="w-full space-y-2">
              <div className="w-full h-[2px] bg-border rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-accent to-accent-light rounded-full"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-[11px] text-text-subtle font-mono text-center tracking-widest">
                {progress}%
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
