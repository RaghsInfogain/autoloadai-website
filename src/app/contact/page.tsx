import { Metadata } from 'next';
import { ContactHero } from './components/ContactHero';
import { ContactForm } from './components/ContactForm';
import { CalendlySection } from './components/CalendlySection';
import { ContactInfo } from './components/ContactInfo';

/* ============================================
   Contact Page
   Contact forms, demo requests, and Calendly
   ============================================ */

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with AutoloadAI. Request a demo, schedule a call, or contact our sales and support teams. We respond within 24 hours.',
  openGraph: {
    title: 'Contact Us | AutoloadAI Systems',
    description:
      'Request a demo or contact our team. We respond within 24 hours.',
  },
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactForm />
      <CalendlySection />
      <ContactInfo />
    </>
  );
}
