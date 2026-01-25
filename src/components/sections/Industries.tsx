'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { SectionHeading, Button } from '@/components/ui';
import {
  Building2,
  ShieldCheck,
  ShoppingCart,
  ArrowRight,
  Check,
} from 'lucide-react';

/* ============================================
   Industries Section
   Autoload.AI Domain Expertise: Finance, Insurance, E-Commerce
   ============================================ */

const industries = [
  {
    id: 'finance',
    icon: Building2,
    name: 'Finance',
    description:
      'Ensure your banking and financial applications handle high transaction volumes with rock-solid reliability.',
    challenges: [
      'High transaction volumes',
      'Real-time processing',
      'Regulatory compliance',
      'Mobile banking performance',
    ],
    color: 'from-blue-500 to-blue-600',
  },
  {
    id: 'insurance',
    icon: ShieldCheck,
    name: 'Insurance',
    description:
      'Validate policy management systems, claims processing, and customer portals perform under load.',
    challenges: [
      'Claims processing speed',
      'Quote generation performance',
      'Portal scalability',
      'Document processing',
    ],
    color: 'from-green-500 to-green-600',
  },
  {
    id: 'ecommerce',
    icon: ShoppingCart,
    name: 'E-Commerce',
    description:
      'Prevent revenue loss during peak shopping periods with comprehensive performance testing.',
    challenges: [
      'Flash sale readiness',
      'Checkout optimization',
      'Cart performance',
      'Search responsiveness',
    ],
    color: 'from-orange-500 to-orange-600',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

function Industries() {
  return (
    <section className="py-20 lg:py-32 bg-background-dark text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Domain Expertise"
          title="Industries We Serve"
          description="Deep expertise across Finance, Insurance, and E-Commerce domains. We understand your specific performance challenges."
          titleClassName="text-white"
          descriptionClassName="text-gray-400"
        />

        {/* Industry Cards */}
        <motion.div
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {industries.map((industry) => (
            <motion.div
              key={industry.id}
              variants={cardVariants}
              className="group relative bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-primary/50 transition-all duration-300"
              whileHover={{ y: -4 }}
            >
              {/* Gradient Overlay on Hover */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${industry.color} opacity-0 group-hover:opacity-10 transition-opacity`} />

              {/* Icon */}
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${industry.color} flex items-center justify-center mb-6`}>
                <industry.icon className="w-8 h-8 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold text-white mb-3">
                {industry.name}
              </h3>
              <p className="text-gray-400 mb-6">
                {industry.description}
              </p>

              {/* Challenges */}
              <div className="space-y-3 mb-6">
                {industry.challenges.map((challenge) => (
                  <div
                    key={challenge}
                    className="flex items-center gap-2 text-sm text-gray-300"
                  >
                    <Check className="w-4 h-4 text-secondary" />
                    {challenge}
                  </div>
                ))}
              </div>

              {/* Link */}
              <Link
                href={`/industries#${industry.id}`}
                className="inline-flex items-center gap-2 text-primary text-sm font-semibold group-hover:gap-3 transition-all"
              >
                Learn more
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-400 mb-6">
            Working in a different industry? We can help you too.
          </p>
          <Link href="/contact">
            <Button
              variant="primary"
              size="lg"
              icon={<ArrowRight className="w-5 h-5" />}
              iconPosition="right"
            >
              Talk to Us
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export { Industries };
