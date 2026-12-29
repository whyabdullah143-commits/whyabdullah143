import { motion } from 'framer-motion';
import { ABOUT_PARAGRAPHS, IDENTITY_CARDS, PERSONAL_INFO } from '../data/portfolioData';
import { TiltCard } from './TiltCard';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative z-10 py-24 md:py-32 px-5 sm:px-8 lg:px-12 border-t border-[#C4D0E3]/10"
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Editorial Heading & Secondary Portrait */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#00D9C5] tracking-wide">01. About Me</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-[#F5F7FA] text-balance leading-[1.12]">
              Engineering digital craft with business intent.
            </h2>

            <div className="mt-8 relative rounded-2xl overflow-hidden border border-[#C4D0E3]/16 aspect-[4/3] portrait-rim-frame">
              <img
                src={PERSONAL_INFO.portraitPath}
                alt="Mohammad Abdullah portrait"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top portrait-cinematic-img"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `
                    linear-gradient(to top, rgba(8,12,20,0.92) 0%, rgba(8,12,20,0.28) 42%, transparent 100%),
                    linear-gradient(135deg, rgba(0,217,197,0.18) 0%, transparent 38%)
                  `,
                }}
              />
              <div className="absolute bottom-0 inset-x-0 p-5">
                <p className="text-xs text-[#C4D0E3]/85">
                  Developer · Entrepreneur · Digital Business Strategist
                </p>
              </div>
            </div>
          </div>

          {/* Narrative Copy */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-5 pt-2 lg:pt-8">
            {ABOUT_PARAGRAPHS.map((para, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className={`leading-[1.75] max-w-[64ch] ${
                  idx === 0
                    ? 'text-lg sm:text-xl text-[#F5F7FA] font-medium'
                    : 'text-[15px] sm:text-base text-[#C4D0E3]/85'
                }`}
              >
                {para}
              </motion.p>
            ))}
          </div>
        </div>

        {/* Six Animated Identity Cards */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {IDENTITY_CARDS.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.48, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
            >
              <TiltCard maxTilt={6} className="p-6 h-full">
                <span className="font-mono-tabular text-xs text-[#00D9C5]/85">{card.index}.</span>
                <h3 className="mt-2.5 font-display text-lg font-semibold text-[#F5F7FA]">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#C4D0E3]/75">
                  {card.caption}
                </p>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
