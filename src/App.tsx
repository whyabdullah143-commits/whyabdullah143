import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AboutSection } from './components/AboutSection';
import { AmbientScene } from './components/AmbientScene';
import { AudioWidget } from './components/AudioWidget';
import { BrandsSection } from './components/BrandsSection';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ExpertiseSection } from './components/ExpertiseSection';
import { Footer } from './components/Footer';
import { GlobalPresenceSection } from './components/GlobalPresenceSection';
import { HeroSection } from './components/HeroSection';
import { InstagramSection } from './components/InstagramSection';
import { JourneySection } from './components/JourneySection';
import { Navbar } from './components/Navbar';
import { OwnerInboxModal } from './components/OwnerInboxModal';
import { Preloader } from './components/Preloader';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { WhyWorkSection } from './components/WhyWorkSection';
import { NAV_ITEMS } from './data/portfolioData';
import { ambientAudio } from './lib/audioEngine';
import type { InquiryService } from './types/portfolio';

gsap.registerPlugin(ScrollTrigger);

const AUDIO_VOL_KEY = 'ma_portfolio_audio_volume';
const AUDIO_PREF_KEY = 'ma_portfolio_audio_pref';

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [preselectedService, setPreselectedService] = useState<InquiryService | null>(null);
  const [inboxOpen, setInboxOpen] = useState(false);

  const [audioPlaying, setAudioPlaying] = useState(false);
  const [audioVolume, setAudioVolume] = useState<number>(() => {
    if (typeof window === 'undefined') return 0.28;
    const saved = Number(window.localStorage.getItem(AUDIO_VOL_KEY));
    return Number.isFinite(saved) && saved >= 0 && saved <= 1 ? saved : 0.28;
  });

  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis smooth inertial scrolling + GSAP ScrollTrigger bridge
  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', () => {
      ScrollTrigger.update();
    });

    const rafCb = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(rafCb);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(rafCb);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Scroll progress & active section tracking
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));

      const marker = window.scrollY + window.innerHeight * 0.34;
      let current = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= marker) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Canonical URL sync for SEO
  useEffect(() => {
    const existing = document.querySelector('link[rel="canonical"]');
    if (!existing) {
      const link = document.createElement('link');
      link.rel = 'canonical';
      link.href = `${window.location.origin}${window.location.pathname}`;
      document.head.appendChild(link);
    }
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -24, duration: 1.0 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleInquireService = useCallback(
    (service: InquiryService) => {
      setPreselectedService(service);
      handleNavigate('contact');
    },
    [handleNavigate],
  );

  const handleToggleAudio = useCallback(async () => {
    if (audioPlaying) {
      ambientAudio.stop();
      setAudioPlaying(false);
      try {
        window.localStorage.setItem(AUDIO_PREF_KEY, 'off');
      } catch {
        // ignore storage errors
      }
    } else {
      const ok = await ambientAudio.start(audioVolume);
      setAudioPlaying(ok);
      try {
        window.localStorage.setItem(AUDIO_PREF_KEY, ok ? 'on' : 'off');
      } catch {
        // ignore storage errors
      }
    }
  }, [audioPlaying, audioVolume]);

  const handleVolumeChange = useCallback((val: number) => {
    setAudioVolume(val);
    ambientAudio.setVolume(val);
    try {
      window.localStorage.setItem(AUDIO_VOL_KEY, String(val));
    } catch {
      // ignore storage errors
    }
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  return (
    <ErrorBoundary>
      <div className="relative min-h-screen bg-[#080C14] text-[#F5F7FA] overflow-x-clip">
        {/* Persistent Three.js Atmospheric 3D Engine */}
        <AmbientScene />

        {/* Short Cinematic Arrival Preloader */}
        <Preloader onComplete={handlePreloaderComplete} />

        {/* Desktop-only Custom Magnetic Cursor */}
        <CustomCursor />

        {/* Floating Glass Navigation & Mobile Dock */}
        <Navbar
          activeSection={activeSection}
          onNavigate={handleNavigate}
          audioPlaying={audioPlaying}
          onToggleAudio={() => void handleToggleAudio()}
          scrollProgress={scrollProgress}
        />

        {/* Main Continuous Storytelling Flow */}
        <main className="relative z-10">
          <HeroSection
            ready={preloaderDone}
            onExploreWork={() => handleNavigate('brands')}
            onContact={() => handleNavigate('contact')}
          />
          <AboutSection />
          <ServicesSection onInquireService={handleInquireService} />
          <BrandsSection />
          <GlobalPresenceSection />
          <ExpertiseSection />
          <ProjectsSection />
          <JourneySection />
          <WhyWorkSection />
          <InstagramSection />
          <ContactSection
            preselectedService={preselectedService}
            onClearPreselected={() => setPreselectedService(null)}
          />
        </main>

        <Footer onNavigate={handleNavigate} onOpenInbox={() => setInboxOpen(true)} />

        {/* Floating Ambient Audio Control */}
        <AudioWidget
          playing={audioPlaying}
          volume={audioVolume}
          onToggle={() => void handleToggleAudio()}
          onVolumeChange={handleVolumeChange}
        />

        {/* Floating WhatsApp Concierge */}
        <WhatsAppWidget />

        {/* Protected Owner Inquiry Inbox */}
        <OwnerInboxModal open={inboxOpen} onClose={() => setInboxOpen(false)} />
      </div>
    </ErrorBoundary>
  );
}
