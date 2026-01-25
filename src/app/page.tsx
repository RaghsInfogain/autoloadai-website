import {
  Hero,
  TrustLogos,
  Metrics,
  Features,
  Industries,
  Testimonials,
  CTA,
} from '@/components/sections';

/* ============================================
   Home Page
   Main landing page with all sections
   ============================================ */

export default function HomePage() {
  return (
    <>
      {/* Hero Section - Primary value proposition */}
      <Hero />
      
      {/* Trust Logos - Social proof */}
      <TrustLogos />
      
      {/* Metrics Section - Quantified impact */}
      <Metrics />
      
      {/* Features Section - Platform capabilities */}
      <Features />
      
      {/* Industries Section - Vertical expertise */}
      <Industries />
      
      {/* Testimonials - Customer success stories */}
      <Testimonials />
      
      {/* CTA Section - Final conversion */}
      <CTA />
    </>
  );
}
