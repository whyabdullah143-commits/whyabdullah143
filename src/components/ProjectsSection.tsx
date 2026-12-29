import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Expand, Monitor, Smartphone, X } from 'lucide-react';
import { BRAND_SHOWCASES } from '../data/portfolioData';
import type { BrandShowcase } from '../types/portfolio';
import { LiquidButton } from './LiquidButton';
import { TiltCard } from './TiltCard';

export function ProjectsSection() {
  const [activeProject, setActiveProject] = useState<BrandShowcase | null>(null);
  const [modalDevice, setModalDevice] = useState<'desktop' | 'mobile'>('desktop');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section
      id="projects"
      className="relative z-10 py-24 md:py-32 px-5 sm:px-8 lg:px-12 border-t border-[#C4D0E3]/10"
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-medium text-[#00D9C5] tracking-wide">
              06. Selected Projects
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-[#F5F7FA] text-balance leading-[1.12]">
              Live platforms engineered for real audiences.
            </h2>
          </div>
          <p className="text-sm text-[#C4D0E3]/75 max-w-sm">
            Inspect each featured platform in full preview or visit the live site directly.
          </p>
        </div>

        {/* Horizontally scrollable showcase track on compact viewports, clean balanced grid on desktop */}
        <div className="mt-12 flex lg:grid lg:grid-cols-2 gap-6 overflow-x-auto pb-4 lg:pb-0 snap-x snap-mandatory no-scrollbar">
          {BRAND_SHOWCASES.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="min-w-[88vw] sm:min-w-[520px] lg:min-w-0 snap-start"
            >
              <TiltCard
                maxTilt={5}
                cursorLabel="View"
                onClick={() => {
                  setModalDevice('desktop');
                  setActiveProject(project);
                }}
                className="p-6 sm:p-8 h-full group"
              >
                <div className="flex flex-col h-full justify-between gap-6">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono-tabular text-xs text-[#00D9C5]">
                        Project {project.index} · {project.domain}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs text-[#C4D0E3]/75 group-hover:text-[#00D9C5] transition-colors">
                        <Expand className="w-3.5 h-3.5" />
                        <span>Preview</span>
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl sm:text-3xl font-semibold text-[#F5F7FA]">
                      {project.name}
                    </h3>
                    <p className="mt-2 text-sm text-[#C4D0E3]/80 leading-relaxed">
                      {project.focusLine}
                    </p>

                    {/* Clean Visual Browser Card Snapshot */}
                    <div className="mt-6 rounded-xl border border-[#C4D0E3]/16 bg-[#080C14] overflow-hidden p-5 transition-transform duration-300 group-hover:scale-[1.015]">
                      <div className="flex items-center justify-between text-[11px] font-mono-tabular text-[#C4D0E3]/60 pb-3 border-b border-[#C4D0E3]/10">
                        <span>{project.desktopPreview.eyebrow}</span>
                        <span>Live Website</span>
                      </div>
                      <p className="mt-4 font-display text-lg font-medium text-[#F5F7FA]">
                        {project.desktopPreview.headline}
                      </p>
                      <div className="mt-4 grid grid-cols-2 gap-2.5">
                        {project.desktopPreview.tiles.slice(0, 4).map((t) => (
                          <div
                            key={t.label}
                            className="rounded-lg bg-[#111D30]/80 border border-[#C4D0E3]/10 px-3 py-2.5"
                          >
                            <p className="text-xs font-medium text-[#F5F7FA]">{t.label}</p>
                            <p className="text-[11px] text-[#C4D0E3]/62 mt-0.5">{t.note}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-[#C4D0E3]/10">
                    <span className="text-xs text-[#C4D0E3]/68">{project.category}</span>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#00D9C5] hover:text-[#F5F7FA] transition-colors whitespace-nowrap"
                    >
                      <span>Open Site</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Expandable Full-Screen Project Preview Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-[110] bg-[#080C14]/94 p-4 sm:p-8 flex items-center justify-center overflow-y-auto"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-3xl bg-[#0d1626] border border-[#C4D0E3]/20 shadow-[0_32px_90px_rgba(0,0,0,0.8)] overflow-hidden p-6 sm:p-9 my-auto"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono-tabular text-xs text-[#00D9C5]">
                    {activeProject.domain}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#F5F7FA]"
                  >
                    {activeProject.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#C4D0E3]/70">{activeProject.category}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project preview"
                  className="w-10 h-10 rounded-full border border-[#C4D0E3]/20 bg-[#111D30] flex items-center justify-center text-[#F5F7FA] hover:border-[#00D9C5] transition-colors shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-[#C4D0E3]/85 max-w-[68ch]">
                {activeProject.summary}
              </p>

              {/* Device Toggle */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#080C14] border border-[#C4D0E3]/15">
                  <button
                    type="button"
                    onClick={() => setModalDevice('desktop')}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium inline-flex items-center gap-1.5 transition-colors ${
                      modalDevice === 'desktop'
                        ? 'bg-[#00D9C5] text-[#080C14]'
                        : 'text-[#C4D0E3]/75 hover:text-[#F5F7FA]'
                    }`}
                  >
                    <Monitor className="w-3.5 h-3.5" /> Desktop View
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalDevice('mobile')}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium inline-flex items-center gap-1.5 transition-colors ${
                      modalDevice === 'mobile'
                        ? 'bg-[#00D9C5] text-[#080C14]'
                        : 'text-[#C4D0E3]/75 hover:text-[#F5F7FA]'
                    }`}
                  >
                    <Smartphone className="w-3.5 h-3.5" /> Mobile View
                  </button>
                </div>

                <LiquidButton
                  href={activeProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                >
                  <span>Visit Live Website</span>
                  <ArrowUpRight className="w-4 h-4" />
                </LiquidButton>
              </div>

              {/* Expanded Preview Frame */}
              <div className="mt-6 rounded-2xl border border-[#C4D0E3]/14 bg-[#080C14] p-6 flex justify-center">
                {modalDevice === 'desktop' ? (
                  <div className="w-full rounded-xl border border-[#C4D0E3]/20 bg-[#111D30]/80 p-6">
                    <p className="font-mono-tabular text-xs text-[#00D9C5]">
                      https://{activeProject.domain}
                    </p>
                    <h4 className="mt-2 font-display text-2xl font-semibold text-[#F5F7FA]">
                      {activeProject.desktopPreview.headline}
                    </h4>
                    <p className="mt-2 text-sm text-[#C4D0E3]/80 max-w-2xl">
                      {activeProject.desktopPreview.subline}
                    </p>
                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {activeProject.offerings.map((off) => (
                        <div
                          key={off.title}
                          className="rounded-xl bg-[#080C14]/85 border border-[#C4D0E3]/12 p-4"
                        >
                          <p className="text-sm font-medium text-[#F5F7FA]">{off.title}</p>
                          <p className="mt-1.5 text-xs text-[#C4D0E3]/72 leading-relaxed">
                            {off.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="w-[260px] rounded-[2rem] border-2 border-[#C4D0E3]/30 bg-[#080C14] p-3">
                    <div className="w-16 h-1.5 rounded-full bg-[#C4D0E3]/25 mx-auto mb-3" />
                    <div className="rounded-[1.4rem] bg-[#111D30] p-4 space-y-3">
                      <div>
                        <p className="font-display text-base font-semibold text-[#F5F7FA]">
                          {activeProject.mobilePreview.title}
                        </p>
                        <p className="text-xs text-[#00D9C5]">
                          {activeProject.mobilePreview.subtitle}
                        </p>
                      </div>
                      {activeProject.mobilePreview.cards.map((c) => (
                        <div
                          key={c.title}
                          className="rounded-xl bg-[#080C14] border border-[#C4D0E3]/12 p-3"
                        >
                          <p className="text-xs font-medium text-[#F5F7FA]">{c.title}</p>
                          <p className="text-[11px] text-[#C4D0E3]/68 mt-0.5">{c.meta}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
