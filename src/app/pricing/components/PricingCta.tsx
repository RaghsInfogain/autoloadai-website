'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

/* ============================================
   Pricing CTA - Contact sales banner (violet)
   ============================================ */

export function PricingCta() {
  return (
    <section className="py-14 md:py-20" aria-labelledby="pricing-cta-heading">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          className="relative rounded-2xl bg-violet-600 px-6 py-16 md:py-20 text-center overflow-hidden"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {/* Decorative curve */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-48 h-48 opacity-20" aria-hidden>
            <svg viewBox="0 0 100 100" className="w-full h-full text-white">
              <path
                d="M0 50 Q 30 20, 60 50 T 100 50"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <h2 id="pricing-cta-heading" className="text-3xl md:text-4xl font-bold text-white mb-6">
            Contact sales
          </h2>
          <Link
            href="/contact?topic=pricing"
            className="inline-flex items-center justify-center rounded-lg bg-blue-400 hover:bg-blue-300 text-white font-semibold px-8 py-3.5 text-base transition-colors shadow-lg"
          >
            Get in touch
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
