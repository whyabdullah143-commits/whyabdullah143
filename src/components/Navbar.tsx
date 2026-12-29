import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Briefcase,
  Compass,
  FolderKanban,
  Home,
  Instagram,
  Mail,
  Menu,
  User,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolioData';
import { LiquidButton } from './LiquidButton';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  audioPlaying: boolean;
  onToggleAudio: () => void;
  scrollProgress: number;
}

export function Navbar({
  activeSection,
  onNavigate,
  audioPlaying,
  onToggleAudio,
  scrollProgress,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      {/* Subtle Top Scroll Progress Hairline */}
      <div aria-hidden="true" className="fixed top-0 left-0 right-0 z-[90] h-[2px] bg-transparent pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-[#C4D0E3]/60 via-[#00D9C5] to-[#5CECE0]"
          style={{ width: `${Math.round(scrollProgress * 1000) / 10}%` }}
        />
      </div>

      {/* Desktop & Tablet Floating Navigation Bar (3 clean zones) */}
      <header className="fixed top-4 left-1/2 -translate-x-1/2 z-[80] w-[calc(100%-1.5rem)] max-w-[1280px]">
        <div className="h-14 md:h-16 px-4 md:px-6 rounded-full bg-[#080C14]/90 border border-[#C4D0E3]/16 shadow-[0_14px_40px_rgba(0,0,0,0.5)] flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Signature Personal Branding Button */}
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="inline-flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 group focus-visible:outline-none"
            aria-label="Mohammad Abdullah Home"
          >
            <svg
              viewBox="0 0 32 32"
              className="w-7 h-7 shrink-0"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="1"
                y="1"
                width="30"
                height="30"
                rx="8"
                fill="#111D30"
                stroke="#00D9C5"
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />
              <path
                d="M7 22V10L12 17.5L17 10V22"
                stroke="#F5F7FA"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M19 22L22.5 10L26 22"
                stroke="#00D9C5"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="font-display text-sm sm:text-[15px] font-semibold tracking-[0.1em] text-[#F5F7FA] group-hover:text-[#00D9C5] transition-colors whitespace-nowrap shrink-0">
              MOHAMMAD ABDULLAH
            </span>
          </button>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-5 text-[13px] font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                    isActive ? 'text-[#F5F7FA]' : 'text-[#C4D0E3]/75 hover:text-[#F5F7FA]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavUnderline"
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#00D9C5]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action (+ compact mobile menu button) */}
          <div className="flex items-center gap-2 shrink-0">
            <LiquidButton
              variant="primary"
              cursorLabel="Start"
              onClick={() => handleLinkClick('contact')}
              className="hidden sm:inline-flex px-4 py-2 text-xs md:px-5 md:py-2"
            >
              Hire Me
            </LiquidButton>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="xl:hidden w-10 h-10 rounded-full border border-[#C4D0E3]/20 bg-[#111D30]/75 flex items-center justify-center text-[#F5F7FA] hover:border-[#00D9C5]/60 transition-colors shrink-0"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Compact Floating Navigation Dock (respects 15% sticky height cap) */}
      <nav
        aria-label="Mobile quick navigation"
        className="md:hidden fixed bottom-3 left-1/2 -translate-x-1/2 z-[75] w-[calc(100%-1.5rem)] max-w-[380px] h-14 px-2 rounded-full bg-[#080C14]/94 border border-[#C4D0E3]/18 shadow-[0_14px_34px_rgba(0,0,0,0.65)] flex items-center justify-around"
      >
        {[
          { id: 'home', label: 'Home', Icon: Home },
          { id: 'about', label: 'About', Icon: User },
          { id: 'services', label: 'Services', Icon: Briefcase },
          { id: 'brands', label: 'Brands', Icon: FolderKanban },
          { id: 'contact', label: 'Contact', Icon: Mail },
        ].map(({ id, label, Icon }) => {
          const isActive = activeSection === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => handleLinkClick(id)}
              aria-label={label}
              className={`flex flex-col items-center justify-center gap-0.5 w-14 h-11 rounded-full transition-colors ${
                isActive ? 'text-[#00D9C5] bg-[#00D9C5]/10' : 'text-[#C4D0E3]/75'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-[10px] leading-none font-medium">{label}</span>
            </button>
          );
        })}
      </nav>

      {/* Slide-in Full Navigation Drawer (Tablet / Mobile) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] bg-[#080C14]/96 flex flex-col justify-between p-6 pt-24 pb-10 xl:hidden overflow-y-auto"
          >
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
              className="absolute top-6 right-5 w-11 h-11 rounded-full border border-[#C4D0E3]/25 bg-[#111D30] flex items-center justify-center text-[#F5F7FA]"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1 max-w-md w-full mx-auto">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.28 }}
                    onClick={() => handleLinkClick(item.id)}
                    className={`w-full flex items-center justify-between py-4 border-b border-[#C4D0E3]/10 text-left font-display text-2xl font-medium transition-colors ${
                      isActive ? 'text-[#00D9C5]' : 'text-[#F5F7FA] hover:text-[#00D9C5]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono-tabular text-xs text-[#C4D0E3]/55">
                      0{idx + 1}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            <div className="max-w-md w-full mx-auto mt-8 pt-6 border-t border-[#C4D0E3]/12 flex flex-col gap-4">
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={onToggleAudio}
                  className="inline-flex items-center gap-2 text-sm text-[#C4D0E3] hover:text-[#00D9C5] transition-colors py-2"
                >
                  {audioPlaying ? <Volume2 className="w-4 h-4 text-[#00D9C5]" /> : <VolumeX className="w-4 h-4" />}
                  <span>{audioPlaying ? 'Pause Ambient Audio' : 'Play Ambient Audio'}</span>
                </button>
                <a
                  href={PERSONAL_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#C4D0E3] hover:text-[#00D9C5] transition-colors py-2"
                >
                  <Instagram className="w-4 h-4" />
                  <span>{PERSONAL_INFO.instagramHandle}</span>
                </a>
              </div>
              <div className="flex items-center gap-3">
                <LiquidButton
                  variant="primary"
                  onClick={() => handleLinkClick('contact')}
                  className="flex-1 justify-center"
                >
                  <Compass className="w-4 h-4" />
                  <span>Start a Project</span>
                </LiquidButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
