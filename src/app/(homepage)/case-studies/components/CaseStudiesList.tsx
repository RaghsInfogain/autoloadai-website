'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { SectionHeading, Button, Badge } from '@/components/ui';
import {
  Building2,
  Radio,
  ShoppingCart,
  Zap,
  ArrowRight,
  Download,
  TrendingUp,
  Clock,
  DollarSign,
  Users,
} from 'lucide-react';

/* ============================================
   Case Studies List Section
   ============================================ */

const caseStudies = [
  {
    id: 'global-bank',
    title: 'Global Investment Bank Eliminates Transaction Failures',
    client: 'Fortune 100 Investment Bank',
    industry: 'Banking',
    icon: Building2,
    challenge:
      'During peak trading hours, the bank experienced a 35% transaction failure rate, resulting in significant revenue loss and regulatory concerns.',
    solution:
      'AutoloadAI implemented comprehensive load testing simulating 10M concurrent transactions, identified 47 performance bottlenecks, and provided actionable remediation guidance.',
    results: [
      { metric: '99.7%', label: 'Failure reduction', icon: TrendingUp },
      { metric: '<100ms', label: 'Response time', icon: Clock },
      { metric: '$50M+', label: 'Revenue protected', icon: DollarSign },
      { metric: '10M', label: 'Concurrent users', icon: Users },
    ],
    quote: {
      text: 'AutoloadAI helped us identify issues we didn\'t know existed. The GenAI-powered analysis was a game-changer for our team.',
      author: 'VP of Engineering',
    },
    color: 'from-blue-500 to-blue-600',
    featured: true,
  },
  {
    id: 'telecom-provider',
    title: 'National Telecom Handles 3x Subscriber Surge',
    client: 'National Telecom Provider',
    industry: 'Telecom',
    icon: Radio,
    challenge:
      'Major sporting event expected to generate 3x normal subscriber traffic. Previous events had resulted in network degradation and customer complaints.',
    solution:
      'AutoloadAI simulated realistic subscriber behavior patterns, tested OSS/BSS integration points, and validated failover mechanisms.',
    results: [
      { metric: '0', label: 'Dropped calls', icon: TrendingUp },
      { metric: '99.95%', label: 'Uptime achieved', icon: Clock },
      { metric: '50M+', label: 'Subscribers served', icon: Users },
      { metric: '85%', label: 'Latency reduction', icon: Clock },
    ],
    quote: {
      text: 'We handled our biggest event ever with zero performance issues. AutoloadAI gave us the confidence to scale.',
      author: 'Director of Network Operations',
    },
    color: 'from-purple-500 to-purple-600',
    featured: false,
  },
  {
    id: 'retail-giant',
    title: 'Fortune 500 Retailer Conquers Black Friday',
    client: 'Fortune 500 Retailer',
    industry: 'Retail',
    icon: ShoppingCart,
    challenge:
      'Previous Black Friday resulted in 4 hours of downtime, $20M in lost sales, and significant brand damage.',
    solution:
      'AutoloadAI performed end-to-end testing including checkout flows, inventory systems, and payment processing under 5M concurrent user simulation.',
    results: [
      { metric: '0', label: 'Minutes downtime', icon: Clock },
      { metric: '+23%', label: 'Conversion rate', icon: TrendingUp },
      { metric: '-45%', label: 'Cart abandonment', icon: DollarSign },
      { metric: '5M+', label: 'Concurrent shoppers', icon: Users },
    ],
    quote: {
      text: 'This was our most successful Black Friday ever. Zero downtime, record sales, and happy customers.',
      author: 'CTO',
    },
    color: 'from-green-500 to-green-600',
    featured: false,
  },
  {
    id: 'utility-provider',
    title: 'Regional Utility Achieves Zero Downtime During Storm',
    client: 'Regional Utility Provider',
    industry: 'Utilities',
    icon: Zap,
    challenge:
      'Extreme weather events overwhelmed customer portal and outage management systems, preventing customers from reporting issues.',
    solution:
      'AutoloadAI tested smart grid integration, SCADA systems, and customer-facing applications under 10x normal load conditions.',
    results: [
      { metric: '100%', label: 'Uptime during storm', icon: Clock },
      { metric: '<2s', label: 'Alert response', icon: TrendingUp },
      { metric: '60%', label: 'Cost reduction', icon: DollarSign },
      { metric: '5M', label: 'Smart meters tested', icon: Users },
    ],
    quote: {
      text: 'When the storm hit, our systems performed flawlessly. AutoloadAI prepared us for the worst.',
      author: 'Head of IT Infrastructure',
    },
    color: 'from-amber-500 to-amber-600',
    featured: false,
  },
];

