'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeading, TestimonialCard } from '@/components/ui';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/* ============================================
   Testimonials Section
   Client success stories and quotes
   ============================================ */

const testimonials = [
  {
    quote:
      "AutoloadAI transformed our performance testing approach. We reduced our regression cycle by 70% while catching issues we previously missed. The GenAI-powered scripting alone saved our team hundreds of hours.",
    author: 'Sarah Chen',
    role: 'VP of Engineering',
    company: 'Global Payments Corp',
    metric: {
      value: '70%',
      label: 'Faster regression cycles',
    },
    variant: 'featured' as const,
  },
  {
    quote:
      "The auto-correlation feature is a game-changer. What used to take days of manual scripting now happens automatically with 90% accuracy. Our performance engineers can focus on analysis instead of tedious setup work.",
    author: 'Michael Torres',
    role: 'Director of QA',
    company: 'TeleCom Solutions Inc',
    metric: {
      value: '90%',
      label: 'Script accuracy',
    },
  },
  {
    quote:
      "We stress-tested our Black Friday infrastructure with 5 million virtual users. Zero downtime, zero performance degradation. AutoloadAI gave us the confidence to handle our biggest sales event ever.",
    author: 'Jennifer Walsh',
    role: 'CTO',
    company: 'RetailMax',
    metric: {
      value: '5M',
      label: 'Virtual users tested',
    },
  },
  {
    quote:
      "The integration with our CI/CD pipeline was seamless. Now every PR gets automatic performance validation. We catch regressions before they reach staging, let alone production.",
    author: 'David Kim',
    role: 'Principal Architect',
    company: 'FinServ Technologies',
    metric: {
      value: '100%',
      label: 'PRs performance tested',
    },
  },
  {
    quote:
      "Moving from LoadRunner to AutoloadAI saved us 60% in licensing costs. The migration was smooth, and we gained capabilities we didn't have before—especially the AI-powered insights.",
    author: 'Amanda Foster',
    role: 'Head of Engineering',
    company: 'Utility Corp',
    metric: {
      value: '60%',
      label: 'Cost reduction',
    },
  },
];

function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % (testimonials.length - 2));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + (testimonials.length - 2)) % (testimonials.length - 2));
  };

  return (
    <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-mesh opacity-50" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Customer Success"
          title="Trusted by Performance-Critical Enterprises"
          description="See how leading organizations achieve measurable improvements with AutoloadAI."
        />

        {/* Featured Testimonial */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <TestimonialCard {...testimonials[0]} />
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="relative">
          {/* Navigation Buttons */}
          <div className="absolute -left-4 lg:-left-12 top-1/2 -translate-y-1/2 z-10">
            <motion.button
              onClick={prevSlide}
              className="w-12 h-12 rounded-full bg-white shadow-lg border border-border flex items-center justify-center text-foreground-muted hover:text-primary hover:border-primary transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <ChevronLeft className="w-6 h-6" />
            </motion.button>
          </div>

          <div className="absolute -right-4 lg:-right-12 top-1/2 -translate-y-1/2 z-10">
            <motion.button
              onClick={nextSlide}
              className="w-12 h-12 rounded-full bg-white shadow-lg border border-border flex items-center justify-center text-foreground-muted hover:text-primary hover:border-primary transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <ChevronRight className="w-6 h-6" />
            </motion.button>
          </div>

          {/* Cards Container */}
          <div className="overflow-hidden px-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
              >
                {testimonials.slice(1, 4).map((testimonial, index) => (
                  <motion.div
                    key={testimonial.author}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <TestimonialCard {...testimonial} />
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: testimonials.length - 2 }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex
                    ? 'w-8 bg-primary'
                    : 'bg-border hover:bg-foreground-muted'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Logo Cloud */}
        <motion.div
          className="mt-20 pt-12 border-t border-border"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-center text-sm text-foreground-muted mb-8">
            Trusted by industry leaders across banking, telecom, retail, and more
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-16 opacity-50 grayscale">
            {/* Placeholder logos - In production, replace with actual client logos */}
            {[
              'Fortune 500 Bank',
              'Global Telecom',
              'Enterprise Retail',
              'Tech Leader',
              'Financial Services',
              'Utility Provider',
            ].map((company) => (
              <div
                key={company}
                className="px-6 py-3 bg-background-alt rounded-lg text-foreground-muted font-semibold"
              >
                {company}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export { Testimonials };
