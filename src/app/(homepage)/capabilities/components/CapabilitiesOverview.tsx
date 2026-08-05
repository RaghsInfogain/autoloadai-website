'use client';

import { ServiceCard } from '@/components/capabilities';
import { capabilityCards } from '../capabilitiesData';

/* ============================================
   Capabilities Overview - 5 clickable cards
   ============================================ */

export function CapabilitiesOverview() {
  return (
    <section
      id="capabilities-overview"
      className="py-16 md:py-24 bg-white"
      aria-labelledby="overview-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="overview-heading" className="text-2xl md:text-3xl font-bold text-slate-900 mb-10 text-center">
          Capabilities Overview
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {capabilityCards.map((card, index) => (
            <ServiceCard
              key={card.id}
              title={card.title}
              href={card.href}
              description={card.description}
              index={index}
            />
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-slate-500">
          Click a card to scroll to that section.
        </p>
      </div>
    </section>
  );
}
