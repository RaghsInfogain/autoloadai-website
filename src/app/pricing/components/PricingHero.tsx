'use client';

/* ============================================
   Pricing Hero - Flexible Plans title and intro
   ============================================ */

interface PricingHeroProps {
  title?: string;
  description?: string[];
}

export function PricingHero({
  title = 'Flexible Plans',
  description = [
    'Choose the right plan for your performance testing needs.',
    'Scale from individual projects to enterprise-wide quality assurance.',
  ],
}: PricingHeroProps) {
  return (
    <header className="pt-24 pb-12 md:pt-28 md:pb-16">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
          {title}
        </h1>
        {description.map((line, i) => (
          <p key={i} className="text-lg text-slate-600 mb-1 last:mb-0">
            {line}
          </p>
        ))}
      </div>
    </header>
  );
}
