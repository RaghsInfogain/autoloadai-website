/* ============================================
   QA & Testing Services - Data
   Data-driven content for service sections
   ============================================ */

import type { ReactNode } from 'react';

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  intro: string;
  deliver: string[];
  benefits: string[];
  ctaText: string;
  ctaHref: string;
  icon: ReactNode;
}

/* Inline SVG icons (no lucide-react) - simple 24x24 style */
const IconGauge = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
    <circle cx="12" cy="12" r="4" />
    <path d="M12 8v4l2 2" />
  </svg>
);

const IconUserCheck = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    <path d="m16 11 2 2 4-4" />
  </svg>
);

const IconBot = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M12 8V4H8" />
    <rect x="4" y="8" width="16" height="12" rx="2" />
    <path d="M2 14h2M20 14h2M15 13v2M9 13v2" />
  </svg>
);

const IconUsers = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

export const servicesData: Omit<ServiceItem, 'icon'>[] = [
  {
    id: 'performance',
    title: 'Performance Testing & Engineering Services',
    subtitle: 'Scale with confidence. Ship with clarity.',
    intro:
      'End-to-end performance testing and engineering to ensure your applications meet SLAs, scale under load, and deliver a great user experience. We combine platform expertise with deep engineering to find bottlenecks, tune systems, and embed performance into your delivery lifecycle.',
    deliver: [
      'Load, stress, spike, and soak testing (web, API, mobile, microservices)',
      'Performance baseline & SLA validation; capacity planning',
      'CI/CD-integrated performance gates and trend analysis',
      'Root-cause analysis, tuning recommendations, and performance audits',
      'Performance testing strategy, tooling, and center-of-excellence setup',
    ],
    benefits: [
      'Release with confidence using data-driven performance grades',
      'Catch regressions early and avoid production incidents',
      'Optimize infrastructure and application performance holistically',
    ],
    ctaText: 'Discuss performance needs',
    ctaHref: '/contact?topic=performance',
  },
  {
    id: 'manual',
    title: 'Manual Testing Services',
    subtitle: 'Human-led quality. Business-aligned coverage.',
    intro:
      'Exploratory and structured manual testing to validate real user journeys, reduce release risk, and improve usability.',
    deliver: [
      'Test strategy & test case design',
      'Exploratory testing',
      'Regression and smoke testing',
      'Cross-browser and cross-device testing',
      'Defect reporting and triage',
    ],
    benefits: [
      'Higher confidence in release quality',
      'Better user experience and usability',
      'Fewer escaped defects in production',
    ],
    ctaText: 'Discuss manual testing',
    ctaHref: '/contact?topic=manual-testing',
  },
  {
    id: 'automation',
    title: 'Automation Testing Services',
    subtitle: 'Fast feedback. Stable pipelines.',
    intro:
      'Automation frameworks and CI/CD integration to speed up releases while maintaining reliable quality signals.',
    deliver: [
      'UI and API test automation (Selenium, Cypress, Playwright, etc.)',
      'CI integration and reporting dashboards',
      'Test data strategy and management',
      'Flaky test reduction and maintenance',
      'Maintenance and evolution plan',
    ],
    benefits: [
      'Shorter release cycles',
      'Early defect detection',
      'Reduced manual regression effort',
    ],
    ctaText: 'Discuss automation testing',
    ctaHref: '/contact?topic=automation-testing',
  },
  {
    id: 'resourcing',
    title: 'QA Resourcing',
    subtitle: 'Scale your QA team on demand.',
    intro:
      'Flexible QA staffing—engineers, leads, and specialists—to match your roadmap without long hiring cycles.',
    deliver: [
      'QA engineers and test analysts',
      'Test leads and QA managers',
      'Release ramp-up and peak support',
      'Long-term dedicated or part-time options',
      'Onsite and remote engagement models',
    ],
    benefits: [
      'Faster scaling without hiring delays',
      'Lower overhead than full-time hires',
      'Consistent delivery support',
    ],
    ctaText: 'Discuss resourcing',
    ctaHref: '/contact?topic=resourcing',
  },
];

const iconMap: Record<string, ReactNode> = {
  performance: <IconGauge />,
  manual: <IconUserCheck />,
  automation: <IconBot />,
  resourcing: <IconUsers />,
};

export function getServicesWithIcons(): ServiceItem[] {
  return servicesData.map((s) => ({
    ...s,
    icon: iconMap[s.id] ?? null,
  }));
}
