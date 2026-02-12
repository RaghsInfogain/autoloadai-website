'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/ui';

/* ============================================
   Integrations Section
   ============================================ */

const integrations = [
  {
    category: 'CI/CD',
    tools: [
      { name: 'Jenkins', logo: '🔧' },
      { name: 'GitHub Actions', logo: '🐙' },
      { name: 'GitLab CI', logo: '🦊' },
      { name: 'Azure DevOps', logo: '☁️' },
      { name: 'CircleCI', logo: '⭕' },
      { name: 'Bamboo', logo: '🎋' },
    ],
  },
  {
    category: 'Monitoring & APM',
    tools: [
      { name: 'Datadog', logo: '🐕' },
      { name: 'Dynatrace', logo: '📊' },
      { name: 'New Relic', logo: '📈' },
      { name: 'Splunk', logo: '🔍' },
      { name: 'AppDynamics', logo: '📱' },
      { name: 'Prometheus', logo: '🔥' },
    ],
  },
  {
    category: 'Issue Tracking',
    tools: [
      { name: 'Jira', logo: '📋' },
      { name: 'ServiceNow', logo: '🎫' },
      { name: 'PagerDuty', logo: '📟' },
      { name: 'Slack', logo: '💬' },
      { name: 'Teams', logo: '👥' },
      { name: 'Opsgenie', logo: '🔔' },
    ],
  },
  {
    category: 'Cloud Platforms',
    tools: [
      { name: 'AWS', logo: '☁️' },
      { name: 'Azure', logo: '🔷' },
      { name: 'GCP', logo: '🌐' },
      { name: 'Kubernetes', logo: '⚓' },
      { name: 'Docker', logo: '🐳' },
      { name: 'Terraform', logo: '🏗️' },
    ],
  },
];

export function Integrations() {
  return (
    <section className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Integrations"
          title="Works With Your Existing Stack"
          description="Seamlessly connect AutoloadAI with your CI/CD pipelines, monitoring tools, and cloud infrastructure."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {integrations.map((category, catIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.1 }}
            >
              <h3 className="text-sm font-semibold text-foreground-muted uppercase tracking-wider mb-4">
                {category.category}
              </h3>
              <div className="space-y-3">
                {category.tools.map((tool, toolIndex) => (
                  <motion.div
                    key={tool.name}
                    className="flex items-center gap-3 p-3 bg-background-alt rounded-lg hover:bg-primary/5 transition-colors cursor-pointer group"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: catIndex * 0.1 + toolIndex * 0.05 }}
                  >
                    <span className="text-2xl">{tool.logo}</span>
                    <span className="font-medium text-foreground group-hover:text-primary transition-colors">
                      {tool.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* API Notice */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-foreground-muted">
            Don't see your tool? Our{' '}
            <a href="/docs/api" className="text-primary hover:underline">
              REST API
            </a>{' '}
            allows integration with any platform.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
