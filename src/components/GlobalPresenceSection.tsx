import { useState } from 'react';
import { motion } from 'framer-motion';
import { GlobeFocus, GlobeScene } from './GlobeScene';

export function GlobalPresenceSection() {
  const [focus, setFocus] = useState<GlobeFocus>('overview');

  return (
    <section
      id="global"
      className="relative z-10 py-24 md:py-32 px-5 sm:px-8 lg:px-12 border-t border-[#C4D0E3]/10"
    >
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Narrative & Interactive Focus Controls */}
        <div className="lg:col-span-5">
          <p className="text-xs font-medium text-[#00D9C5] tracking-wide">04. Global Presence</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-[#F5F7FA] text-balance leading-[1.12]">
            Local Roots. Global Vision.
          </h2>
          <p className="mt-5 text-[15px] sm:text-base leading-[1.75] text-[#C4D0E3]/85 max-w-[46ch]">
            Creating digital experiences and building businesses for a connected world. Based in
            Pakistan, focused on collaborating with and building digital brands tailored to the
            United States and international audiences.
          </p>

          {/* Interactive Globe Focus Selector */}
          <div
            role="tablist"
            aria-label="Globe region focus"
            className="mt-8 inline-flex items-center gap-1 p-1 rounded-full bg-[#080C14] border border-[#C4D0E3]/16"
          >
            {(
              [
                { id: 'overview', label: 'Connected View' },
                { id: 'pakistan', label: 'Pakistan' },
                { id: 'us', label: 'United States' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={focus === tab.id}
                onClick={() => setFocus(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
                  focus === tab.id
                    ? 'bg-[#00D9C5] text-[#080C14]'
                    : 'text-[#C4D0E3]/80 hover:text-[#F5F7FA]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Factual Geographic Details */}
          <div className="mt-8 grid grid-cols-2 gap-6 pt-6 border-t border-[#C4D0E3]/12">
            <div>
              <p className="font-mono-tabular text-[11px] text-[#00D9C5]">30.38° N · 69.35° E</p>
              <p className="mt-1 font-display text-base font-semibold text-[#F5F7FA]">Pakistan</p>
              <p className="mt-1 text-xs text-[#C4D0E3]/72 leading-relaxed">
                Founder base &amp; digital operations hub.
              </p>
            </div>
            <div>
              <p className="font-mono-tabular text-[11px] text-[#00D9C5]">39.83° N · 98.58° W</p>
              <p className="mt-1 font-display text-base font-semibold text-[#F5F7FA]">
                United States
              </p>
              <p className="mt-1 text-xs text-[#C4D0E3]/72 leading-relaxed">
                Primary market focus for digital brands and web collaborations.
              </p>
            </div>
          </div>
        </div>

        {/* Interactive 3D Globe Canvas */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col items-center"
        >
          <GlobeScene focus={focus} />
          <p className="mt-2 text-xs text-[#C4D0E3]/55">
            Drag to rotate globe · Select a region to focus camera
          </p>
        </motion.div>
      </div>
    </section>
  );
}
