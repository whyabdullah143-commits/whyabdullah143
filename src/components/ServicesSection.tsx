import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Code2,
  Cpu,
  Palette,
  ShoppingBag,
  Smartphone,
  Store,
  TrendingUp,
} from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import type { InquiryService, ServiceItem } from '../types/portfolio';
import { TiltCard } from './TiltCard';

interface ServicesSectionProps {
  onInquireService: (service: InquiryService) => void;
}

function ServiceIcon({ name }: { name: ServiceItem['icon'] }) {
  const cls = 'w-5 h-5 text-[#00D9C5]';
  switch (name) {
    case 'code':
      return <Code2 className={cls} />;
    case 'cpu':
      return <Cpu className={cls} />;
    case 'shopping-bag':
      return <ShoppingBag className={cls} />;
    case 'smartphone':
      return <Smartphone className={cls} />;
    case 'trending-up':
      return <TrendingUp className={cls} />;
    case 'palette':
      return <Palette className={cls} />;
    case 'store':
      return <Store className={cls} />;
  }
}

export function ServicesSection({ onInquireService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="relative z-10 py-24 md:py-32 px-5 sm:px-8 lg:px-12 border-t border-[#C4D0E3]/10"
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-medium text-[#00D9C5] tracking-wide">02. Services</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-[#F5F7FA] text-balance leading-[1.12] max-w-xl">
              Specialized solutions built for modern digital businesses.
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-[#C4D0E3]/80 max-w-sm leading-relaxed">
            From responsive web architecture and AI workflows to custom Shopify storefronts and
            strategic digital marketing.
          </p>
        </div>

        {/* Animated 7-Card Bento Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.045, ease: [0.16, 1, 0.3, 1] }}
              className={service.spanClass}
            >
              <TiltCard maxTilt={6} cursorLabel="Inquire" className="p-6 sm:p-8 h-full group">
                <div className="flex flex-col justify-between h-full gap-6">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="w-11 h-11 rounded-xl bg-[#00D9C5]/10 border border-[#00D9C5]/25 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                        <ServiceIcon name={service.icon} />
                      </div>
                      <span className="font-mono-tabular text-xs text-[#C4D0E3]/55">
                        {service.index}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-xl sm:text-[1.35rem] font-semibold text-[#F5F7FA] group-hover:text-[#00D9C5] transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#00D9C5]/80">{service.shortTitle}</p>
                    <p className="mt-3.5 text-sm sm:text-[15px] leading-relaxed text-[#C4D0E3]/82 max-w-[54ch]">
                      {service.description}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#C4D0E3]/65">
                      {service.highlights.map((hl, i) => (
                        <span key={hl} className="inline-flex items-center gap-2.5">
                          {i > 0 && (
                            <span aria-hidden="true" className="text-[#00D9C5]/50">
                              ·
                            </span>
                          )}
                          <span>{hl}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#C4D0E3]/10 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onInquireService(service.title)}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#F5F7FA] hover:text-[#00D9C5] transition-colors whitespace-nowrap"
                    >
                      <span>Inquire About Service</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
