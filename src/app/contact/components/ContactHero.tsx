'use client';

import { motion } from 'framer-motion';
import { Badge } from '@/components/ui';
import { MessageSquare, Calendar, Phone, Clock } from 'lucide-react';

/* ============================================
   Contact Hero Section
   ============================================ */

export function ContactHero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5" />
      <div className="absolute inset-0 bg-mesh opacity-50" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Badge variant="primary" size="lg" className="mb-6">
              Get in Touch
            </Badge>
          </motion.div>

          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Let&apos;s Optimize Your
            <br />
            <span className="text-gradient">Performance</span>
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-foreground-muted mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Whether you need a product demo, have questions about our platform,
            or want to discuss your specific requirements, our team is here to help.
          </motion.p>

          {/* Contact Options */}
          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {[
              {
                icon: MessageSquare,
                title: 'Send a Message',
                description: 'Fill out our contact form',
              },
              {
                icon: Calendar,
                title: 'Schedule a Demo',
                description: 'Book a personalized demo',
              },
              {
                icon: Phone,
                title: 'Talk to Sales',
                description: 'Discuss your requirements',
              },
              {
                icon: Clock,
                title: '24hr Response',
                description: 'We reply within a day',
              },
            ].map((option, index) => (
              <motion.div
                key={option.title}
                className="bg-white rounded-xl p-6 border border-border shadow-sm text-center"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + index * 0.1 }}
              >
                <option.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                <h3 className="font-semibold text-foreground mb-1">
                  {option.title}
                </h3>
                <p className="text-sm text-foreground-muted">
                  {option.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
