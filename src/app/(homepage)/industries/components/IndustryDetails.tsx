'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { SectionHeading, Button, Badge } from '@/components/ui';
import {
  Building2,
  Radio,
  Zap,
  ShoppingCart,
  Smartphone,
  ArrowRight,
  Check,
  Shield,
  Clock,
  Users,
  TrendingUp,
} from 'lucide-react';

/* ============================================
   Industry Details Section
   ============================================ */

const industries = [
  {
    id: 'banking',
    icon: Building2,
    name: 'Banking & Financial Services',
    description:
      'Ensure transaction integrity, regulatory compliance, and exceptional customer experience across all banking channels.',
    challenges: [
      'Peak trading volume handling',
      'Real-time fraud detection performance',
      'PCI-DSS & SOX compliance',
      'Mobile banking responsiveness',
      'Core banking integration',
      'Payment gateway reliability',
    ],
    results: [
      { metric: '99.99%', label: 'Transaction success rate' },
      { metric: '<100ms', label: 'API response time' },
      { metric: '10M+', label: 'Concurrent users tested' },
      { metric: '100%', label: 'Compliance maintained' },
    ],
    caseStudy: {
      client: 'Global Investment Bank',
      result: 'Reduced transaction failures by 99.7% during peak trading hours',
    },
    color: 'from-blue-500 to-blue-600',
  },
  {
    id: 'telecom',
    icon: Radio,
    name: 'Telecommunications',
    description:
      'Validate network performance, OSS/BSS systems, and subscriber experience under massive concurrent loads.',
    challenges: [
      'Subscriber surge handling',
      'OSS/BSS system integration',
      '5G network readiness',
      'Billing system accuracy',
      'Customer portal scalability',
      'IoT device management',
    ],
    results: [
      { metric: '50M+', label: 'Subscribers tested' },
      { metric: '85%', label: 'Latency reduction' },
      { metric: '99.95%', label: 'System uptime' },
      { metric: '0', label: 'Billing errors' },
    ],
    caseStudy: {
      client: 'National Telecom Provider',
      result: 'Successfully handled 3x subscriber surge during major event',
    },
    color: 'from-purple-500 to-purple-600',
  },
  {
    id: 'utilities',
    icon: Zap,
    name: 'Utilities & Energy',
    description:
      'Ensure critical infrastructure systems perform reliably during peak demand and emergency situations.',
    challenges: [
      'Smart grid performance',
      'Outage management systems',
      'Customer portal scalability',
      'SCADA system integration',
      'Regulatory compliance',
      'Peak demand handling',
    ],
    results: [
      { metric: '99.9%', label: 'Grid reliability' },
      { metric: '<2s', label: 'Alert response time' },
      { metric: '5M+', label: 'Smart meters tested' },
      { metric: '60%', label: 'Cost reduction' },
    ],
    caseStudy: {
      client: 'Regional Utility Provider',
      result: 'Zero downtime during extreme weather event with 10x normal load',
    },
    color: 'from-amber-500 to-amber-600',
  },
  {
    id: 'retail',
    icon: ShoppingCart,
    name: 'Retail & eCommerce',
    description:
      'Prevent revenue loss during peak shopping events with comprehensive performance validation across all channels.',
    challenges: [
      'Black Friday/Cyber Monday readiness',
      'Checkout optimization',
      'Inventory sync performance',
      'Omnichannel experience',
      'Payment processing speed',
      'Recommendation engine performance',
    ],
    results: [
      { metric: '+23%', label: 'Conversion rate' },
      { metric: '-45%', label: 'Cart abandonment' },
      { metric: '5M+', label: 'Concurrent shoppers' },
      { metric: '$50M+', label: 'Revenue protected' },
    ],
    caseStudy: {
      client: 'Fortune 500 Retailer',
      result: 'Handled 10x normal traffic on Black Friday with zero downtime',
    },
    color: 'from-green-500 to-green-600',
  },
  {
    id: 'mobile',
    icon: Smartphone,
    name: 'Mobile Applications',
    description:
      'Deliver exceptional mobile experiences across devices, networks, and geographies with comprehensive testing.',
    challenges: [
      'Cross-device compatibility',
      'Network condition variability',
      'Battery consumption optimization',
      'Offline functionality',
      'Push notification performance',
      'In-app purchase reliability',
    ],
    results: [
      { metric: '4.8★', label: 'App store rating' },
      { metric: '<0.1%', label: 'Crash rate' },
      { metric: '500+', label: 'Device coverage' },
      { metric: '2G-5G', label: 'Network testing' },
    ],
    caseStudy: {
      client: 'Leading Mobile Banking App',
      result: 'Achieved 99.9% crash-free sessions across 500+ device models',
    },
    color: 'from-pink-500 to-pink-600',
  },
];

export function IndustryDetails() {
  return (
    <section className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-32">
          {industries.map((industry, index) => (
            <motion.div
              key={industry.id}
              id={industry.id}
              className="scroll-mt-24"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              {/* Header */}
              <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6 mb-12">
                <div
                  className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${industry.color} flex items-center justify-center`}
                >
                  <industry.icon className="w-10 h-10 text-white" />
                </div>
                <div>
                  <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-2">
                    {industry.name}
                  </h2>
                  <p className="text-lg text-foreground-muted max-w-2xl">
                    {industry.description}
                  </p>
                </div>
              </div>

              <div className="grid lg:grid-cols-2 gap-12">
                {/* Challenges */}
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-6">
                    Challenges We Solve
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {industry.challenges.map((challenge) => (
                      <div
                        key={challenge}
                        className="flex items-start gap-3 p-4 bg-background-alt rounded-lg"
                      >
                        <Shield className="w-5 h-5 text-primary mt-0.5" />
                        <span className="text-sm text-foreground">
                          {challenge}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Results */}
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-6">
                    Results Achieved
                  </h3>
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    {industry.results.map((result) => (
                      <div
                        key={result.label}
                        className="bg-gradient-to-br from-background-alt to-white p-6 rounded-xl border border-border"
                      >
                        <div className="text-3xl font-bold text-primary mb-1">
                          {result.metric}
                        </div>
                        <div className="text-sm text-foreground-muted">
                          {result.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Case Study Preview */}
                  <div className="bg-background-dark text-white rounded-xl p-6">
                    <Badge variant="primary" size="sm" className="mb-3">
                      Case Study
                    </Badge>
                    <p className="text-sm text-gray-400 mb-2">
                      {industry.caseStudy.client}
                    </p>
                    <p className="font-semibold mb-4">
                      {industry.caseStudy.result}
                    </p>
                    <Link href="/case-studies">
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-white/20 text-white hover:bg-white/10"
                        icon={<ArrowRight className="w-4 h-4" />}
                        iconPosition="right"
                      >
                        Read Full Story
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Divider */}
              {index < industries.length - 1 && (
                <div className="mt-20 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
