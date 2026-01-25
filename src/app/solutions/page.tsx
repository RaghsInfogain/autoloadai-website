import { Metadata } from 'next';
import { SolutionsHero } from './components/SolutionsHero';
import { SolutionsList } from './components/SolutionsList';
import { Comparison } from './components/Comparison';
import { CTA } from '@/components/sections';

/* ============================================
   Solutions Page
   Testing solutions and use cases
   ============================================ */

export const metadata: Metadata = {
  title: 'Solutions',
  description:
    'Explore AutoloadAI\'s comprehensive performance testing solutions: load testing, stress testing, API testing, regression testing, and mobile application testing.',
  openGraph: {
    title: 'Solutions | AutoloadAI Systems',
    description:
      'Comprehensive performance testing solutions for every use case.',
  },
};

export default function SolutionsPage() {
  return (
    <>
      <SolutionsHero />
      <SolutionsList />
      <Comparison />
      <CTA />
    </>
  );
}
