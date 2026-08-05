import { Metadata } from 'next';
import { CapabilitiesHero } from './components/CapabilitiesHero';
import { TrustIndustryBar } from './components/TrustIndustryBar';
import { CapabilitiesOverview } from './components/CapabilitiesOverview';
import { DetailedSections } from './components/DetailedSections';
import { DeliveryModelSection } from './components/DeliveryModelSection';
import { CTASection } from '@/components/capabilities';

/* ============================================
   Our Capabilities Page
   Dark professional theme - QA, performance engineering, AI reliability
   ============================================ */

export const metadata: Metadata = {
  title: 'Our Capabilities',
  description:
    'End-to-end QA, performance engineering, and AI reliability testing. Build fast, scale safely, release without fear. Microservices, CI/CD, web, mobile, API, and AI systems.',
  openGraph: {
    title: 'Our Capabilities | AutoloadAI',
    description: 'QA, performance engineering, and AI reliability consulting. Build fast. Scale safely. Release without fear.',
  },
};

export default function CapabilitiesPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <CapabilitiesHero />
      <TrustIndustryBar />
      <CapabilitiesOverview />
      <DetailedSections />
      <DeliveryModelSection />
      <CTASection
        headline="Stop guessing about performance and quality. Start releasing with confidence."
        buttonText="Schedule a 30-minute Consultation"
        buttonHref="/contact?topic=consultation"
      />
    </div>
  );
}
