'use client';

import { motion } from 'framer-motion';
import { SectionHeading, Badge } from '@/components/ui';
import { Check, X } from 'lucide-react';

/* ============================================
   Technical Specifications Section
   ============================================ */

const specs = [
  {
    category: 'Protocol Support',
    items: [
      { name: 'HTTP/HTTPS', supported: true },
      { name: 'WebSocket', supported: true },
      { name: 'gRPC', supported: true },
      { name: 'GraphQL', supported: true },
      { name: 'SOAP/REST', supported: true },
      { name: 'JDBC', supported: true },
      { name: 'JMS', supported: true },
      { name: 'Custom Protocols', supported: true },
    ],
  },
  {
    category: 'Scripting & Automation',
    items: [
      { name: 'GenAI Script Generation', supported: true },
      { name: 'Auto-correlation', supported: true },
      { name: 'JMeter Compatible', supported: true },
      { name: 'Gatling Import', supported: true },
      { name: 'LoadRunner Migration', supported: true },
      { name: 'Selenium Integration', supported: true },
      { name: 'Playwright Support', supported: true },
      { name: 'Custom Extensions', supported: true },
    ],
  },
  {
    category: 'Infrastructure',
    items: [
      { name: 'Cloud-native Architecture', supported: true },
      { name: 'Global Load Generation', supported: true },
      { name: 'Auto-scaling', supported: true },
      { name: 'On-premise Deployment', supported: true },
      { name: 'Hybrid Cloud Support', supported: true },
      { name: 'Kubernetes Native', supported: true },
      { name: 'Docker Containers', supported: true },
      { name: 'Private Cloud', supported: true },
    ],
  },
  {
    category: 'Security & Compliance',
    items: [
      { name: 'SOC 2 Type II', supported: true },
      { name: 'GDPR Compliant', supported: true },
      { name: 'SSO/SAML', supported: true },
      { name: 'Role-based Access', supported: true },
      { name: 'Audit Logging', supported: true },
      { name: 'Data Encryption', supported: true },
      { name: 'VPN Support', supported: true },
      { name: 'IP Whitelisting', supported: true },
    ],
  },
];

const metrics = [
  { label: 'Max Virtual Users', value: 'Unlimited' },
  { label: 'Test Duration', value: 'Unlimited' },
  { label: 'Data Retention', value: '1 Year' },
  { label: 'API Rate Limit', value: '10K/min' },
  { label: 'Global Locations', value: '25+' },
  { label: 'Uptime SLA', value: '99.9%' },
];

export function TechSpecs() {
  return (
    <section className="py-20 lg:py-32 bg-background-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Technical Specifications"
          title="Built for Enterprise Requirements"
          description="Comprehensive protocol support, enterprise-grade security, and unlimited scalability."
        />

        {/* Metrics Bar */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="bg-white rounded-xl p-4 text-center border border-border"
            >
              <div className="text-2xl font-bold text-primary mb-1">
                {metric.value}
              </div>
              <div className="text-sm text-foreground-muted">{metric.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Specs Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {specs.map((spec, specIndex) => (
            <motion.div
              key={spec.category}
              className="bg-white rounded-xl p-6 border border-border"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: specIndex * 0.1 }}
            >
              <h3 className="font-bold text-foreground mb-4">{spec.category}</h3>
              <ul className="space-y-3">
                {spec.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center gap-2 text-sm"
                  >
                    {item.supported ? (
                      <Check className="w-4 h-4 text-accent-green" />
                    ) : (
                      <X className="w-4 h-4 text-foreground-muted" />
                    )}
                    <span
                      className={
                        item.supported
                          ? 'text-foreground'
                          : 'text-foreground-muted'
                      }
                    >
                      {item.name}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
