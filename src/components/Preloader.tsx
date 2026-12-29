import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PERSONAL_INFO } from '../data/portfolioData';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(100);
      setVisible(false);
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 1250;
    let rafId = 0;

    const frame = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = window.requestAnimationFrame(frame);
      } else {
        window.setTimeout(() => {
          setVisible(false);
          onComplete();
        }, 180);
      }
    };

    rafId = window.requestAnimationFrame(frame);
    return () => window.cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading Mohammad Abdullah portfolio"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: 'blur(8px)' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          onClick={() => {
            setVisible(false);
            onComplete();
          }}
          className="fixed inset-0 z-[120] bg-[#080C14] flex flex-col items-center justify-center px-6 select-none overflow-hidden"
        >
          {/* Ambient radial glow */}
          <div
            aria-hidden="true"
            className="absolute w-[420px] h-[420px] rounded-full pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, rgba(0,217,197,0.14) 0%, rgba(17,29,48,0.2) 45%, transparent 72%)',
            }}
          />

          {/* Metallic light sweep */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-1/2 pointer-events-none animate-light-sweep"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(245,247,250,0.06) 50%, transparent 100%)',
            }}
          />

          <div className="relative z-10 flex flex-col items-center">
            {/* 3D-feel Metallic MA Monogram */}
            <motion.div
              initial={{ scale: 0.86, opacity: 0, rotateY: -22 }}
              animate={{ scale: 1, opacity: 1, rotateY: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-28 h-28 flex items-center justify-center mb-8"
              style={{ perspective: '600px' }}
            >
              <svg
                viewBox="0 0 120 120"
                className="absolute inset-0 w-full h-full animate-orbit-slow"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="60"
                  cy="60"
                  r="54"
                  stroke="rgba(196,208,227,0.2)"
                  strokeWidth="1"
                  strokeDasharray="6 10"
                />
                <circle cx="60" cy="6" r="2.5" fill="#00D9C5" />
              </svg>

              <svg
                viewBox="0 0 120 120"
                className="w-20 h-20 drop-shadow-[0_0_24px_rgba(0,217,197,0.24)]"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="maSilver" x1="0" y1="0" x2="120" y2="120">
                    <stop offset="0%" stopColor="#F5F7FA" />
                    <stop offset="55%" stopColor="#C4D0E3" />
                    <stop offset="100%" stopColor="#6B82A3" />
                  </linearGradient>
                  <linearGradient id="maTeal" x1="20" y1="20" x2="100" y2="100">
                    <stop offset="0%" stopColor="#5CECE0" />
                    <stop offset="100%" stopColor="#00A89B" />
                  </linearGradient>
                </defs>
                <motion.path
                  d="M22 86V34L42 64L62 34V86"
                  stroke="url(#maSilver)"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                />
                <motion.path
                  d="M68 86L83 34L98 86"
                  stroke="url(#maTeal)"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.75, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                />
                <motion.path
                  d="M73.5 69H92.5"
                  stroke="url(#maTeal)"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.4, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
                />
              </svg>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="font-display text-xl sm:text-2xl font-semibold tracking-[0.18em] text-[#F5F7FA] text-center"
            >
              {PERSONAL_INFO.fullName.toUpperCase()}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="mt-2.5 text-sm text-[#C4D0E3]/80 text-center"
            >
              {PERSONAL_INFO.tagline}
            </motion.p>

            {/* Progress Track */}
            <div className="mt-8 w-56 sm:w-64">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] text-[#C4D0E3]/65">Loading experience</span>
                <span className="font-mono-tabular text-xs text-[#00D9C5]">{progress}%</span>
              </div>
              <div className="h-[2px] w-full bg-[#111D30] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#C4D0E3] to-[#00D9C5] transition-[width] duration-100 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
