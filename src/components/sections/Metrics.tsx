'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/ui';
import { TrendingUp } from 'lucide-react';

/* ============================================
   Metrics Section
   Performance Test Speaks for Itself – key outcomes
   ============================================ */

const outcomes = [
  {
    emoji: '⚡',
    title: '60–70% Faster Performance Test Cycles',
    description:
      'Reduce test cycle time from weeks to days using automated scripting, reusable scenarios, and AI-assisted analysis.',
  },
  {
    emoji: '🛠',
    title: '70–80% Reduction in Manual Scripting & Analysis Effort',
    description:
      'Smart script generation, auto-correlation, and grading-based reports eliminate repetitive manual work.',
  },
  {
    emoji: '📊',
    title: '100% Traceability from Technical Metrics to Business Impact',
    description:
      'Every report maps response times, errors, and bottlenecks directly to user journeys and release risk indicators.',
  },
  {
    emoji: '🚀',
    title: '2× Higher Release Confidence',
    description:
      'Grading-based reports, trend comparisons, and AI-driven insights enable clear go/no-go decisions before production.',
  },
  {
    emoji: '😊',
    title: 'Up to 40% Improvement in End-User Experience Scores',
    description:
      'Client-side monitoring, navigation timing, and UI Storm testing help detect and fix performance issues before users feel them.',
  },
];

function Metrics() {
  return (
    <section className="py-20 lg:py-32 bg-background-alt relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-dots opacity-30" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Real Impact"
          title="Performance Test Speaks for Itself"
          description="Measurable outcomes that matter—from faster cycles to higher release confidence."
        />

        {/* Outcomes List */}
        <div className="grid gap-6 sm:grid-cols-1 lg:grid-cols-2 mt-12">
          {outcomes.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex gap-4 rounded-xl border border-border bg-background p-6 shadow-sm hover:border-primary/30 hover:shadow-md transition-all"
            >
              <span className="text-3xl shrink-0" aria-hidden>
                {item.emoji}
              </span>
              <div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-foreground-muted text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <p className="text-foreground-muted mb-4">
            Ready to see these results in your environment?
          </p>
          <a
            href="/case-studies"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:underline"
          >
            View detailed case studies
            <TrendingUp className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export { Metrics };
