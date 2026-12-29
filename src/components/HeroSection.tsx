import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { HERO_TITLES, PERSONAL_INFO } from '../data/portfolioData';
import { LiquidButton } from './LiquidButton';

interface HeroSectionProps {
  onExploreWork: () => void;
  onContact: () => void;
  ready: boolean;
}

export function HeroSection({ onExploreWork, onContact, ready }: HeroSectionProps) {
  const [titleIndex, setTitleIndex] = useState(0);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % HERO_TITLES.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'touch') return;
    const x = (e.clientX / window.innerWidth - 0.5) * 18;
    const y = (e.clientY / window.innerHeight - 0.5) * 14;
    setParallax({ x, y });
  };

  return (
    <section
      id="home"
      onPointerMove={handlePointerMove}
      className="relative z-10 min-h-[100svh] flex items-center pt-28 pb-16 md:pt-32 md:pb-24 px-5 sm:px-8 lg:px-12 overflow-x-clip"
    >
      <div className="max-w-[1280px] mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Typographic Anchor */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-sm font-medium text-[#C4D0E3]/80 tracking-wide"
            >
              <span>{PERSONAL_INFO.availability}</span>
              <span aria-hidden="true" className="mx-2.5 text-[#00D9C5]/60">
                ·
              </span>
              <span className="text-[#00D9C5]">{PERSONAL_INFO.heroKicker}</span>
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 font-display font-semibold text-metallic text-balance leading-[1.03] tracking-[-0.03em]"
              style={{ fontSize: 'clamp(2.65rem, 5.4vw, 4.75rem)' }}
            >
              Mohammad Abdullah
            </motion.h1>

            {/* Rotating Professional Titles */}
            <div className="mt-5 h-9 sm:h-10 overflow-hidden relative w-full">
              <AnimatePresence mode="wait">
                <motion.p
                  key={HERO_TITLES[titleIndex]}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-xl sm:text-2xl font-medium text-teal-gradient whitespace-nowrap"
                >
                  {HERO_TITLES[titleIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 text-[15px] sm:text-base leading-[1.7] text-[#C4D0E3]/88 max-w-[54ch]"
            >
              {PERSONAL_INFO.heroDescription}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <LiquidButton variant="primary" cursorLabel="Explore" onClick={onExploreWork}>
                <span>Explore My Work</span>
                <ArrowDownRight className="w-4 h-4" />
              </LiquidButton>

              <LiquidButton variant="glass" cursorLabel="Connect" onClick={onContact}>
                <span>Let&apos;s Work Together</span>
                <ArrowRight className="w-4 h-4" />
              </LiquidButton>
            </motion.div>

            {/* Quiet unboxed focus line */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={ready ? { opacity: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.34 }}
              className="mt-10 pt-6 border-t border-[#C4D0E3]/12 w-full max-w-lg flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#C4D0E3]/70"
            >
              <span>ApexPlus</span>
              <span aria-hidden="true" className="text-[#00D9C5]/50">/</span>
              <span>Zangi Mart</span>
              <span aria-hidden="true" className="text-[#00D9C5]/50">/</span>
              <span>Web &amp; AI Solutions</span>
              <span aria-hidden="true" className="text-[#00D9C5]/50">/</span>
              <span>US-Focused Digital Brands</span>
            </motion.div>
          </div>

          {/* Right Column: Original Portrait with Dark Cinematic Rim Lighting & Orbital Rings */}
          <div className="lg:col-span-5 flex items-center justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={ready ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.85, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[390px] sm:max-w-[430px] aspect-[4/5] flex items-center justify-center"
              style={{
                transform: `translate3d(${parallax.x * 0.4}px, ${parallax.y * 0.4}px, 0)`,
                transition: 'transform 180ms ease-out',
              }}
            >
              {/* Outer metallic orbital halo behind portrait */}
              <svg
                viewBox="0 0 460 460"
                className="absolute -inset-6 sm:-inset-10 w-[calc(100%+3rem)] sm:w-[calc(100%+5rem)] h-[calc(100%+3rem)] sm:h-[calc(100%+5rem)] pointer-events-none animate-orbit-slow opacity-70"
                fill="none"
                aria-hidden="true"
              >
                <ellipse
                  cx="230"
                  cy="230"
                  rx="208"
                  ry="165"
                  transform="rotate(-24 230 230)"
                  stroke="url(#heroOrbitTeal)"
                  strokeWidth="1"
                />
                <circle cx="412" cy="152" r="3" fill="#00D9C5" />
                <defs>
                  <linearGradient id="heroOrbitTeal" x1="20" y1="90" x2="440" y2="360">
                    <stop offset="0%" stopColor="#00D9C5" stopOpacity="0.55" />
                    <stop offset="50%" stopColor="#C4D0E3" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#00D9C5" stopOpacity="0.05" />
                  </linearGradient>
                </defs>
              </svg>

              <svg
                viewBox="0 0 460 460"
                className="absolute -inset-4 sm:-inset-7 w-[calc(100%+2rem)] sm:w-[calc(100%+3.5rem)] h-[calc(100%+2rem)] sm:h-[calc(100%+3.5rem)] pointer-events-none animate-orbit-reverse opacity-50"
                fill="none"
                aria-hidden="true"
              >
                <ellipse
                  cx="230"
                  cy="230"
                  rx="192"
                  ry="198"
                  stroke="#C4D0E3"
                  strokeOpacity="0.22"
                  strokeWidth="1"
                  strokeDasharray="4 12"
                />
              </svg>

              {/* Soft teal ambient backlight behind frame */}
              <div
                aria-hidden="true"
                className="absolute inset-6 rounded-[2rem] pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle at 68% 30%, rgba(0,217,197,0.28) 0%, rgba(17,29,48,0.18) 52%, transparent 78%)',
                  filter: 'blur(26px)',
                }}
              />

              {/* Dark Rim-Lit Portrait Container (preserves original image identically) */}
              <div className="relative z-10 w-full h-full rounded-[2rem] overflow-hidden border border-[#C4D0E3]/22 shadow-[0_28px_70px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(245,247,250,0.25)] portrait-rim-frame">
                {!imgFailed ? (
                  <img
                    src={PERSONAL_INFO.portraitPath}
                    alt="Portrait of Mohammad Abdullah, Developer, Entrepreneur and AI Innovator"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover object-top portrait-cinematic-img"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-[#111D30] p-8 text-center">
                    <span className="font-display text-5xl font-semibold text-metallic">MA</span>
                    <span className="mt-3 text-xs text-[#C4D0E3]/75">{PERSONAL_INFO.fullName}</span>
                  </div>
                )}

                {/* Deep midnight edge vignette + subtle Electric Teal rim sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: `
                      radial-gradient(circle at 52% 38%, transparent 32%, rgba(8,12,20,0.72) 82%, rgba(8,12,20,0.94) 100%),
                      linear-gradient(125deg, rgba(0,217,197,0.22) 0%, transparent 28%, transparent 74%, rgba(17,29,48,0.7) 100%),
                      linear-gradient(to top, rgba(8,12,20,0.92) 0%, rgba(8,12,20,0.34) 30%, transparent 56%)
                    `,
                  }}
                />

                {/* Subtle hairline inner rim highlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[2rem]"
                  style={{
                    boxShadow:
                      'inset -2px 0 24px rgba(0,217,197,0.18), inset 0 2px 24px rgba(196,208,227,0.1)',
                  }}
                />

                {/* Grounded editorial caption over measured dark scrim */}
                <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-display text-sm font-semibold text-[#F5F7FA]">
                      {PERSONAL_INFO.fullName}
                    </p>
                    <p className="text-xs text-[#C4D0E3]/80 mt-0.5">
                      Founder · ApexPlus &amp; Zangi Mart
                    </p>
                  </div>
                  <span className="font-mono-tabular text-[11px] text-[#00D9C5]/90 whitespace-nowrap">
                    PK · US
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
