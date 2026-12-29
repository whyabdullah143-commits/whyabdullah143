import { motion } from 'framer-motion';
import { JOURNEY_PILLARS } from '../data/portfolioData';

export function JourneySection() {
  return (
    <section
      id="journey"
      className="relative z-10 py-24 md:py-32 px-5 sm:px-8 lg:px-12 border-t border-[#C4D0E3]/10"
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#00D9C5] tracking-wide">
            07. Business Journey
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-[#F5F7FA] text-balance leading-[1.12]">
            From Ideas to Digital Impact
          </h2>
          <p className="mt-4 text-sm sm:text-[15px] text-[#C4D0E3]/80 leading-relaxed max-w-[56ch]">
            A connected vision bringing together software engineering, applied artificial
            intelligence, brand creation, and international digital commerce.
          </p>
        </div>

        {/* Connected Storytelling Timeline (zero invented dates or milestones) */}
        <div className="mt-16 relative">
          {/* Vertical center hairline on desktop, left rail on mobile */}
          <div
            aria-hidden="true"
            className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-[#00D9C5]/60 via-[#C4D0E3]/20 to-transparent"
          />

          <div className="space-y-10 md:space-y-14">
            {JOURNEY_PILLARS.map((pillar, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <motion.div
                  key={pillar.index}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                  className="relative grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-12 items-center"
                >
                  {/* Node marker */}
                  <div
                    aria-hidden="true"
                    className="absolute left-5 md:left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[#080C14] border-2 border-[#00D9C5] z-10 shadow-[0_0_16px_rgba(0,217,197,0.4)]"
                  />

                  <div
                    className={`pl-12 md:pl-0 ${
                      isLeft
                        ? 'md:pr-10 md:text-right'
                        : 'md:col-start-2 md:pl-10 md:text-left'
                    }`}
                  >
                    <div className="rounded-2xl obsidian-panel p-6 sm:p-7">
                      <span className="font-mono-tabular text-xs text-[#00D9C5]">
                        Chapter {pillar.index}
                      </span>
                      <h3 className="mt-2 font-display text-xl font-semibold text-[#F5F7FA]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#C4D0E3]/80">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
