'use client';

import {
  Gauge,
  UserCheck,
  Bot,
  Sparkles,
  Users,
} from 'lucide-react';
import type { ServiceSectionProps } from '@/components/capabilities';

/* ============================================
   Detailed capability sections - content + illustration
   ============================================ */

function IlluGauge() {
  return (
    <div className="flex items-center justify-center gap-4">
      <Gauge className="w-24 h-24 text-slate-500" strokeWidth={1.5} />
    </div>
  );
}
function IlluUserCheck() {
  return <UserCheck className="w-24 h-24 text-slate-500" strokeWidth={1.5} />;
}
function IlluBot() {
  return <Bot className="w-24 h-24 text-slate-500" strokeWidth={1.5} />;
}
function IlluSparkles() {
  return <Sparkles className="w-24 h-24 text-slate-500" strokeWidth={1.5} />;
}
function IlluUsers() {
  return <Users className="w-24 h-24 text-slate-500" strokeWidth={1.5} />;
}

export const detailedSections: Omit<ServiceSectionProps, 'index'>[] = [
  {
    id: 'performance',
    title: 'Performance Testing & Engineering',
    body: 'End-to-end performance testing and engineering to ensure your applications meet SLAs, scale under load, and deliver a great user experience. We combine platform expertise with deep engineering to find bottlenecks, tune systems, and embed performance into your delivery lifecycle.',
    bullets: [
      'Load, stress, spike, and soak testing (web, API, mobile, microservices)',
      'Performance baseline & SLA validation; capacity planning',
      'CI/CD-integrated performance gates and trend analysis',
      'Root-cause analysis, tuning recommendations, and performance audits',
    ],
    ctaText: 'Discuss Performance Needs',
    ctaHref: '/contact?topic=performance',
    imageSrc: '/images/capabilities/performance.jpg',
    imageAlt: 'Performance Testing & Engineering',
    illustration: <IlluGauge />,
    reverse: false,
  },
  {
    id: 'manual',
    title: 'Manual Testing',
    subtitle: 'Human-led quality. Business-aligned coverage.',
    body: 'Exploratory and structured manual testing to validate real user journeys, reduce release risk, and improve usability.',
    bullets: [
      'Test strategy & test case design',
      'Exploratory testing',
      'Regression and smoke testing',
      'Cross-browser and cross-device testing',
      'Defect reporting and triage',
    ],
    ctaText: 'Discuss Manual Testing',
    ctaHref: '/contact?topic=manual-testing',
    imageSrc: '/images/capabilities/manual-testing.jpg',
    imageAlt: 'Manual Testing',
    illustration: <IlluUserCheck />,
    reverse: true,
  },
  {
    id: 'automation',
    title: 'Automation Testing',
    subtitle: 'Fast feedback. Stable pipelines.',
    body: 'Automation frameworks and CI/CD integration to speed up releases while maintaining reliable quality signals.',
    bullets: [
      'UI and API test automation (Selenium, Cypress, Playwright)',
      'CI integration and reporting dashboards',
      'Test data strategy and management',
      'Flaky test reduction and maintenance',
    ],
    ctaText: 'Discuss Automation Testing',
    ctaHref: '/contact?topic=automation-testing',
    imageSrc: '/images/capabilities/automation-testing.jpg',
    imageAlt: 'Automation Testing',
    illustration: <IlluBot />,
    reverse: false,
  },
  {
    id: 'genai',
    title: 'GenAI Solutions Testing',
    subtitle: 'Make AI reliable, safe, and production-ready.',
    body: 'We validate generative AI systems for accuracy, safety, and performance so you can ship with confidence.',
    bullets: [
      'Prompt and response quality evaluation',
      'Hallucination detection and accuracy scoring',
      'RAG pipeline validation and grounding checks',
      'Guardrail and safety testing (toxicity, bias, prompt injection)',
      'Model latency, throughput and token cost benchmarking',
      'AI regression testing across model updates',
      'Human-in-the-loop evaluation workflows',
    ],
    ctaText: 'Discuss AI Testing Needs',
    ctaHref: '/contact?topic=genai-testing',
    imageSrc: '/images/capabilities/genai-testing.jpg',
    imageAlt: 'GenAI Solutions Testing',
    illustration: <IlluSparkles />,
    reverse: true,
  },
  {
    id: 'resourcing',
    title: 'QA Resourcing',
    subtitle: 'Scale your QA team on demand.',
    body: 'Flexible QA staffing—engineers, leads, and specialists—to match your roadmap without long hiring cycles.',
    bullets: [
      'QA engineers and test analysts',
      'Test leads and QA managers',
      'Release ramp-up and peak support',
      'Onsite and remote engagement models',
    ],
    ctaText: 'Discuss Resourcing',
    ctaHref: '/contact?topic=resourcing',
    imageSrc: '/images/capabilities/resourcing.jpg',
    imageAlt: 'QA Resourcing',
    illustration: <IlluUsers />,
    reverse: false,
  },
];
