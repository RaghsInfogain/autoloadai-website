'use client';

import { motion } from 'framer-motion';
import { Badge } from '@/components/ui';
import { FileText, Video, Calculator, BookOpen } from 'lucide-react';

/* ============================================
   Resources Hero Section
   ============================================ */

export function ResourcesHero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background-alt to-white" />
      <div className="absolute inset-0 bg-dots opacity-30" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Badge variant="primary" size="lg" className="mb-6">
              Resource Center
            </Badge>
          </motion.div>

          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Insights That Drive
            <br />
            <span className="text-gradient">Performance</span>
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-foreground-muted mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Whitepapers, guides, tools, and best practices from our performance
            engineering experts. Everything you need to optimize your testing
            strategy.
          </motion.p>

          {/* Resource Types */}
          <motion.div
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {[
              { icon: FileText, label: 'Whitepapers', count: 12 },
              { icon: BookOpen, label: 'Guides', count: 8 },
              { icon: Video, label: 'Webinars', count: 15 },
              { icon: Calculator, label: 'Tools', count: 5 },
            ].map((type, index) => (
              <motion.div
                key={type.label}
                className="flex items-center gap-3 px-6 py-3 bg-white rounded-xl border border-border shadow-sm"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + index * 0.1 }}
              >
                <type.icon className="w-5 h-5 text-primary" />
                <span className="font-medium text-foreground">{type.label}</span>
                <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                  {type.count}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
