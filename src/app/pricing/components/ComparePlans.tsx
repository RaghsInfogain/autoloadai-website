'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { plans, compareFeatures } from './pricingData';
import { Check } from 'lucide-react';

/* ============================================
   Compare Plans - Feature comparison table
   ============================================ */

export function ComparePlans() {
  return (
    <section className="py-14 md:py-20 bg-slate-50/50" aria-labelledby="compare-heading">
      <div className="max-w-6xl mx-auto px-4">
        <h2 id="compare-heading" className="text-2xl md:text-3xl font-bold text-slate-900 mb-10">
          Compare Plans
        </h2>

        {/* Plan headers with price and CTA */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-xl p-6 text-center ${
                plan.highlighted ? 'bg-violet-600 text-white' : 'bg-white border border-slate-200'
              }`}
            >
              <p className="font-semibold">{plan.name}</p>
              <p className="mt-1">
                <span className={plan.highlighted ? 'text-2xl font-bold' : 'text-xl font-bold text-slate-900'}>
                  ${plan.price}
                </span>
                <span className={plan.highlighted ? 'text-white/90 text-sm' : 'text-slate-500 text-sm'}>
                  /{plan.period}
                </span>
              </p>
              <Link
                href={plan.ctaHref}
                className={`mt-4 inline-block w-full rounded-lg py-2.5 px-4 text-sm font-semibold ${
                  plan.highlighted
                    ? 'bg-violet-500 hover:bg-violet-400 text-white'
                    : 'border border-slate-200 text-slate-800 hover:bg-slate-50'
                }`}
              >
                {plan.ctaText}
              </Link>
            </div>
          ))}
        </div>

        {/* Feature comparison grid */}
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px]" role="table">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="py-3 px-4 md:px-6 text-left text-sm font-semibold text-slate-500">
                    Feature
                  </th>
                  {plans.map((plan) => (
                    <th
                      key={plan.id}
                      className={`py-3 px-4 text-center text-sm font-semibold ${
                        plan.highlighted ? 'text-violet-600 bg-violet-50/50' : 'text-slate-700'
                      }`}
                    >
                      {plan.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compareFeatures.map((row, i) => (
                  <tr
                    key={row.name}
                    className={i % 2 === 1 ? 'bg-slate-50/50' : ''}
                  >
                    <td className="py-4 px-4 md:px-6 text-slate-900 font-medium">
                      {row.name}
                    </td>
                    <td className="py-4 px-4 text-center">
                      {row.starter ? (
                        <span className="inline-flex w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 items-center justify-center mx-auto">
                          <Check className="w-4 h-4" strokeWidth={2.5} />
                        </span>
                      ) : (
                        <span className="text-slate-300">—</span>
                      )}
                    </td>
                    <td className="py-4 px-4 text-center bg-violet-50/30">
                      {row.professional ? (
                        <span className="inline-flex w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 items-center justify-center mx-auto">
                          <Check className="w-4 h-4" strokeWidth={2.5} />
                        </span>
                      ) : (
                        <span className="text-slate-300">—</span>
                      )}
                    </td>
                    <td className="py-4 px-4 text-center">
                      {row.organization ? (
                        <span className="inline-flex w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 items-center justify-center mx-auto">
                          <Check className="w-4 h-4" strokeWidth={2.5} />
                        </span>
                      ) : (
                        <span className="text-slate-300">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
