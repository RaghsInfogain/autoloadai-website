'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Badge } from '@/components/ui';
import {
  ChevronRight,
  Check,
  Target,
  LayoutDashboard,
  Code,
  Zap,
  BarChart3,
  Monitor,
  Bot,
  CalendarCheck,
} from 'lucide-react';

/* ============================================
   Features Section
   AutoloadAI Solution Capabilities
   ============================================ */

const features = [
  {
    id: 'dashboarding',
    icon: LayoutDashboard,
    title: 'Intelligent Dashboarding',
    subtitle: 'Role-Based Visibility',
    description:
      'AutoloadAI provides customizable dashboards tailored to different stakeholders. Performance Engineers get deep-dive metrics, SLA breaches, response time distributions, errors, and correlations. Performance Managers see test progress, trend analysis, environment readiness, and risk indicators. Program Managers get high-level scorecards, performance grades, and release go/no-go visibility. Dashboards support drill-down from executive summaries to transaction-level insights.',
    benefits: [
      'Performance Engineers: Deep-dive metrics, SLA breaches, response time distributions',
      'Performance Managers: Test progress, trend analysis, risk indicators',
      'Program Managers: High-level scorecards, performance grades, go/no-go visibility',
      'Drill-down from executive summaries to transaction-level insights',
    ],
    color: 'primary',
  },
  {
    id: 'scripting',
    icon: Code,
    title: 'Smart Scripting Engine',
    subtitle: 'Web & API Scripts',
    description:
      'Create high-quality web scripts using a built-in recorder, upload browser network traffic, or migrate existing JMeter scripts to AutoloadAI. Scripts are 70–80% production-ready out of the box with automatic cleanup of static and irrelevant traffic, standardized naming, smart correlation for dynamic values, and simple placeholders for parameterization. For APIs, upload Postman collections to automatically generate API scripts with clean transaction naming and built-in handling for tokens, headers, and dynamic data.',
    benefits: [
      'Web: Built-in recorder, upload traffic, or migrate JMeter scripts',
      '70–80% production-ready out of the box; automatic cleanup of static traffic',
      'Standardized naming, smart correlation, simple parameterization',
      'API: Upload Postman collections; auto-generate scripts; tokens, headers, dynamic data',
    ],
    color: 'secondary',
  },
  {
    id: 'execution',
    icon: Zap,
    title: 'Powerful Execution Engine',
    subtitle: 'Realistic Load Simulation',
    description:
      'Design real-world scenarios with full control: script-wise load distribution, location-wise traffic simulation, and channel-wise distribution (Web, Mobile, API). Supported load patterns include realistic user behavior models, uniform load, stress and spike testing, and fully custom load profiles. Run multiple tests concurrently or sequentially, schedule load tests, and reuse scenarios across environments.',
    benefits: [
      'Script-wise, location-wise, and channel-wise (Web, Mobile, API) distribution',
      'Realistic user behavior, uniform load, stress/spike, custom load profiles',
      'Run tests concurrently or sequentially; schedule load tests',
      'Reuse scenarios across environments',
    ],
    color: 'primary',
  },
  {
    id: 'reporting',
    icon: BarChart3,
    title: 'Advanced Reporting & AI Insights',
    subtitle: 'Live Monitoring & AI Analysis',
    description:
      'Live monitoring delivers real-time performance metrics during execution, SLA breach detection, and integrated server and application metrics. AutoloadAI’s AI engine analyzes test data to detect anomalies and bottlenecks, compare current runs with baselines, and identify recurring performance patterns. Every test run generates a clear, executive-ready report: executive summary, performance grade, facts and observations, identified issues, optimization and tuning plan, actionable recommendations, and final conclusion and release readiness.',
    benefits: [
      'Live monitoring: Real-time metrics, SLA breach detection, server & app metrics',
      'AI analysis: Anomalies, baselines comparison, recurring patterns',
      'Grading-based reports: Executive summary, performance grade, observations',
      'Identified issues, optimization plan, actionable recommendations, release readiness',
    ],
    color: 'secondary',
  },
  {
    id: 'test-mgmt',
    icon: CalendarCheck,
    title: 'Test Management & Comparison',
    subtitle: 'Schedule & Compare',
    description:
      'Schedule and automate load tests, compare test results across builds and environments, track performance trends over time, and identify regressions early.',
    benefits: [
      'Schedule and automate load tests',
      'Compare test results across builds and environments',
      'Track performance trends over time',
      'Identify regressions early',
    ],
    color: 'primary',
  },
  {
    id: 'client-ux',
    icon: Monitor,
    title: 'Client-Side & User Experience Performance',
    subtitle: 'Browser & UX Metrics',
    description:
      'Gain visibility into browser navigation timing: time spent in browser processing, network latency, and server response time. Measure real user experience with industry-aligned metrics: page loading performance, visual stability, and interactivity responsiveness. Analyze response times based on browser component availability and page load event completion.',
    benefits: [
      'Browser Navigation Timing: Processing time, network latency, server response',
      'User Experience: Page load, visual stability, interactivity responsiveness',
      'Page Load & Component Analysis: Component availability, load event completion',
    ],
    color: 'secondary',
  },
  {
    id: 'bots-ui-storm',
    icon: Bot,
    title: 'Bot-Driven & UI Storm Testing',
    subtitle: 'Intelligent Bots & UI Storm',
    description:
      'Build custom bots to simulate users; support static pages or complete end-to-end flows and execute bots at scale for performance and stability validation. AutoloadAI’s UI Storm engine traverses all possible application pages, performs extensive UI-level performance testing, and generates comprehensive UI performance reports.',
    benefits: [
      'Intelligent Performance Bots: Custom bots, static or end-to-end flows',
      'Execute bots at scale for performance and stability validation',
      'UI Storm: Traverses all pages, extensive UI-level testing',
      'Comprehensive UI performance reports',
    ],
    color: 'primary',
  },
  {
    id: 'holistic',
    icon: Target,
    title: 'Solve Performance Problems Holistically',
    subtitle: 'End-to-End Visibility',
    description:
      'AutoloadAI delivers end-to-end visibility across servers, networks, browsers, and user journeys—so you always know where and why performance breaks.',
    benefits: [
      'Correlate backend metrics with real user experience',
      'Automatically identify bottlenecks and root causes',
      'Get AI-driven recommendations and performance grades',
      'Detect regressions early and release with confidence',
    ],
    color: 'secondary',
  },
];

