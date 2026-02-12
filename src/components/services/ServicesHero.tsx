'use client';

/* ============================================
   ServicesHero - Page hero for QA & Testing Services
   ============================================ */

interface ServicesHeroProps {
  title?: string;
  description?: string;
}

export function ServicesHero({
  title = 'QA & Testing Services',
  description = 'Performance testing, manual and automation testing, and flexible resourcing—so you can ship with confidence.',
}: ServicesHeroProps) {
  return (
    <header className="bg-white border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-4 py-14 md:py-16">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
          {title}
        </h1>
        <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
          {description}
        </p>
      </div>
    </header>
  );
}
