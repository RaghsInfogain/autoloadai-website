'use client';

import { ServiceSection } from '@/components/capabilities';
import { detailedSections } from '../detailedSectionsData';

/* ============================================
   Detailed Sections - All 5 capability sections
   ============================================ */

export function DetailedSections() {
  return (
    <section className="bg-white" aria-label="Detailed capabilities">
      {detailedSections.map((section, index) => (
        <ServiceSection
          key={section.id}
          {...section}
          index={index}
        />
      ))}
    </section>
  );
}
