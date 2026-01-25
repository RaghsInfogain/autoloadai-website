import { Metadata } from 'next';
import { PlatformHero } from './components/PlatformHero';
import { PlatformFeatures } from './components/PlatformFeatures';
import { TechSpecs } from './components/TechSpecs';
import { Integrations } from './components/Integrations';
import { CTA } from '@/components/sections';

/* ============================================
   Platform Page
   Detailed platform capabilities
   ============================================ */

export const metadata: Metadata = {
  title: 'Platform',
  description:
    'Explore AutoloadAI\'s GenAI-powered performance testing platform. End-to-end testing capabilities, auto-correlation, UI Performance Bot, and seamless CI/CD integration.',
  openGraph: {
    title: 'Platform | AutoloadAI Systems',
    description:
      'Explore AutoloadAI\'s GenAI-powered performance testing platform with end-to-end testing capabilities.',
  },
};

export default function PlatformPage() {
  return (
    <>
      <PlatformHero />
      <PlatformFeatures />
      <TechSpecs />
      <Integrations />
      <CTA />
    </>
  );
}
