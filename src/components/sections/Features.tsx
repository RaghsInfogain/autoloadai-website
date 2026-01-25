'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeading, Badge } from '@/components/ui';
import {
  Layers,
  FileText,
  Server,
  Bot,
  GitBranch,
  Upload,
  ChevronRight,
  Check,
  ArrowRight,
} from 'lucide-react';

/* ============================================
   Features Section
   Autoload.AI Solution Capabilities
   ============================================ */

const features = [
  {
    id: 'e2e',
    icon: Layers,
    title: 'End-to-End Performance Testing',
    subtitle: 'Complete Lifecycle',
    description:
      'Autoload.AI covers your entire performance testing lifecycle from understanding requirements to generating reports with actionable recommendations.',
    benefits: [
      'Understand Performance Requirements',
      'Develop Performance Scripts',
      'Build Test Scenarios',
      'Test Execution & Monitoring',
      'Results Analysis',
      'Actionable Reports',
    ],
    color: 'primary',
  },
  {
    id: 'server-client',
    icon: Server,
    title: 'Server & Client Side Testing',
    subtitle: 'Full Coverage',
    description:
      'Comprehensive coverage for both server-side load testing and client-side performance. Get complete visibility into how your application performs at every layer.',
    benefits: [
      'Server-side load testing',
      'Client-side performance metrics',
      'API response analysis',
      'Browser rendering metrics',
    ],
    color: 'secondary',
  },
  {
    id: 'bots',
    icon: Bot,
    title: 'Performance Bots',
    subtitle: 'Automated Monitoring',
    description:
      'Build custom Performance Bots that run on a regular schedule. Get continuous performance insights without manual intervention.',
    benefits: [
      'Scheduled test runs',
      'Automated monitoring',
      'Trend analysis',
      'Performance alerts',
    ],
    color: 'primary',
  },
  {
    id: 'jmeter',
    icon: GitBranch,
    title: 'JMeter Migration',
    subtitle: 'Seamless Transition',
    description:
      'Already using JMeter? Migrate your existing scripts to Autoload.AI and run your tests with enhanced capabilities and analysis.',
    benefits: [
      'Import JMeter scripts',
      'Enhanced execution',
      'Better visualization',
      'Cloud scalability',
    ],
    color: 'secondary',
  },
  {
    id: 'upload',
    icon: Upload,
    title: 'Upload & Analyze',
    subtitle: 'Instant Insights',
    description:
      'Upload your existing test results and get comprehensive analysis reports. No need to re-run tests to gain insights.',
    benefits: [
      'Upload any results format',
      'Automated analysis',
      'Comparison reports',
      'Recommendations',
    ],
    color: 'primary',
  },
  {
    id: 'reports',
    icon: FileText,
    title: 'Actionable Reports',
    subtitle: 'Clear Recommendations',
    description:
      'Generate comprehensive reports with clear, actionable recommendations. Know exactly what to fix and how to improve performance.',
    benefits: [
      'Executive summaries',
      'Technical deep-dives',
      'Fix recommendations',
      'Trend comparisons',
    ],
    color: 'secondary',
  },
];

// Lifecycle steps visualization
const lifecycleSteps = [
  { step: 1, label: 'Requirements', icon: '📋' },
  { step: 2, label: 'Scripts', icon: '📝' },
  { step: 3, label: 'Enhance', icon: '⚡' },
  { step: 4, label: 'Scenarios', icon: '🎯' },
  { step: 5, label: 'Execute', icon: '▶️' },
  { step: 6, label: 'Monitor', icon: '📊' },
  { step: 7, label: 'Analyze', icon: '🔍' },
  { step: 8, label: 'Report', icon: '📈' },
];

