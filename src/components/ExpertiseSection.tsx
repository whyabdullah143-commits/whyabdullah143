import { useState } from 'react';
import { motion } from 'framer-motion';
import { EXPERTISE_ITEMS } from '../data/portfolioData';
import type { ExpertiseItem } from '../types/portfolio';
import { TiltCard } from './TiltCard';

const CATEGORIES: Array<'All' | ExpertiseItem['category']> = [
  'All',
  'Engineering',
  'Intelligence',
  'Commerce',
  'Creative',
];

export function ExpertiseSection() {
  const [selected, setSelected] = useState<'All' | ExpertiseItem['category']>('All');

  const visible =
    selected === 'All'
      ? EXPERTISE_ITEMS
      : EXPERTISE_ITEMS.filter((item) => item.category === selected);

  return (
    <section
      id="expertise"
      className="relative z-10 py-24 md:py-32 px-5 sm:px-8 lg:px-12 border-t border-[#C4D0E3]/10"
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-medium text-[#00D9C5] tracking-wide">
              05. Technical Expertise
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-[#F5F7FA] text-balance leading-[1.12] max-w-xl">
              Core disciplines across engineering, AI, commerce, and design.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter expertise categories"
            className="flex flex-wrap items-center gap-1 p-1 rounded-full bg-[#080C14] border border-[#C4D0E3]/14 self-start lg:self-auto"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selected === cat}
                onClick={() => setSelected(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
                  selected === cat
                    ? 'bg-[#00D9C5] text-[#080C14]'
                    : 'text-[#C4D0E3]/75 hover:text-[#F5F7FA]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Disciplines Grid (zero fabricated percentages or years) */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {visible.map((item, idx) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, delay: idx * 0.03, ease: [0.16, 1, 0.3, 1] }}
            >
              <TiltCard maxTilt={5} className="p-5 h-full flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-medium text-[#00D9C5]/85">{item.category}</span>
                  <h3 className="mt-2 font-display text-base font-semibold text-[#F5F7FA] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#C4D0E3]/72">{item.summary}</p>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* Subtle editorial marquee divider */}
        <div className="mt-16 overflow-hidden border-y border-[#C4D0E3]/10 py-4 select-none" aria-hidden="true">
          <div className="flex w-max animate-marquee-track gap-10 text-sm font-display text-[#C4D0E3]/48 whitespace-nowrap">
            {[...EXPERTISE_ITEMS, ...EXPERTISE_ITEMS].map((item, i) => (
              <span key={`${item.id}-${i}`} className="inline-flex items-center gap-10">
                <span>{item.title}</span>
                <span className="text-[#00D9C5]/50">·</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
