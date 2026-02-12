'use client';

import type { ServiceItem } from './data';
import { ServiceList } from './ServiceList';
import { PrimaryButton } from './PrimaryButton';

/* ============================================
   ServiceSection - Left icon + title/subtitle, intro, two columns, CTA
   ============================================ */

interface ServiceSectionProps {
  service: ServiceItem;
  showDivider?: boolean;
}

export function ServiceSection({ service, showDivider = false }: ServiceSectionProps) {
  return (
    <section
      className={`py-10 md:py-14 ${showDivider ? 'border-t border-slate-100' : ''}`}
      aria-labelledby={`service-title-${service.id}`}
    >
      <div className="max-w-6xl mx-auto px-4">
        {/* Header row: icon tile + title + subtitle */}
        <div className="flex items-start gap-4 mb-4">
          <div
            className="w-12 h-12 rounded-lg bg-blue-600 flex items-center justify-center text-white shrink-0"
            aria-hidden
          >
            {service.icon}
          </div>
          <div>
            <h2
              id={`service-title-${service.id}`}
              className="text-2xl md:text-3xl font-semibold text-slate-900"
            >
              {service.title}
            </h2>
            <p className="text-sm font-semibold text-blue-600 mt-0.5">
              {service.subtitle}
            </p>
          </div>
        </div>

        {/* Intro paragraph */}
        <p className="text-slate-600 leading-relaxed max-w-3xl mb-8">
          {service.intro}
        </p>

        {/* Two-column grid: What we deliver | Key benefits */}
        <div className="grid md:grid-cols-[1.2fr_0.8fr] gap-8 mb-8">
          <ServiceList title="What we deliver" items={service.deliver} />
          <ServiceList title="Key benefits" items={service.benefits} />
        </div>

        {/* Primary CTA - full width on mobile */}
        <div className="w-full md:w-auto">
          <PrimaryButton href={service.ctaHref} className="w-full md:w-auto justify-center">
            {service.ctaText}
          </PrimaryButton>
        </div>
      </div>
    </section>
  );
}
