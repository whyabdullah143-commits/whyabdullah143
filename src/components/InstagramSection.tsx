import { motion } from 'framer-motion';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { LiquidButton } from './LiquidButton';

export function InstagramSection() {
  return (
    <section
      id="social"
      className="relative z-10 py-20 md:py-24 px-5 sm:px-8 lg:px-12 border-t border-[#C4D0E3]/10"
    >
      <div className="max-w-[1280px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl obsidian-panel p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
        >
          <div className="flex items-start sm:items-center gap-5">
            <div className="w-16 h-16 rounded-2xl border border-[#00D9C5]/35 bg-[#080C14] flex items-center justify-center shrink-0">
              <Instagram className="w-7 h-7 text-[#00D9C5]" />
            </div>
            <div>
              <p className="text-xs font-medium text-[#00D9C5]">Connect on Instagram</p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#F5F7FA]">
                {PERSONAL_INFO.instagramHandle}
              </h2>
              <p className="mt-1.5 text-sm text-[#C4D0E3]/78 max-w-md">
                Follow along for updates on digital products, web builds, AI workflows, and brand
                launches from Mohammad Abdullah.
              </p>
            </div>
          </div>

          <LiquidButton
            href={PERSONAL_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="glass"
            cursorLabel="Follow"
          >
            <Instagram className="w-4 h-4 text-[#00D9C5]" />
            <span>Follow Me</span>
            <ArrowUpRight className="w-4 h-4" />
          </LiquidButton>
        </motion.div>
      </div>
    </section>
  );
}
