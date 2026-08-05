'use client';

import { motion } from 'framer-motion';
import { SectionHeading, Badge } from '@/components/ui';
import { Calendar, Clock, Video, Globe } from 'lucide-react';

/* ============================================
   Calendly Section
   Embedded scheduling widget
   ============================================ */

export function CalendlySection() {
  return (
    <section id="calendar" className="py-20 lg:py-32 bg-background-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column - Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Badge variant="secondary" className="mb-4">
              Schedule a Call
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
              Book a Personalized
              <br />
              <span className="text-gradient-secondary">Demo Session</span>
            </h2>
            <p className="text-lg text-foreground-muted mb-8">
              Choose a time that works for you. Our solutions engineers will walk
              you through AutoloadAI&apos;s capabilities and discuss how we can address
              your specific performance testing challenges.
            </p>

            {/* What to Expect */}
            <div className="space-y-4">
              {[
                {
                  icon: Video,
                  title: '30-minute video call',
                  description: 'Via Zoom or Google Meet',
                },
                {
                  icon: Calendar,
                  title: 'Live platform demo',
                  description: 'See AutoloadAI in action',
                },
                {
                  icon: Clock,
                  title: 'Q&A session',
                  description: 'Get all your questions answered',
                },
                {
                  icon: Globe,
                  title: 'Multiple time zones',
                  description: 'Available globally',
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-sm text-foreground-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Calendly Embed */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="bg-white rounded-2xl border border-border overflow-hidden shadow-lg">
              {/* Calendly Placeholder */}
              {/* In production, replace with actual Calendly embed */}
              <div className="p-8">
                <div className="text-center mb-6">
                  <Calendar className="w-16 h-16 text-secondary mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    Select a Time
                  </h3>
                  <p className="text-foreground-muted">
                    Choose your preferred time slot
                  </p>
                </div>

                {/* Mock Calendar UI */}
                <div className="border border-border rounded-lg p-4 mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <button className="p-1 hover:bg-background-alt rounded">
                      ←
                    </button>
                    <span className="font-semibold">January 2026</span>
                    <button className="p-1 hover:bg-background-alt rounded">
                      →
                    </button>
                  </div>
                  <div className="grid grid-cols-7 gap-1 text-center text-sm">
                    {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => (
                      <div
                        key={day}
                        className="p-2 text-foreground-muted font-medium"
                      >
                        {day}
                      </div>
                    ))}
                    {Array.from({ length: 31 }, (_, i) => (
                      <button
                        key={i}
                        className={`p-2 rounded-lg transition-colors ${
                          i + 1 === 25
                            ? 'bg-secondary text-white'
                            : 'hover:bg-background-alt'
                        }`}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time Slots */}
                <div className="space-y-2 mb-6">
                  <p className="text-sm font-medium text-foreground mb-2">
                    Available times for January 25
                  </p>
                  {['9:00 AM', '10:30 AM', '2:00 PM', '4:30 PM'].map((time) => (
                    <button
                      key={time}
                      className="w-full p-3 text-center border border-border rounded-lg hover:border-secondary hover:bg-secondary/5 transition-colors text-foreground font-medium"
                    >
                      {time}
                    </button>
                  ))}
                </div>

                <div className="text-center text-sm text-foreground-muted">
                  <p>Times shown in your local timezone</p>
                  <p className="mt-2">
                    Powered by{' '}
                    <a
                      href="https://calendly.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-secondary hover:underline"
                    >
                      Calendly
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* Integration Note */}
            <p className="text-sm text-foreground-muted text-center mt-4">
              💡 In production, this section embeds Calendly directly using their
              React component or iframe.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
