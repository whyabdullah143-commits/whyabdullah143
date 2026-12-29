import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, MessageCircle, X } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export function WhatsAppWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-20 md:bottom-5 right-4 md:right-5 z-[72] flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="w-72 sm:w-80 rounded-2xl bg-[#0b1220]/96 border border-[#00D9C5]/30 shadow-[0_20px_50px_rgba(0,0,0,0.65)] p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-display text-sm font-semibold text-[#F5F7FA]">
                  {PERSONAL_INFO.fullName}
                </p>
                <p className="text-xs text-[#C4D0E3]/70 mt-0.5">Direct WhatsApp Inquiry</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close WhatsApp preview"
                className="w-7 h-7 rounded-full border border-[#C4D0E3]/15 flex items-center justify-center text-[#C4D0E3] hover:text-[#F5F7FA]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="mt-4 pt-4 border-t border-[#C4D0E3]/12">
              <p className="text-xs leading-relaxed text-[#C4D0E3]">
                Hello! Have a website, AI automation, or e-commerce project in mind? Start a direct
                conversation on WhatsApp.
              </p>
              <p className="mt-3 text-[11px] font-mono-tabular text-[#00D9C5]">
                {PERSONAL_INFO.whatsappNumber}
              </p>
            </div>

            <a
              href={PERSONAL_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-full liquid-glass-primary py-2.5 px-4 text-xs font-semibold whitespace-nowrap"
            >
              <span>Message on WhatsApp</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Open WhatsApp contact assistant"
        data-cursor="Chat"
        className="w-12 h-12 md:w-auto md:h-12 md:px-4 rounded-full liquid-glass-surface border-[#00D9C5]/40 inline-flex items-center justify-center gap-2 text-[#F5F7FA] hover:border-[#00D9C5]"
      >
        <MessageCircle className="w-5 h-5 text-[#00D9C5] shrink-0" />
        <span className="hidden md:inline text-xs font-medium whitespace-nowrap">WhatsApp</span>
      </button>
    </div>
  );
}
