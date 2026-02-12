'use client';

import { motion } from 'framer-motion';
import { SectionHeading, Badge } from '@/components/ui';
import {
  Sparkles,
  Server,
  Gauge,
  Cloud,
  GitBranch,
  Plug,
  Shield,
  BarChart3,
  Zap,
  Check,
} from 'lucide-react';

/* ============================================
   Platform Features Section
   ============================================ */

const features = [
  {
    icon: Sparkles,
    title: 'GenAI-Powered Automation',
    description:
      'Our advanced AI engine automatically generates performance test scripts from your application flows. With 90% accuracy and auto-correlation, reduce scripting effort by 45-55%.',
    highlights: [
      'Natural language to script conversion',
      'Automatic dynamic value handling',
      'Self-healing test maintenance',
      'Intelligent assertion generation',
    ],
    color: 'primary',
  },
  {
    icon: Server,
    title: 'End-to-End Testing',
    description:
      'Comprehensive coverage of both server-side load testing and client-side performance. Get complete visibility into application behavior under stress.',
    highlights: [
      'Protocol-level load generation',
      'Real browser testing',
      'API & microservices testing',
      'Database performance analysis',
    ],
    color: 'secondary',
  },
  {
    icon: Gauge,
    title: 'UI Performance Bot',
    description:
      'Automated monitoring captures Core Web Vitals, SEO scores, and UX metrics across all pages. Ensure optimal user experience at every release.',
    highlights: [
      'LCP, FID, CLS tracking',
      'SEO performance scoring',
      'Visual regression detection',
      'Accessibility compliance',
    ],
    color: 'primary',
  },
  {
    icon: Cloud,
    title: 'Unlimited Cloud Scale',
    description:
      'Generate millions of virtual users from global locations. Our cloud-native infrastructure scales automatically with no infrastructure management required.',
    highlights: [
      'Global load generation points',
      'Auto-scaling infrastructure',
      'Pay-per-use pricing model',
      'No hardware provisioning',
    ],
    color: 'secondary',
  },
  {
    icon: GitBranch,
    title: 'CI/CD Native Integration',
    description:
      'Performance testing as code, integrated directly into your pipeline. Automated quality gates prevent regressions from reaching production.',
    highlights: [
      'Jenkins, GitHub Actions, GitLab CI',
      'Performance thresholds as code',
      'PR-level performance checks',
      'Automated regression detection',
    ],
    color: 'primary',
  },
  {
    icon: BarChart3,
    title: 'Advanced Analytics',
    description:
      'AI-powered insights identify bottlenecks, predict failures, and recommend optimizations. Turn raw metrics into actionable improvements.',
    highlights: [
      'Real-time performance dashboards',
      'Anomaly detection & alerting',
      'Trend analysis & forecasting',
      'Custom report generation',
    ],
    color: 'secondary',
  },
];

export function PlatformFeatures() {
  return (
    <section className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Core Capabilities"
          title="Everything You Need for Performance Excellence"
          description="A unified platform that covers the entire performance testing lifecycle, from script generation to production monitoring."
        />

        <div className="grid lg:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="bg-background-alt rounded-2xl p-8 border border-border hover:border-primary/30 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex items-start gap-4 mb-6">
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                    feature.color === 'primary'
                      ? 'bg-gradient-to-br from-primary to-primary-hover'
                      : 'bg-gradient-to-br from-secondary to-secondary-hover'
                  }`}
                >
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-foreground-muted">{feature.description}</p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                {feature.highlights.map((highlight) => (
                  <div
                    key={highlight}
                    className="flex items-center gap-2 text-sm"
                  >
                    <Check
                      className={`w-4 h-4 ${
                        feature.color === 'primary'
                          ? 'text-primary'
                          : 'text-secondary'
                      }`}
                    />
                    <span className="text-foreground">{highlight}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
