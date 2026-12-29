import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Monitor, Smartphone } from 'lucide-react';
import { BRAND_SHOWCASES } from '../data/portfolioData';
import type { BrandShowcase } from '../types/portfolio';
import { LiquidButton } from './LiquidButton';

function DeviceMockupStage({ brand }: { brand: BrandShowcase }) {
  const [view, setView] = useState<'both' | 'desktop' | 'mobile'>('both');
  const isApex = brand.id === 'apexplus';

  return (
    <div className="flex flex-col gap-4 h-full">
      {/* Subtle interactive view mode tabs */}
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono-tabular text-xs text-[#C4D0E3]/65">{brand.domain}</span>
        <div
          role="tablist"
          aria-label={`${brand.name} preview mode`}
          className="inline-flex items-center gap-1 p-1 rounded-full bg-[#080C14] border border-[#C4D0E3]/14"
        >
          {(['both', 'desktop', 'mobile'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              role="tab"
              aria-selected={view === mode}
              onClick={() => setView(mode)}
              className={`px-3 py-1 rounded-full text-[11px] font-medium capitalize transition-colors whitespace-nowrap ${
                view === mode
                  ? 'bg-[#00D9C5] text-[#080C14]'
                  : 'text-[#C4D0E3]/75 hover:text-[#F5F7FA]'
              }`}
            >
              {mode === 'desktop' ? (
                <span className="inline-flex items-center gap-1">
                  <Monitor className="w-3 h-3" /> Desktop
                </span>
              ) : mode === 'mobile' ? (
                <span className="inline-flex items-center gap-1">
                  <Smartphone className="w-3 h-3" /> Mobile
                </span>
              ) : (
                'Dual'
              )}
            </button>
          ))}
        </div>
      </div>

      {/* 3D Perspective Stage */}
      <div
        className="relative flex-1 min-h-[340px] sm:min-h-[390px] rounded-2xl border border-[#C4D0E3]/14 bg-[#080C14] overflow-hidden p-5 sm:p-7 flex items-center justify-center"
        style={{ perspective: '1200px' }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background: isApex
              ? 'radial-gradient(circle at 28% 22%, rgba(0,217,197,0.16) 0%, rgba(17,29,48,0.4) 48%, transparent 80%)'
              : 'radial-gradient(circle at 74% 25%, rgba(0,217,197,0.13) 0%, rgba(17,29,48,0.42) 48%, transparent 80%)',
          }}
        />

        {/* Desktop Browser Frame */}
        {(view === 'both' || view === 'desktop') && (
          <motion.div
            layout
            initial={{ opacity: 0, rotateY: isApex ? -8 : 8 }}
            whileInView={{ opacity: 1, rotateY: view === 'both' ? (isApex ? -6 : 6) : 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className={`relative z-10 rounded-xl border border-[#C4D0E3]/24 bg-[#0c1524] shadow-[0_28px_60px_rgba(0,0,0,0.72)] overflow-hidden ${
              view === 'both' ? 'w-[86%] sm:w-[82%] mr-auto' : 'w-full max-w-[540px]'
            }`}
          >
            {/* Browser chrome */}
            <div className="h-8 px-3 bg-[#111D30] border-b border-[#C4D0E3]/12 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2 h-2 rounded-full bg-[#C4D0E3]/30" />
                <span className="w-2 h-2 rounded-full bg-[#C4D0E3]/22" />
                <span className="w-2 h-2 rounded-full bg-[#C4D0E3]/15" />
              </div>
              <span className="font-mono-tabular text-[10px] text-[#C4D0E3]/70 truncate">
                https://{brand.domain}
              </span>
              <span className="w-4" />
            </div>

            {/* Simulated authentic site layout */}
            <div className="p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#C4D0E3]/10">
                <span className="font-display text-xs font-semibold text-[#F5F7FA] tracking-wide">
                  {brand.name.toUpperCase()}
                </span>
                <div className="hidden sm:flex items-center gap-3 text-[10px] text-[#C4D0E3]/65">
                  {brand.desktopPreview.navItems.map((nav) => (
                    <span key={nav}>{nav}</span>
                  ))}
                </div>
              </div>

              <div className="mt-4">
                <p className="text-[10px] text-[#00D9C5] font-mono-tabular">
                  {brand.desktopPreview.eyebrow}
                </p>
                <h4 className="mt-1 font-display text-base sm:text-lg font-semibold text-[#F5F7FA] leading-snug">
                  {brand.desktopPreview.headline}
                </h4>
                <p className="mt-1.5 text-[11px] leading-relaxed text-[#C4D0E3]/75 max-w-md">
                  {brand.desktopPreview.subline}
                </p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                {brand.desktopPreview.tiles.map((tile) => (
                  <div
                    key={tile.label}
                    className="rounded-lg border border-[#C4D0E3]/12 bg-[#111D30]/75 p-2.5"
                  >
                    <p className="text-[11px] font-medium text-[#F5F7FA]">{tile.label}</p>
                    <p className="mt-0.5 text-[10px] text-[#C4D0E3]/65">{tile.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Mobile Device Mockup */}
        {(view === 'both' || view === 'mobile') && (
          <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className={`rounded-[1.6rem] border-2 border-[#C4D0E3]/30 bg-[#080C14] p-2 shadow-[0_24px_55px_rgba(0,0,0,0.85)] ${
              view === 'both'
                ? 'absolute right-3 sm:right-5 bottom-4 w-[142px] sm:w-[168px] z-20'
                : 'relative z-20 w-[210px] sm:w-[225px]'
            }`}
          >
            {/* Speaker notch */}
            <div className="w-12 h-1 rounded-full bg-[#C4D0E3]/25 mx-auto mb-2 mt-0.5" aria-hidden="true" />
            <div className="rounded-[1.15rem] bg-[#111D30]/95 border border-[#C4D0E3]/12 p-3 flex flex-col gap-2.5">
              <div>
                <p className="font-display text-xs font-semibold text-[#F5F7FA]">
                  {brand.mobilePreview.title}
                </p>
                <p className="text-[9px] text-[#00D9C5]/90 mt-0.5">
                  {brand.mobilePreview.subtitle}
                </p>
              </div>
              <div className="space-y-1.5">
                {brand.mobilePreview.cards.map((c) => (
                  <div
                    key={c.title}
                    className="rounded-lg bg-[#080C14]/85 border border-[#C4D0E3]/10 p-2"
                  >
                    <p className="text-[10px] font-medium text-[#F5F7FA] leading-tight">
                      {c.title}
                    </p>
                    <p className="text-[9px] text-[#C4D0E3]/65 mt-0.5">{c.meta}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-full bg-[#00D9C5] text-[#080C14] text-center py-1.5 text-[9px] font-semibold">
                {brand.mobilePreview.cta}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export function BrandsSection() {
  return (
    <section
      id="brands"
      className="relative z-10 py-24 md:py-32 px-5 sm:px-8 lg:px-12 border-t border-[#C4D0E3]/10"
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#00D9C5] tracking-wide">03. My Brands</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-[#F5F7FA] text-balance leading-[1.12]">
            Building Brands. Creating Impact.
          </h2>
          <p className="mt-4 text-sm sm:text-[15px] text-[#C4D0E3]/82 leading-relaxed max-w-[58ch]">
            Independent digital ventures launched and operated with a focus on real offerings,
            practical accessibility, and clear online presentation.
          </p>
        </div>

        <div className="mt-16 space-y-16 md:space-y-24">
          {BRAND_SHOWCASES.map((brand, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <motion.article
                key={brand.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch pb-16 border-b border-[#C4D0E3]/10 last:border-b-0 last:pb-0"
              >
                {/* Brand Copy */}
                <div
                  className={`lg:col-span-5 flex flex-col justify-between ${
                    reversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-3 text-xs text-[#C4D0E3]/70">
                      <span className="font-mono-tabular text-[#00D9C5]">Brand {brand.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{brand.domain}</span>
                    </div>

                    <h3 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#F5F7FA] tracking-tight">
                      {brand.name}
                    </h3>
                    <p className="mt-2 text-xs text-[#00D9C5]/85">{brand.category}</p>

                    <p className="mt-5 text-[15px] leading-[1.75] text-[#C4D0E3]/85">
                      {brand.summary}
                    </p>

                    <div className="mt-6 space-y-4 border-t border-[#C4D0E3]/12 pt-5">
                      {brand.offerings.map((item) => (
                        <div key={item.title}>
                          <p className="text-sm font-medium text-[#F5F7FA]">{item.title}</p>
                          <p className="mt-0.5 text-xs sm:text-[13px] text-[#C4D0E3]/72 leading-relaxed">
                            {item.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <LiquidButton
                      href={brand.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="primary"
                      cursorLabel="Visit"
                    >
                      <span>Visit {brand.name}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </LiquidButton>
                  </div>
                </div>

                {/* Interactive 3D Device Mockups */}
                <div className={`lg:col-span-7 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}>
                  <DeviceMockupStage brand={brand} />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
