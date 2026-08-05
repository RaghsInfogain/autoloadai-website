'use client';

import { motion } from 'framer-motion';
import { industries } from '../capabilitiesData';

/* ============================================
   Trust Industry Bar - Industries we serve
   ============================================ */

export function TrustIndustryBar() {
  return (
    <section className="py-8 md:py-10 border-y border-slate-200 bg-slate-50" aria-label="Industries we serve">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {industries.map((industry, index) => (
            <motion.span
              key={industry}
              className="text-sm font-medium text-slate-600 uppercase tracking-wider"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              {industry}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
