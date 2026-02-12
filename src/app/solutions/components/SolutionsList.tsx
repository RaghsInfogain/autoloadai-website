'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { SectionHeading, Button } from '@/components/ui';
import {
  Server,
  Globe,
  Monitor,
  Smartphone,
  Route,
  Bot,
  Sparkles,
  ArrowRight,
  Check,
} from 'lucide-react';

/* ============================================
   Solution Visuals - Thematic charts/graphs per solution
   ============================================ */

function SolutionVisual({ solutionId }: { solutionId: string }) {
  switch (solutionId) {
    case 'server-side':
      return (
        <motion.div
          className="rounded-xl overflow-hidden border border-border bg-white shadow-sm flex items-center justify-center min-h-[240px] relative"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Image
            src="/images/solutions/server-side-performance-grade.png"
            alt="Server-side performance testing dashboard showing overall grade and metrics for Performance, Reliability, User Experience, and Scalability"
            width={560}
            height={360}
            className="w-full h-auto max-h-[420px] object-contain"
          />
        </motion.div>
      );
    case 'api':
      return (
        <motion.div
          className="rounded-xl overflow-hidden border border-border bg-white shadow-sm flex items-center justify-center min-h-[240px] relative"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Image
            src="/images/solutions/api-performance-graph.png"
            alt="API performance testing graph showing virtual users and average response time over time"
            width={560}
            height={360}
            className="w-full h-auto max-h-[420px] object-contain"
          />
        </motion.div>
      );
    case 'client-side':
      return (
        <motion.div
          className="rounded-xl overflow-hidden border border-border bg-white shadow-sm flex items-center justify-center min-h-[240px] relative"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Image
            src="/images/solutions/client-side-browser-performance.png"
            alt="Client-side and browser performance metrics: full page load time breakdown including connection time, request processing time, and browser time"
            width={560}
            height={360}
            className="w-full h-auto max-h-[420px] object-contain"
          />
        </motion.div>
      );
    case 'mobile':
      return (
        <motion.div
          className="rounded-xl overflow-hidden border border-border bg-white shadow-sm flex items-center justify-center min-h-[240px] relative"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Image
            src="/images/solutions/mobile-app-performance-testing.png"
            alt="Mobile app performance testing: load test, endurance test, and stress tests"
            width={560}
            height={360}
            className="w-full h-auto max-h-[420px] object-contain"
          />
        </motion.div>
      );
    case 'e2e-journey':
      return (
        <motion.div
          className="rounded-xl overflow-hidden border border-border bg-white shadow-sm flex items-center justify-center min-h-[240px] relative"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Image
            src="/images/solutions/end-to-end-user-journey-testing.png"
            alt="End-to-end user journey testing: customer journey dashboard with stages, sentiment analysis, and feedback categories"
            width={560}
            height={360}
            className="w-full h-auto max-h-[420px] object-contain"
          />
        </motion.div>
      );
    case 'bot-ui-storm':
      return (
        <motion.div
          className="rounded-xl overflow-hidden border border-border bg-white shadow-sm flex items-center justify-center min-h-[240px] relative"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Image
            src="/images/solutions/bot-driven-ui-testing.png"
            alt="Bot-driven UI testing dashboard: completed tested URLs, UEM results with Performance, Accessibility, Best Practices, SEO gauges, and performance metrics"
            width={560}
            height={360}
            className="w-full h-auto max-h-[420px] object-contain"
          />
        </motion.div>
      );
    case 'ai-insights':
      return (
        <motion.div
          className="rounded-xl overflow-hidden border border-border bg-white shadow-sm flex items-center justify-center min-h-[240px] relative"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Image
            src="/images/solutions/ai-driven-performance-insights.png"
            alt="AI-driven performance insights: System Health Assessment with stability, resources, contention, and bottlenecks analysis"
            width={560}
            height={360}
            className="w-full h-auto max-h-[420px] object-contain"
          />
        </motion.div>
      );
    default:
      return null;
  }
}

