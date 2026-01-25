'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { SectionHeading, Button, Badge } from '@/components/ui';
import {
  Activity,
  Flame,
  Globe,
  RefreshCw,
  Smartphone,
  ArrowRight,
  Check,
} from 'lucide-react';

/* ============================================
   Solutions List Section
   ============================================ */

const solutions = [
  {
    id: 'performance',
    icon: Activity,
    title: 'Performance Testing',
    description:
      'Comprehensive performance validation to ensure your applications meet response time, throughput, and resource utilization requirements.',
    useCases: [
      'Establish performance baselines',
      'Validate SLA compliance',
      'Identify bottlenecks early',
      'Capacity planning validation',
    ],
    metrics: [
      { label: 'Response Time', value: '<3s' },
      { label: 'Throughput', value: '10K TPS' },
    ],
  },
  {
    id: 'load-stress',
    icon: Flame,
    title: 'Load & Stress Testing',
    description:
      'Validate system behavior under expected and extreme load conditions. Find breaking points before your users do.',
    useCases: [
      'Peak load simulation',
      'Breaking point analysis',
      'Recovery testing',
      'Soak testing for stability',
    ],
    metrics: [
      { label: 'Virtual Users', value: '10M+' },
      { label: 'Test Duration', value: 'Unlimited' },
    ],
  },
  {
    id: 'api',
    icon: Globe,
    title: 'API Testing',
    description:
      'Test REST, GraphQL, gRPC, and SOAP APIs for functionality, performance, and reliability. Ensure your APIs scale.',
    useCases: [
      'API contract testing',
      'Microservices validation',
      'Rate limit testing',
      'Error handling verification',
    ],
    metrics: [
      { label: 'Protocols', value: '15+' },
      { label: 'Accuracy', value: '99.9%' },
    ],
  },
  {
    id: 'regression',
    icon: RefreshCw,
    title: 'Regression Testing',
    description:
      'Automated performance regression detection in CI/CD pipelines. Catch performance degradation before it reaches production.',
    useCases: [
      'CI/CD integration',
      'Automated baselines',
      'PR performance gates',
      'Release validation',
    ],
    metrics: [
      { label: 'Cycle Time', value: '-70%' },
      { label: 'Detection Rate', value: '99%' },
    ],
  },
  {
    id: 'mobile',
    icon: Smartphone,
    title: 'Mobile Testing',
    description:
      'Test mobile applications across devices, networks, and conditions. Ensure consistent performance for all users.',
    useCases: [
      'Cross-device testing',
      'Network condition simulation',
      'Battery impact analysis',
      'Offline behavior testing',
    ],
    metrics: [
      { label: 'Devices', value: '500+' },
      { label: 'Networks', value: '2G-5G' },
    ],
  },
];

export function SolutionsList() {
  return (
    <section className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Our Solutions"
          title="Purpose-Built for Every Scenario"
          description="Choose the right testing approach for your needs, or combine multiple solutions for comprehensive coverage."
        />

        <div className="space-y-12">
          {solutions.map((solution, index) => (
            <motion.div
              key={solution.id}
              id={solution.id}
              className={`flex flex-col lg:flex-row gap-8 lg:gap-12 items-center ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              {/* Content */}
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-primary-hover flex items-center justify-center">
                    <solution.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-bold text-foreground">
                    {solution.title}
                  </h3>
                </div>

                <p className="text-lg text-foreground-muted mb-6">
                  {solution.description}
                </p>

                <div className="grid sm:grid-cols-2 gap-3 mb-6">
                  {solution.useCases.map((useCase) => (
                    <div
                      key={useCase}
                      className="flex items-center gap-2 text-sm"
                    >
                      <Check className="w-5 h-5 text-accent-green" />
                      <span className="text-foreground">{useCase}</span>
                    </div>
                  ))}
                </div>

                <Link href="/contact">
                  <Button
                    variant="outline"
                    icon={<ArrowRight className="w-4 h-4" />}
                    iconPosition="right"
                  >
                    Learn More
                  </Button>
                </Link>
              </div>

              {/* Visual */}
              <div className="flex-1 w-full">
                <div className="bg-gradient-to-br from-background-alt to-white rounded-2xl p-8 border border-border">
                  {/* Metrics */}
                  <div className="flex gap-6 mb-6">
                    {solution.metrics.map((metric) => (
                      <div key={metric.label}>
                        <div className="text-4xl font-bold text-primary">
                          {metric.value}
                        </div>
                        <div className="text-sm text-foreground-muted">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Visual Bar Chart */}
                  <div className="space-y-4">
                    {[
                      { label: 'Setup Time', before: 80, after: 20 },
                      { label: 'Test Coverage', before: 40, after: 95 },
                      { label: 'Accuracy', before: 60, after: 98 },
                    ].map((bar) => (
                      <div key={bar.label}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-foreground">{bar.label}</span>
                          <span className="text-foreground-muted">
                            {bar.after}%
                          </span>
                        </div>
                        <div className="h-2 bg-border rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${bar.after}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.2 }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
