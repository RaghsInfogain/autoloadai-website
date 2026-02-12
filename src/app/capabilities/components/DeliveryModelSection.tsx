'use client';

import { ProcessStep } from '@/components/capabilities';
import { processSteps, deliveryModelCallout } from '../capabilitiesData';
import { ArrowRight } from 'lucide-react';

/* ============================================
   Delivery Model - Assess → Plan → Execute → Improve
   ============================================ */

export function DeliveryModelSection() {
  return (
    <section className="py-16 md:py-24 bg-slate-50 border-t border-slate-200" aria-labelledby="delivery-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="delivery-heading" className="text-2xl md:text-3xl font-bold text-slate-900 mb-12 text-center">
          Our Delivery Model
        </h2>
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-2">
          {processSteps.map((item, index) => (
            <div key={item.step} className="flex items-center gap-2 lg:gap-2">
              <ProcessStep
                step={item.step}
                title={item.title}
                description={item.description}
                index={index}
              />
              {index < processSteps.length - 1 && (
                <div className="hidden lg:block shrink-0 text-slate-400 -mx-2" aria-hidden>
                  <ArrowRight className="w-5 h-5" />
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="mt-14 max-w-3xl mx-auto rounded-xl bg-white border border-slate-200 p-6 md:p-8 shadow-sm">
          <p className="text-slate-600 text-center leading-relaxed">
            {deliveryModelCallout}
          </p>
        </div>
      </div>
    </section>
  );
}
