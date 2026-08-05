'use client';

import { motion } from 'framer-motion';
import { Badge } from '@/components/ui';
import { Building2, Radio, Zap, ShoppingCart, Smartphone } from 'lucide-react';

/* ============================================
   Industries Hero Section
   ============================================ */

const industries = [
  { icon: Building2, name: 'Banking' },
  { icon: Radio, name: 'Telecom' },
  { icon: Zap, name: 'Utilities' },
  { icon: ShoppingCart, name: 'Retail' },
  { icon: Smartphone, name: 'Mobile' },
];

export function IndustriesHero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-background-dark text-white">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Badge variant="primary" size="lg" className="mb-6">
              Industry Expertise
            </Badge>
          </motion.div>

          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Built for
            <br />
            <span className="text-gradient">Enterprise Scale</span>
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-gray-400 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Deep domain expertise across industries that demand uncompromising
            performance. We understand your specific challenges and compliance
            requirements.
          </motion.p>

          {/* Industry Icons */}
          <motion.div
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {industries.map((industry, index) => (
              <motion.a
                key={industry.name}
                href={`#${industry.name.toLowerCase()}`}
                className="flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur-sm rounded-xl border border-white/10 hover:border-primary/50 hover:bg-white/20 transition-all"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                whileHover={{ y: -2 }}
              >
                <industry.icon className="w-6 h-6 text-primary" />
                <span className="font-medium">{industry.name}</span>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
