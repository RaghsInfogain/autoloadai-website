'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button, Badge } from '@/components/ui';
import { ArrowRight, Sparkles, Layers, Gauge, Cloud } from 'lucide-react';

/* ============================================
   Platform Hero Section
   ============================================ */

const capabilities = [
  { icon: Sparkles, label: 'GenAI Automation' },
  { icon: Layers, label: 'End-to-End Testing' },
  { icon: Gauge, label: 'UI Performance' },
  { icon: Cloud, label: 'Cloud Scale' },
];

export function PlatformHero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background-alt to-white" />
      <div className="absolute inset-0 bg-grid opacity-30" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Badge variant="primary" size="lg" className="mb-6">
              Platform Overview
            </Badge>
          </motion.div>

          {/* Headline */}
          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            The Complete Performance
            <br />
            <span className="text-gradient">Testing Platform</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            className="text-lg md:text-xl text-foreground-muted mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            From intelligent script generation to unlimited cloud scaling,
            AutoloadAI provides everything you need to ensure your applications
            perform flawlessly under any conditions.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Link href="/contact">
              <Button
                variant="primary"
                size="lg"
                icon={<ArrowRight className="w-5 h-5" />}
                iconPosition="right"
              >
                Get Started
              </Button>
            </Link>
            <Button variant="outline" size="lg">
              View Documentation
            </Button>
          </motion.div>

          {/* Capabilities */}
          <motion.div
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            {capabilities.map((item, index) => (
              <motion.div
                key={item.label}
                className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg border border-border shadow-sm"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                <item.icon className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium text-foreground">
                  {item.label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Dashboard Preview */}
        <motion.div
          className="mt-16 relative"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="bg-white rounded-2xl shadow-2xl border border-border overflow-hidden">
            {/* Browser Bar */}
            <div className="flex items-center gap-2 px-4 py-3 bg-background-alt border-b border-border">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-accent-red" />
                <div className="w-3 h-3 rounded-full bg-accent-yellow" />
                <div className="w-3 h-3 rounded-full bg-accent-green" />
              </div>
              <div className="flex-1 mx-4">
                <div className="bg-white rounded px-3 py-1 text-xs text-foreground-muted">
                  app.autoloadai.com/dashboard
                </div>
              </div>
            </div>

            {/* Dashboard Content */}
            <div className="p-8 bg-gradient-to-br from-background-alt to-white">
              <div className="grid grid-cols-4 gap-4 mb-6">
                {[
                  { label: 'Active Tests', value: '12' },
                  { label: 'Scripts Generated', value: '847' },
                  { label: 'Avg Response Time', value: '1.2s' },
                  { label: 'Success Rate', value: '99.8%' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-white rounded-lg p-4 border border-border"
                  >
                    <div className="text-2xl font-bold text-foreground">
                      {stat.value}
                    </div>
                    <div className="text-sm text-foreground-muted">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Chart Placeholder */}
              <div className="h-48 bg-gradient-to-r from-primary/5 via-secondary/5 to-primary/5 rounded-xl flex items-end p-6 gap-2">
                {Array.from({ length: 20 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="flex-1 bg-gradient-to-t from-primary to-secondary rounded-t"
                    style={{ height: `${30 + Math.random() * 70}%` }}
                    initial={{ height: 0 }}
                    animate={{ height: `${30 + Math.random() * 70}%` }}
                    transition={{ delay: 0.8 + i * 0.02, duration: 0.5 }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Glow Effect */}
          <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20 rounded-3xl blur-3xl -z-10 opacity-50" />
        </motion.div>
      </div>
    </section>
  );
}
