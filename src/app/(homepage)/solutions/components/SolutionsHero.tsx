'use client';

import { motion } from 'framer-motion';
import { Badge } from '@/components/ui';
import { Target, Zap, Shield, TrendingUp, Users } from 'lucide-react';

/* ============================================
   Solutions Hero Section
   ============================================ */

export function SolutionsHero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Badge variant="primary" size="lg" className="mb-6">
              Testing Solutions
            </Badge>
          </motion.div>

          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Every Testing Challenge,
            <br />
            <span className="text-gradient">One Platform</span>
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-foreground-muted mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            From basic load tests to complex distributed systems validation,
            AutoloadAI provides purpose-built solutions for every performance
            testing scenario.
          </motion.p>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {[
              { icon: Target, value: '90%', label: 'Script Accuracy' },
              { icon: Zap, value: '55%', label: 'Faster Scripting' },
              { icon: Shield, value: '99.9%', label: 'Test Reliability' },
              { icon: TrendingUp, value: '70%', label: 'Faster Cycles' },
              { icon: Users, value: '∞', label: 'Vusers Load Testing' },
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