function Features() {
  const [activeFeature, setActiveFeature] = useState(features[0]);

  return (
    <section className="py-20 lg:py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Our Solution"
          title="Everything You Need for Performance Testing"
          description="A complete platform that handles your entire performance testing lifecycle. Sit back and let Autoload.AI do the heavy lifting."
        />

        {/* Lifecycle Flow */}
        <motion.div
          className="mb-16 p-6 bg-gradient-to-r from-primary/5 via-secondary/5 to-primary/5 rounded-2xl border border-border"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-center text-lg font-semibold text-foreground mb-6">
            End-to-End Performance Testing Lifecycle
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-2">
            {lifecycleSteps.map((item, index) => (
              <motion.div
                key={item.step}
                className="flex items-center"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex flex-col items-center px-3 py-2">
                  <span className="text-2xl mb-1">{item.icon}</span>
                  <span className="text-xs font-medium text-foreground-muted whitespace-nowrap">
                    {item.label}
                  </span>
                </div>
                {index < lifecycleSteps.length - 1 && (
                  <ArrowRight className="w-4 h-4 text-primary mx-1" />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Feature List - Left */}
          <div className="lg:col-span-2 space-y-2">
            {features.map((feature) => (
              <motion.button
                key={feature.id}
                onClick={() => setActiveFeature(feature)}
                className={`w-full text-left p-4 rounded-xl transition-all duration-300 ${
                  activeFeature.id === feature.id
                    ? 'bg-gradient-to-r from-primary/10 to-secondary/10 border-2 border-primary/20'
                    : 'bg-background-alt hover:bg-background-alt/80 border-2 border-transparent'
                }`}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.99 }}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                      activeFeature.id === feature.id
                        ? feature.color === 'primary'
                          ? 'bg-primary text-white'
                          : 'bg-secondary text-white'
                        : 'bg-white text-foreground-muted'
                    }`}
                  >
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-foreground-muted">
                      {feature.subtitle}
                    </p>
                  </div>
                  <ChevronRight
                    className={`w-5 h-5 transition-transform ${
                      activeFeature.id === feature.id
                        ? 'text-primary rotate-90'
                        : 'text-foreground-muted'
                    }`}
                  />
                </div>
              </motion.button>
            ))}
          </div>

          {/* Feature Detail - Right */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFeature.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-gradient-to-br from-background-alt to-white rounded-2xl p-8 lg:p-10 border border-border h-full"
              >
                {/* Header */}
                <div className="flex items-start gap-4 mb-6">
                  <div
                    className={`w-16 h-16 rounded-xl flex items-center justify-center ${
                      activeFeature.color === 'primary'
                        ? 'bg-gradient-to-br from-primary to-primary-hover'
                        : 'bg-gradient-to-br from-secondary to-secondary-hover'
                    }`}
                  >
                    <activeFeature.icon className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <Badge
                      variant={activeFeature.color === 'primary' ? 'primary' : 'secondary'}
                      size="sm"
                      className="mb-2"
                    >
                      {activeFeature.subtitle}
                    </Badge>
                    <h3 className="text-2xl font-bold text-foreground">
                      {activeFeature.title}
                    </h3>
                  </div>
                </div>

                {/* Description */}
                <p className="text-lg text-foreground-muted mb-8">
                  {activeFeature.description}
                </p>

                {/* Benefits */}
                <div className="grid sm:grid-cols-2 gap-4">
                  {activeFeature.benefits.map((benefit, index) => (
                    <motion.div
                      key={benefit}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center ${
                          activeFeature.color === 'primary'
                            ? 'bg-primary/10 text-primary'
                            : 'bg-secondary/10 text-secondary'
                        }`}
                      >
                        <Check className="w-4 h-4" />
                      </div>
                      <span className="text-foreground font-medium">
                        {benefit}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* Visual Element */}
                <div className="mt-8 pt-8 border-t border-border">
                  <div className="flex items-center justify-between text-sm text-foreground-muted">
                    <span>Feature availability</span>
                    <Badge variant="success" size="sm">
                      Available Now
                    </Badge>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

export { Features };
