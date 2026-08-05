import { Metadata } from 'next';
import { ResourcesHero } from './components/ResourcesHero';
import { ResourcesList } from './components/ResourcesList';
import { CTA } from '@/components/sections';

/* ============================================
   Resources Page
   Whitepapers, guides, and downloads
   ============================================ */

export const metadata: Metadata = {
  title: 'Resources',
  description:
    'Download whitepapers, performance testing guides, ROI calculators, and best practices from AutoloadAI. Free resources for performance engineers.',
  openGraph: {
    title: 'Resources | AutoloadAI Systems',
    description:
      'Free resources: whitepapers, guides, and tools for performance testing.',
  },
};

export default function ResourcesPage() {
  return (
    <>
      <ResourcesHero />
      <ResourcesList />
      <CTA />
    </>
  );
}
