'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

/* ============================================
   Capabilities Hero - Light theme
   ============================================ */

const trustBullets = [
  'Microservices & Cloud Native',
  'CI/CD Compatible',
  'Web, Mobile, API, and AI Systems Coverage',
];

export function CapabilitiesHero() {
  return (
    <header className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-white border-b border-slate-200">
      <div className="absolute inset-0 bg-grid opacity-[0.03]" aria-hidden />
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h1
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Build Fast. Scale Safely. Release Without Fear.
        </motion.h1>
        <motion.p
          className="mt-6 text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          End-to-end QA, performance engineering, and AI reliability testing that prevents production failures and validates scalability before users encounter issues.
        </motion.p>
        <motion.div
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:bg-primary-hover"
          >
            Talk to an Expert
          </Link>
          <Link
            href="#capabilities-overview"
            className="inline-flex items-center justify-center rounded-lg border-2 border-slate-300 bg-white px-6 py-3.5 text-base font-semibold text-slate-800 transition-all hover:bg-slate-50 hover:border-slate-400"
          >
            View Capabilities
          </Link>
        </motion.div>
        <motion.ul
          className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm text-slate-600"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          role="list"
        >
          {trustBullets.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-500 shrink-0" strokeWidth={2.5} />
              <span>{item}</span>
            </li>
          ))}
        </motion.ul>
      </div>
    </header>
  );
}
