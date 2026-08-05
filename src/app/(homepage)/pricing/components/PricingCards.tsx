'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { plans } from './pricingData';
import { Check, Star } from 'lucide-react';

/* ============================================
   Pricing Cards - 3 plans, middle highlighted (violet)
   ============================================ */

export function PricingCards() {
  return (
    <section className="py-8 md:py-12" aria-labelledby="pricing-heading">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, index) => {
            const isHighlighted = plan.highlighted;
            return (
              <motion.article
                key={plan.id}
                id={plan.id}
                className={`relative rounded-2xl p-6 md:p-8 flex flex-col ${
                  isHighlighted
                    ? 'bg-violet-600 text-white shadow-xl shadow-violet-600/25 ring-2 ring-violet-500 md:-my-2 md:scale-[1.02]'
                    : 'bg-white border border-slate-200 shadow-sm'
                }`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                {isHighlighted && (
                  <div className="absolute top-5 right-5 text-white/90" aria-hidden>
                    <Star className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                )}
                <div className="mb-4">
                  <h3
                    className={`text-lg font-semibold ${
                      isHighlighted ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {plan.name}
                  </h3>
                  <div className="mt-2 flex items-baseline gap-1">
                    <span
                      className={`text-3xl md:text-4xl font-bold ${
                        isHighlighted ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      ${plan.price}
                    </span>
                    <span
                      className={
                        isHighlighted ? 'text-white/90 text-sm' : 'text-slate-500 text-sm'
                      }
                    >
                      /{plan.period}
                    </span>
                  </div>
                  <p
                    className={`mt-1 text-sm ${
                      isHighlighted ? 'text-white/90' : 'text-slate-500'
                    }`}
                  >
                    {plan.description}
                  </p>
                </div>
                <ul className="space-y-3 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm">
                      <Check
                        className={`w-5 h-5 shrink-0 mt-0.5 ${
                          isHighlighted ? 'text-white' : 'text-slate-400'
                        }`}
                        strokeWidth={2.5}
                      />
                      <span className={isHighlighted ? 'text-white' : 'text-slate-600'}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Link
                    href={plan.ctaHref}
                    className={`block w-full text-center rounded-lg py-3 px-4 text-sm font-semibold transition-colors ${
                      isHighlighted
                        ? 'bg-violet-500 hover:bg-violet-400 text-white'
                        : 'border-2 border-slate-200 text-slate-800 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {plan.ctaText}
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