/* ============================================
   Solutions List Section
   Purpose-Built for Every Scenario
   ============================================ */

const solutions = [
  {
    id: 'server-side',
    icon: Server,
    title: 'Server-Side Performance Testing',
    description:
      'Ensure backend scalability, stability, and reliability under real-world load.',
    useCases: [
      'Test microservices, databases, and backend systems at scale',
      'Simulate realistic traffic across locations and channels',
      'Identify bottlenecks using AI-driven analysis and grading',
    ],
  },
  {
    id: 'api',
    icon: Globe,
    title: 'API Performance Testing',
    description:
      'Validate API speed, reliability, and scalability before they impact users.',
    useCases: [
      'Generate tests directly from Postman collections',
      'Test REST and service-based architectures at scale',
      'Detect latency, errors, and throughput limits early',
      'Ensure API readiness for peak traffic',
    ],
  },
  {
    id: 'client-side',
    icon: Monitor,
    title: 'Client-Side & Browser Performance',
    description:
      'Understand how performance truly feels to real users.',
    useCases: [
      'Analyze browser, network, and server timing breakdowns',
      'Measure loading, visual stability, and interactivity metrics',
      'Optimize page load and frontend responsiveness',
    ],
  },
  {
    id: 'mobile',
    icon: Smartphone,
    title: 'Mobile Performance Testing',
    description:
      'Deliver fast, stable mobile experiences across devices and networks.',
    useCases: [
      'Test mobile app and mobile web performance under load',
      'Simulate real network conditions and user behavior',
      'Identify performance issues impacting mobile user journeys',
    ],
  },
  {
    id: 'e2e-journey',
    icon: Route,
    title: 'End-to-End User Journey Testing',
    description:
      'Validate complete business flows under realistic load.',
    useCases: [
      'Test critical journeys from login to transaction completion',
      'Combine UI, API, and backend performance in one scenario',
      'Detect failures across the full application stack',
    ],
  },
  {
    id: 'bot-ui-storm',
    icon: Bot,
    title: 'Bot-Driven & UI Storm Testing',
    description:
      'Stress-test your UI beyond predefined paths.',
    useCases: [
      'Simulate users with intelligent performance bots',
      'Execute static pages or full end-to-end flows at scale',
      'Traverse all application pages with UI Storm testing',
      'Generate comprehensive UI performance reports',
    ],
  },
  {
    id: 'ai-insights',
    icon: Sparkles,
    title: 'AI-Driven Performance Insights',
    description:
      'Turn performance data into confident decisions.',
    useCases: [
      'Automatically detect bottlenecks and anomalies',
      'Compare results across runs and environments',
      'Get optimization recommendations and release readiness grades',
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
          description="Choose the right testing approach for your needs — or combine multiple solutions for comprehensive performance coverage."
        />

        <div className="mt-12 space-y-0">
          {solutions.map((solution, index) => (
            <motion.div
              key={solution.id}
              id={solution.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              {index > 0 && (
                <div className="py-8 flex justify-center" aria-hidden>
                  <span className="text-2xl text-border font-light">⸻</span>
                </div>
              )}
              <div
                className={`flex flex-col lg:flex-row gap-8 lg:gap-12 items-stretch ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className="flex-1 w-full min-w-0">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-primary-hover flex items-center justify-center shrink-0">
                      <solution.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-bold text-foreground">
                      {solution.title}
                    </h3>
                  </div>

                  <p className="text-lg text-foreground-muted mb-6">
                    {solution.description}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {solution.useCases.map((useCase) => (
                      <li
                        key={useCase}
                        className="flex items-start gap-2 text-sm"
                      >
                        <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span className="text-foreground">{useCase}</span>
                      </li>
                    ))}
                  </ul>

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

                <div className="flex-1 w-full lg:max-w-md lg:min-w-[320px]">
                  <SolutionVisual solutionId={solution.id} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
