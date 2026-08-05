import { Metadata } from 'next';
import { PricingHero } from './components/PricingHero';
import { PricingCards } from './components/PricingCards';
import { ComparePlans } from './components/ComparePlans';
import { PricingCta } from './components/PricingCta';

/* ============================================
   Pricing Page - Flexible Plans
   ============================================ */

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'Flexible plans for performance testing. Choose Starter, Professional, or Organization—scale from personal use to enterprise.',
  openGraph: {
    title: 'Pricing | AutoloadAI',
    description: 'Flexible plans for performance testing and QA.',
  },
};

export default function PricingPage() {
  return (
    <>
      <PricingHero />
      <PricingCards />
      <ComparePlans />
      <PricingCta />
    </>
  );
}
