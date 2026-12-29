import { ArrowUp, ArrowUpRight, Lock } from 'lucide-react';
import { BRAND_SHOWCASES, NAV_ITEMS, PERSONAL_INFO, SERVICES } from '../data/portfolioData';

interface FooterProps {
  onNavigate: (id: string) => void;
  onOpenInbox: () => void;
}

export function Footer({ onNavigate, onOpenInbox }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-[#C4D0E3]/12 bg-[#080C14]/92 pt-16 pb-24 md:pb-12 px-5 sm:px-8 lg:px-12">
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#C4D0E3]/10">
          {/* Identity */}
          <div className="md:col-span-4">
            <p className="font-display text-lg font-semibold tracking-[0.1em] text-[#F5F7FA]">
              MOHAMMAD ABDULLAH
            </p>
            <p className="mt-2 text-sm text-[#00D9C5]/90">
              Developer. Entrepreneur. Innovator.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-[#C4D0E3]/68 max-w-xs">
              {PERSONAL_INFO.focusStatement}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2">
            <p className="text-xs font-semibold text-[#F5F7FA]">Navigation</p>
            <ul className="mt-4 space-y-2.5 text-xs text-[#C4D0E3]/75">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="hover:text-[#00D9C5] transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-[#F5F7FA]">Services</p>
            <ul className="mt-4 space-y-2.5 text-xs text-[#C4D0E3]/75">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate('services')}
                    className="hover:text-[#00D9C5] transition-colors text-left"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Brands & Direct */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-[#F5F7FA]">Brands &amp; Connect</p>
            <ul className="mt-4 space-y-2.5 text-xs text-[#C4D0E3]/75">
              {BRAND_SHOWCASES.map((b) => (
                <li key={b.id}>
                  <a
                    href={b.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#00D9C5] transition-colors"
                  >
                    <span>{b.name}</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={PERSONAL_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#00D9C5] transition-colors"
                >
                  <span>Instagram ({PERSONAL_INFO.instagramHandle})</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href={PERSONAL_INFO.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#00D9C5] transition-colors"
                >
                  WhatsApp ({PERSONAL_INFO.whatsappNumber})
                </a>
              </li>
              <li>
                <a
                  href={PERSONAL_INFO.emailLink}
                  className="hover:text-[#00D9C5] transition-colors"
                >
                  {PERSONAL_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#C4D0E3]/62">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>© {year} Mohammad Abdullah</span>
            <span aria-hidden="true">·</span>
            <span>Designed with Vision. Built with Purpose.</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenInbox}
              className="inline-flex items-center gap-1.5 hover:text-[#00D9C5] transition-colors"
            >
              <Lock className="w-3 h-3" />
              <span>Owner Inbox</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C4D0E3]/18 px-3.5 py-1.5 text-[#F5F7FA] hover:border-[#00D9C5] hover:text-[#00D9C5] transition-colors whitespace-nowrap"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Back to Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
