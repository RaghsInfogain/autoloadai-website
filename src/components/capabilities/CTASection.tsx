'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

/* ============================================
   CTASection - Full-width CTA banner (dark theme)
   ============================================ */

export interface CTASectionProps {
  headline: string;
  buttonText: string;
  buttonHref: string;
}

export function CTASection({ headline, buttonText, buttonHref }: CTASectionProps) {
  return (
    <section className="py-20 md:py-28 bg-white" aria-labelledby="cta-headline">
      <motion.div
        className="relative max-w-5xl mx-auto px-4 text-center rounded-2xl bg-slate-100 border border-slate-200 py-16 md:py-20 overflow-hidden"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="absolute inset-0 bg-grid opacity-5" aria-hidden />
        <h2 id="cta-headline" className="relative text-2xl md:text-3xl lg:text-4xl font-bold text-slate-900 max-w-3xl mx-auto">
          {headline}
        </h2>
        <div className="relative mt-8">
          <Link
            href={buttonHref}
            className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-4 text-base font-semibold text-white shadow-lg shadow-primary/30 transition-all hover:bg-primary-hover hover:shadow-primary/40"
          >
            {buttonText}
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
