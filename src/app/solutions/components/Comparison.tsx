'use client';

import { motion } from 'framer-motion';
import { SectionHeading, Badge } from '@/components/ui';
import { Check, X, Minus } from 'lucide-react';

/* ============================================
   Comparison Section
   ============================================ */

type FeatureValue = boolean | 'partial';

interface Feature {
  name: string;
  autoload: FeatureValue;
  traditional: FeatureValue;
  opensource: FeatureValue;
}

const features: Feature[] = [
  { name: 'GenAI Script Generation', autoload: true, traditional: false, opensource: false },
  { name: 'Auto-correlation', autoload: true, traditional: 'partial', opensource: false },
  { name: 'Unlimited Cloud Scale', autoload: true, traditional: true, opensource: false },
  { name: 'CI/CD Integration', autoload: true, traditional: true, opensource: true },
  { name: 'Real Browser Testing', autoload: true, traditional: true, opensource: 'partial' },
  { name: 'UI Performance Bot', autoload: true, traditional: false, opensource: false },
  { name: 'Pay-per-use Pricing', autoload: true, traditional: false, opensource: true },
  { name: 'Enterprise Support', autoload: true, traditional: true, opensource: false },
  { name: '90%+ Script Accuracy', autoload: true, traditional: false, opensource: false },
  { name: 'Self-healing Tests', autoload: true, traditional: false, opensource: false },
];

function FeatureStatus({ value }: { value: boolean | 'partial' }) {
  if (value === true) {
    return (
      <div className="w-6 h-6 rounded-full bg-accent-green/10 flex items-center justify-center">
        <Check className="w-4 h-4 text-accent-green" />
      </div>
    );
  }
  if (value === 'partial') {
    return (
      <div className="w-6 h-6 rounded-full bg-accent-yellow/10 flex items-center justify-center">
        <Minus className="w-4 h-4 text-accent-yellow" />
      </div>
    );
  }
  return (
    <div className="w-6 h-6 rounded-full bg-foreground-muted/10 flex items-center justify-center">
      <X className="w-4 h-4 text-foreground-muted" />
    </div>
  );
}

export function Comparison() {
  return (
    <section className="py-20 lg:py-32 bg-background-alt">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Comparison"
          title="How AutoloadAI Compares"
          description="See how our GenAI-powered platform stacks up against traditional and open-source alternatives."
        />

        <motion.div
          className="bg-white rounded-2xl border border-border overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {/* Header */}
          <div className="grid grid-cols-4 gap-4 p-6 bg-background-alt border-b border-border">
            <div className="font-semibold text-foreground">Feature</div>
            <div className="text-center">
              <Badge variant="primary">AutoloadAI</Badge>
            </div>
            <div className="text-center">
              <Badge variant="outline">Traditional</Badge>
            </div>
            <div className="text-center">
              <Badge variant="outline">Open Source</Badge>
            </div>
          </div>

          {/* Features */}
          <div className="divide-y divide-border">
            {features.map((feature, index) => (
              <motion.div
                key={feature.name}
                className="grid grid-cols-4 gap-4 p-4 items-center hover:bg-background-alt/50 transition-colors"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="text-sm font-medium text-foreground">
                  {feature.name}
                </div>
                <div className="flex justify-center">
                  <FeatureStatus value={feature.autoload} />
                </div>
                <div className="flex justify-center">
                  <FeatureStatus value={feature.traditional} />
                </div>
                <div className="flex justify-center">
                  <FeatureStatus value={feature.opensource} />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Legend */}
        <div className="flex justify-center gap-8 mt-8 text-sm text-foreground-muted">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-accent-green" />
            Full support
          </div>
          <div className="flex items-center gap-2">
            <Minus className="w-4 h-4 text-accent-yellow" />
            Partial support
          </div>
          <div className="flex items-center gap-2">
            <X className="w-4 h-4 text-foreground-muted" />
            Not available
          </div>
        </div>
      </div>
    </section>
  );
}
