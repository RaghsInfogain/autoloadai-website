'use client';

import Link from 'next/link';
import { SectionHeading } from '@/components/ui';
import { ServiceSection, getServicesWithIcons } from '@/components/services';

/* ============================================
   Services Section (Our Capabilities)
   Matches QA & Testing Services page design:
   left icon + title/subtitle, intro, two columns, blue CTA
   ============================================ */

export function Services() {
  const services = getServicesWithIcons();

  return (
    <section className="py-10 md:py-14 lg:py-20 bg-white" aria-labelledby="capabilities-heading">
      <div className="max-w-6xl mx-auto px-4 mb-4">
        <SectionHeading
          subtitle="Our Capabilities"
          title="QA & Testing Services"
          description="Performance testing, manual and automation testing, and flexible resourcing—so you can ship with confidence."
          align="center"
        />
        <p className="text-center mt-2">
          <Link
            href="/capabilities"
            className="text-sm font-semibold text-blue-600 hover:text-blue-700 hover:underline"
          >
            View full capabilities →
          </Link>
        </p>
      </div>
      <div id="capabilities-heading" className="sr-only">
        Our Capabilities
      </div>
      {services.map((service, index) => (
        <ServiceSection
          key={service.id}
          service={service}
          showDivider={index > 0}
        />
      ))}
    </section>
  );
}