export function CaseStudiesList() {
  const featured = caseStudies.find((cs) => cs.featured);
  const others = caseStudies.filter((cs) => !cs.featured);

  return (
    <section className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Featured Case Study */}
        {featured && (
          <motion.div
            className="mb-20"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="bg-gradient-to-br from-background-alt to-white rounded-3xl border border-border overflow-hidden">
              <div className="grid lg:grid-cols-2">
                {/* Content */}
                <div className="p-8 lg:p-12">
                  <div className="flex items-center gap-3 mb-6">
                    <Badge variant="primary">Featured</Badge>
                    <Badge variant="outline">{featured.industry}</Badge>
                  </div>

                  <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
                    {featured.title}
                  </h2>

                  <p className="text-foreground-muted mb-6">
                    <strong>Challenge:</strong> {featured.challenge}
                  </p>

                  <p className="text-foreground-muted mb-8">
                    <strong>Solution:</strong> {featured.solution}
                  </p>

                  <blockquote className="border-l-4 border-primary pl-4 mb-8">
                    <p className="italic text-foreground mb-2">
                      &ldquo;{featured.quote.text}&rdquo;
                    </p>
                    <cite className="text-sm text-foreground-muted">
                      — {featured.quote.author}, {featured.client}
                    </cite>
                  </blockquote>

                  <div className="flex gap-4">
                    <Button
                      variant="primary"
                      icon={<Download className="w-4 h-4" />}
                    >
                      Download PDF
                    </Button>
                    <Link href="/contact">
                      <Button
                        variant="outline"
                        icon={<ArrowRight className="w-4 h-4" />}
                        iconPosition="right"
                      >
                        Get Similar Results
                      </Button>
                    </Link>
                  </div>
                </div>

                {/* Results */}
                <div className={`bg-gradient-to-br ${featured.color} p-8 lg:p-12 text-white`}>
                  <h3 className="text-xl font-bold mb-8">Key Results</h3>
                  <div className="grid grid-cols-2 gap-6">
                    {featured.results.map((result) => (
                      <div key={result.label}>
                        <result.icon className="w-8 h-8 mb-3 opacity-80" />
                        <div className="text-4xl font-bold mb-1">
                          {result.metric}
                        </div>
                        <div className="text-sm opacity-80">{result.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Other Case Studies */}
        <SectionHeading
          subtitle="More Success Stories"
          title="Results Across Industries"
          description="See how organizations of all sizes achieve measurable improvements."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {others.map((study, index) => (
            <motion.div
              key={study.id}
              className="bg-white rounded-2xl border border-border overflow-hidden hover:shadow-xl transition-shadow"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Header */}
              <div className={`bg-gradient-to-r ${study.color} p-6 text-white`}>
                <div className="flex items-center gap-3 mb-4">
                  <study.icon className="w-8 h-8" />
                  <Badge className="bg-white/20 text-white border-0">
                    {study.industry}
                  </Badge>
                </div>
                <h3 className="text-xl font-bold">{study.title}</h3>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-sm text-foreground-muted mb-6 line-clamp-3">
                  {study.challenge}
                </p>

                {/* Key Metrics */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {study.results.slice(0, 2).map((result) => (
                    <div key={result.label}>
                      <div className="text-2xl font-bold text-primary">
                        {result.metric}
                      </div>
                      <div className="text-xs text-foreground-muted">
                        {result.label}
                      </div>
                    </div>
                  ))}
                </div>

                <Button
                  variant="outline"
                  fullWidth
                  icon={<ArrowRight className="w-4 h-4" />}
                  iconPosition="right"
                >
                  Read Full Story
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Download All CTA */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-foreground-muted mb-4">
            Want all case studies in one document?
          </p>
          <Button
            variant="secondary"
            icon={<Download className="w-5 h-5" />}
          >
            Download Case Study Collection
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