// Holistic Performance Testing pillars (card titles match reference)
const holisticPillars = [
  { label: 'Intelligent Dashboarding & Analytics', icon: LayoutDashboard },
  { label: 'Smart Scripting Engine for Efficiency', icon: Code },
  { label: 'Powerful Execution & Load Testing', icon: Zap },
  { label: 'Advanced Reporting & AI Insights', icon: BarChart3 },
  { label: 'Comprehensive Test Management', icon: CalendarCheck },
  { label: 'Client-Side & User Experience Monitoring', icon: Monitor },
  { label: 'AI-Driven & UI Storm Testing', icon: Bot },
  { label: 'Holistic Performance Problem Solving', icon: Target },
];

function Features() {
  const [activeFeature, setActiveFeature] = useState(features[0]);

  return (
    <section className="py-20 lg:py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Achieve Peak Performance - Hero + visual + 8 cards (reference style) */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {/* Hero row: headline + subtext left, illustration right */}
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center mb-14">
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
                Achieve Peak Performance, Effortlessly.
              </h2>
              <p className="mt-4 text-lg text-foreground-muted max-w-xl leading-relaxed">
                Unify your testing workflow with a platform designed for end-to-end visibility and confident, high-quality releases. Streamline every stage, from intelligent scripting to advanced AI insights.
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden border border-border bg-gradient-to-br from-violet-100 to-violet-200/80 aspect-[4/3] max-h-[320px] flex items-center justify-center">
              <svg className="w-full h-full object-cover opacity-90" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                <defs>
                  <pattern id="hexagons" x="0" y="0" width="28" height="32" patternUnits="userSpaceOnUse">
                    <path d="M14 0l14 8v16l-14 8-14-8V8L14 0z" stroke="rgb(139 92 246)" strokeWidth="0.5" fill="none" opacity="0.6" />
                    <path d="M0 16l14 8 14-8M0 8l14 8 14-8" stroke="rgb(124 58 237)" strokeWidth="0.4" fill="none" opacity="0.4" />
                  </pattern>
                </defs>
                <rect width="400" height="300" fill="url(#hexagons)" />
              </svg>
            </div>
          </div>

          {/* 8 service cards: icon in light blue circle + number + title */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {holisticPillars.map((pillar, index) => {
              const Icon = pillar.icon;
              const number = String(index + 1).padStart(2, '0');
              return (
                <motion.div
                  key={pillar.label}
                  className="rounded-xl border border-border bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-3">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <span className="text-2xl font-bold text-foreground">{number}</span>
                    <p className="mt-2 text-sm font-medium text-foreground leading-snug">
                      {pillar.label}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <p className="text-center text-sm text-foreground-muted mt-10 max-w-2xl mx-auto">
            Unifying every dimension—scripting, execution, monitoring, and reporting—in one connected platform.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Feature List - Left - compact so all 8 pillars fit in one view */}
          <div className="lg:col-span-2 space-y-1">
            {features.map((feature) => (
              <motion.button
                key={feature.id}
                onClick={() => setActiveFeature(feature)}
                className={`w-full text-left py-2.5 px-3 rounded-lg transition-all duration-300 ${
                  activeFeature.id === feature.id
                    ? 'bg-gradient-to-r from-primary/10 to-secondary/10 border-2 border-primary/20'
                    : 'bg-background-alt hover:bg-background-alt/80 border-2 border-transparent'
                }`}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.99 }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                      activeFeature.id === feature.id
                        ? feature.color === 'primary'
                          ? 'bg-primary text-white'
                          : 'bg-secondary text-white'
                        : 'bg-white text-foreground-muted'
                    }`}
                  >
                    <feature.icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground text-sm leading-tight">
                      {feature.title}
                    </h3>
                    <p className="text-xs text-foreground-muted leading-tight">
                      {feature.subtitle}
                    </p>
                  </div>
                  <ChevronRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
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
