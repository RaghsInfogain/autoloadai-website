'use client';

import { motion } from 'framer-motion';
import { MetricCard, SectionHeading } from '@/components/ui';
import { TrendingUp, TrendingDown, Timer, DollarSign, Zap, Bug } from 'lucide-react';

/* ============================================
   Metrics Section
   Showcases key performance improvements
   ============================================ */

const metrics = [
  {
    label: 'TPS Improvement',
    value: 90,
    suffix: '+',
    previousValue: 3,
    description: 'Transactions per second',
    trend: 'up' as const,
    icon: Zap,
  },
  {
    label: 'Error Rate Reduction',
    value: 0.1,
    suffix: '%',
    previousValue: 35,
    description: 'From 35% to 0.1%',
    trend: 'down' as const,
    icon: Bug,
  },
  {
    label: 'Response Time',
    value: 3,
    prefix: '<',
    suffix: 's',
    previousValue: 20,
    description: 'Down from 20 seconds',
    trend: 'down' as const,
    icon: Timer,
  },
  {
    label: 'Regression Cycle',
    value: 70,
    suffix: '%',
    description: 'Faster testing cycles',
    trend: 'up' as const,
    icon: TrendingUp,
  },
  {
    label: 'Cost Savings',
    value: 60,
    suffix: '%',
    description: 'Reduced testing costs',
    trend: 'up' as const,
    icon: DollarSign,
  },
  {
    label: 'Scripting Effort',
    value: 55,
    suffix: '%',
    description: 'Less manual work',
    trend: 'down' as const,
    icon: TrendingDown,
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
          title="Performance That Speaks for Itself"
          description="Our clients achieve measurable improvements across every performance metric. These aren't projections—they're real results from production environments."
        />

        {/* Metrics Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="relative h-full">
                {/* Icon Badge */}
                <div className="absolute -top-3 -right-3 z-10">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary-hover flex items-center justify-center shadow-lg">
                    <metric.icon className="w-6 h-6 text-white" />
                  </div>
                </div>

                <MetricCard
                  label={metric.label}
                  value={metric.value}
                  suffix={metric.suffix}
                  prefix={metric.prefix}
                  previousValue={metric.previousValue}
                  trend={metric.trend}
                  description={metric.description}
                  variant={index === 0 ? 'highlight' : 'default'}
                  delay={index * 0.1}
                  className="h-full"
                />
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
