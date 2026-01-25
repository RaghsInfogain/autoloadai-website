'use client';

import { motion } from 'framer-motion';

/* ============================================
   Trust Logos Section
   Real Autoload.AI Customers
   ============================================ */

const customers = [
  { name: 'UTS Global', initial: 'UG' },
  { name: 'Successive', initial: 'S' },
  { name: 'Systems APAC', initial: 'SA' },
  { name: 'Viom Technologies', initial: 'VT' },
  { name: 'RTCTEK', initial: 'R' },
];

const domains = [
  { name: 'Finance', icon: '🏦' },
  { name: 'Insurance', icon: '🛡️' },
  { name: 'E-Commerce', icon: '🛒' },
];

function TrustLogos() {
  return (
    <section className="py-12 lg:py-16 bg-background-alt border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.p
          className="text-center text-sm font-medium text-foreground-muted mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Trusted by performance teams across industries
        </motion.p>

        {/* Customer Logos */}
        <motion.div
          className="flex flex-wrap justify-center items-center gap-6 mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {customers.map((customer, index) => (
            <motion.div
              key={customer.name}
              className="flex items-center gap-3 px-6 py-4 bg-white rounded-xl border border-border hover:border-primary/30 hover:shadow-md transition-all"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -2 }}
            >
              {/* Logo Placeholder */}
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                <span className="text-sm font-bold text-primary">
                  {customer.initial}
                </span>
              </div>
              <span className="font-semibold text-foreground whitespace-nowrap">
                {customer.name}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Domains */}
        <motion.div
          className="flex justify-center items-center gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <span className="text-sm text-foreground-muted">Domains we serve:</span>
          <div className="flex gap-4">
            {domains.map((domain) => (
              <div
                key={domain.name}
                className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg border border-border"
              >
                <span>{domain.icon}</span>
                <span className="text-sm font-medium text-foreground">
                  {domain.name}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {[
            { value: '5+', label: 'Happy Clients' },
            { value: '50+', label: 'Tests Executed' },
            { value: '99.9%', label: 'Uptime' },
            { value: '24/7', label: 'Support' },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl lg:text-4xl font-bold text-foreground mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-foreground-muted">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export { TrustLogos };
