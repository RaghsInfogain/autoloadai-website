import { Metadata } from 'next';
import { IndustriesHero } from './components/IndustriesHero';
import { IndustryDetails } from './components/IndustryDetails';
import { CTA } from '@/components/sections';

/* ============================================
   Industries Page
   Industry-specific solutions
   ============================================ */

export const metadata: Metadata = {
  title: 'Industries',
  description:
    'AutoloadAI serves enterprise clients across Banking, Telecom, Utilities, Retail, and Mobile. Industry-specific performance testing expertise.',
  openGraph: {
    title: 'Industries | AutoloadAI Systems',
    description:
      'Industry-specific performance testing solutions for Banking, Telecom, Utilities, and Retail.',
  },
};

export default function IndustriesPage() {
  return (
    <>
      <IndustriesHero />
      <IndustryDetails />
      <CTA />
    </>
  );
}
