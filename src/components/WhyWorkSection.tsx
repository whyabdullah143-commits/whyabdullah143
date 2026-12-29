import { motion } from 'framer-motion';
import {
  Briefcase,
  Compass,
  Handshake,
  Layers,
  Lightbulb,
  Puzzle,
} from 'lucide-react';
import { WHY_WORK_WITH_ME } from '../data/portfolioData';
import type { WhyWorkItem } from '../types/portfolio';
import { TiltCard } from './TiltCard';

function ValueIcon({ name }: { name: WhyWorkItem['icon'] }) {
  const cls = 'w-5 h-5 text-[#00D9C5]';
  switch (name) {
    case 'lightbulb':
      return <Lightbulb className={cls} />;
    case 'layers':
      return <Layers className={cls} />;
    case 'compass':
      return <Compass className={cls} />;
    case 'briefcase':
      return <Briefcase className={cls} />;
    case 'puzzle':
      return <Puzzle className={cls} />;
    case 'handshake':
      return <Handshake className={cls} />;
  }
}

export function WhyWorkSection() {
  return (
    <section
      id="why-me"
      className="relative z-10 py-24 md:py-32 px-5 sm:px-8 lg:px-12 border-t border-[#C4D0E3]/10"
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#00D9C5] tracking-wide">
            08. Why Work With Me
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-[#F5F7FA] text-balance leading-[1.12]">
            Principles behind every collaboration.
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {WHY_WORK_WITH_ME.map((item, idx) => (
            <motion.div
              key={item.index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.48, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
            >
              <TiltCard maxTilt={6} className="p-6 sm:p-7 h-full group">
                <div className="flex items-start justify-between gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#00D9C5]/10 border border-[#00D9C5]/22 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                    <ValueIcon name={item.icon} />
                  </div>
                  <span className="font-mono-tabular text-xs text-[#C4D0E3]/50">
                    {item.index}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-[#F5F7FA]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#C4D0E3]/78">
                  {item.description}
                </p>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
