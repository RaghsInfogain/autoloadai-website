import { Metadata } from 'next';
import { ServicesHero, ServiceSection, getServicesWithIcons } from '@/components/services';

/* ============================================
   Services Page - QA & Testing Services
   Stacked service sections with hero
   ============================================ */

export const metadata: Metadata = {
  title: 'QA & Testing Services',
  description:
    'Performance testing, manual testing, automation testing, and QA resourcing. Scale with confidence and ship with clarity.',
  openGraph: {
    title: 'QA & Testing Services | AutoloadAI',
    description: 'Performance, manual, automation testing and flexible QA resourcing.',
  },
};

export default function ServicesPage() {
  const services = getServicesWithIcons();

  return (
    <>
      <ServicesHero
        title="QA & Testing Services"
        description="Performance testing, manual and automation testing, and flexible resourcing—so you can ship with confidence."
      />
      <main className="bg-white">
        {services.map((service, index) => (
          <ServiceSection
            key={service.id}
            service={service}
            showDivider={index > 0}
          />
        ))}
      </main>
    </>
  );
}
