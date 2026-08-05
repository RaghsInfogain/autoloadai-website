/* ============================================
   Pricing page data - plans and comparison features
   ============================================ */

export interface PlanFeature {
  name: string;
  starter?: boolean;
  professional?: boolean;
  organization?: boolean;
}

export interface Plan {
  id: string;
  name: string;
  price: number;
  period: string;
  description: string;
  features: string[];
  ctaText: string;
  ctaHref: string;
  highlighted?: boolean;
}

export const plans: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: 9,
    period: 'month',
    description: 'Perfect for personal use',
    features: [
      'Up to 1 user',
      'Analytics platform',
      '30-day free trial',
      'Team libraries',
    ],
    ctaText: 'Get Started',
    ctaHref: '/contact?plan=starter',
    highlighted: false,
  },
  {
    id: 'professional',
    name: 'Professional',
    price: 12,
    period: 'month',
    description: 'Perfect for small teams',
    features: [
      'Up to 20 users',
      'Smart analytics platform',
      '30-day free trial',
      'Team libraries',
      'Chat support 24/7',
    ],
    ctaText: 'Get Started',
    ctaHref: '/contact?plan=professional',
    highlighted: true,
  },
  {
    id: 'organization',
    name: 'Organization',
    price: 20,
    period: 'month',
    description: 'Perfect for organizations',
    features: [
      'Unlimited users',
      'System analytics',
      '30-day free trial',
      'Team libraries',
      'Chat support 24/7',
      'Advanced support services',
    ],
    ctaText: 'Contact Sales',
    ctaHref: '/contact?plan=organization',
    highlighted: false,
  },
];

export const compareFeatures: PlanFeature[] = [
  { name: '30-day free trial', starter: true, professional: true, organization: true },
  { name: 'Team libraries', starter: true, professional: true, organization: true },
  { name: 'Smart analytics platform', starter: false, professional: true, organization: true },
  { name: 'Chat support 24/7', starter: false, professional: true, organization: true },
  { name: 'System analytics', starter: false, professional: false, organization: true },
  { name: 'Advanced support services', starter: false, professional: false, organization: true },
];
