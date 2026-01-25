'use client';

import { motion } from 'framer-motion';
import { Badge } from '@/components/ui';
import { Award, TrendingUp, Users, Shield } from 'lucide-react';

/* ============================================
   Case Studies Hero Section
   ============================================ */

export function CaseStudiesHero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background-alt to-white" />
      <div className="absolute inset-0 bg-mesh opacity-50" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Badge variant="primary" size="lg" className="mb-6">
              Customer Success
            </Badge>
          </motion.div>

          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Proven Results,
            <br />
            <span className="text-gradient">Real Impact</span>
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-foreground-muted mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            See how leading enterprises achieve measurable performance
            improvements with AutoloadAI. These aren&apos;t just stories—they&apos;re
            validated results from production environments.
          </motion.p>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {[
              { icon: Award, value: '500+', label: 'Enterprise Clients' },
              { icon: TrendingUp, value: '70%', label: 'Avg. Improvement' },
              { icon: Users, value: '$100M+', label: 'Revenue Protected' },
              { icon: Shield, value: '99.9%', label: 'Success Rate' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                className="bg-white rounded-xl p-6 border border-border shadow-sm"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + index * 0.1 }}
              >
                <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                <div className="text-3xl font-bold text-foreground mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-foreground-muted">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
