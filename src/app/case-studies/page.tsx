import { Metadata } from 'next';
import { CaseStudiesHero } from './components/CaseStudiesHero';
import { CaseStudiesList } from './components/CaseStudiesList';
import { CTA } from '@/components/sections';

/* ============================================
   Case Studies Page
   Customer success stories
   ============================================ */

export const metadata: Metadata = {
  title: 'Case Studies',
  description:
    'Read success stories from AutoloadAI customers. Real metrics, real results across Banking, Telecom, Retail, and more industries.',
  openGraph: {
    title: 'Case Studies | AutoloadAI Systems',
    description:
      'Real customer success stories with measurable performance improvements.',
  },
};

export default function CaseStudiesPage() {
  return (
    <>
      <CaseStudiesHero />
      <CaseStudiesList />
      <CTA />
    </>
  );
}
