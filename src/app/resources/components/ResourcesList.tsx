'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeading, Button, Badge } from '@/components/ui';
import {
  FileText,
  Video,
  Calculator,
  BookOpen,
  Download,
  Play,
  ExternalLink,
  Search,
} from 'lucide-react';

/* ============================================
   Resources List Section
   ============================================ */

type ResourceType = 'all' | 'whitepaper' | 'guide' | 'webinar' | 'tool';

const resources = [
  {
    id: 1,
    type: 'whitepaper' as const,
    title: 'The State of Performance Testing 2026',
    description:
      'Comprehensive analysis of performance testing trends, challenges, and best practices from 500+ enterprise respondents.',
    icon: FileText,
    downloadUrl: '#',
    featured: true,
    tags: ['Industry Report', 'Trends'],
  },
  {
    id: 2,
    type: 'whitepaper' as const,
    title: 'GenAI in Performance Testing: A Practical Guide',
    description:
      'How artificial intelligence is transforming script generation, analysis, and optimization in performance testing.',
    icon: FileText,
    downloadUrl: '#',
    featured: true,
    tags: ['AI/ML', 'Automation'],
  },
  {
    id: 3,
    type: 'guide' as const,
    title: 'Performance Testing for Microservices',
    description:
      'Step-by-step guide to testing distributed systems, service meshes, and containerized applications.',
    icon: BookOpen,
    downloadUrl: '#',
    tags: ['Microservices', 'DevOps'],
  },
  {
    id: 4,
    type: 'tool' as const,
    title: 'ROI Calculator: Performance Testing Investment',
    description:
      'Calculate the return on investment for implementing comprehensive performance testing in your organization.',
    icon: Calculator,
    downloadUrl: '#',
    tags: ['Business Case', 'ROI'],
  },
  {
    id: 5,
    type: 'webinar' as const,
    title: 'From 20s to <3s: A Performance Transformation Story',
    description:
      'Watch how a Fortune 500 retailer achieved 85% response time improvement using AutoloadAI.',
    icon: Video,
    downloadUrl: '#',
    duration: '45 min',
    tags: ['Case Study', 'Retail'],
  },
  {
    id: 6,
    type: 'whitepaper' as const,
    title: 'Performance Testing in CI/CD Pipelines',
    description:
      'Best practices for integrating performance testing into continuous delivery workflows.',
    icon: FileText,
    downloadUrl: '#',
    tags: ['CI/CD', 'DevOps'],
  },
  {
    id: 7,
    type: 'guide' as const,
    title: 'API Performance Testing Handbook',
    description:
      'Complete guide to testing REST, GraphQL, and gRPC APIs for performance and reliability.',
    icon: BookOpen,
    downloadUrl: '#',
    tags: ['API', 'Testing'],
  },
  {
    id: 8,
    type: 'webinar' as const,
    title: 'Black Friday Preparation: A Performance Checklist',
    description:
      'Learn how leading retailers prepare their systems for peak shopping events.',
    icon: Video,
    downloadUrl: '#',
    duration: '60 min',
    tags: ['Retail', 'Peak Load'],
  },
  {
    id: 9,
    type: 'tool' as const,
    title: 'Performance Audit Template',
    description:
      'Downloadable template for conducting comprehensive performance audits of your applications.',
    icon: Calculator,
    downloadUrl: '#',
    tags: ['Template', 'Audit'],
  },
  {
    id: 10,
    type: 'whitepaper' as const,
    title: 'Banking Performance Testing: Compliance & Best Practices',
    description:
      'Industry-specific guide to performance testing in regulated financial environments.',
    icon: FileText,
    downloadUrl: '#',
    tags: ['Banking', 'Compliance'],
  },
];

const filters = [
  { label: 'All Resources', value: 'all' },
  { label: 'Whitepapers', value: 'whitepaper' },
  { label: 'Guides', value: 'guide' },
  { label: 'Webinars', value: 'webinar' },
  { label: 'Tools', value: 'tool' },
];

export function ResourcesList() {
  const [activeFilter, setActiveFilter] = useState<ResourceType>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredResources = resources.filter((resource) => {
    const matchesFilter =
      activeFilter === 'all' || resource.type === activeFilter;
    const matchesSearch =
      resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.tags.some((tag) =>
        tag.toLowerCase().includes(searchQuery.toLowerCase())
      );
    return matchesFilter && matchesSearch;
  });

  const featured = filteredResources.filter((r) => r.featured);
  const regular = filteredResources.filter((r) => !r.featured);

  return (
    <section className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Filters */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          {/* Type Filters */}
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value as ResourceType)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeFilter === filter.value
                    ? 'bg-primary text-white'
                    : 'bg-background-alt text-foreground-muted hover:text-foreground'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground-muted" />
            <input
              type="text"
              placeholder="Search resources..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-background-alt border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>

        {/* Featured Resources */}
        {featured.length > 0 && activeFilter === 'all' && (
          <div className="mb-12">
            <h2 className="text-xl font-bold text-foreground mb-6">
              Featured Resources
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {featured.map((resource) => (
                <motion.div
                  key={resource.id}
                  className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-8 border-2 border-primary/20 hover:border-primary/40 transition-colors"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                      <resource.icon className="w-7 h-7 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="primary" size="sm">
                          Featured
                        </Badge>
                        {resource.tags.map((tag) => (
                          <Badge key={tag} variant="outline" size="sm">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <h3 className="text-xl font-bold text-foreground mb-2">
                        {resource.title}
                      </h3>
                      <p className="text-foreground-muted mb-4">
                        {resource.description}
                      </p>
                      <Button
                        variant="primary"
                        icon={<Download className="w-4 h-4" />}
                      >
                        Download Now
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Regular Resources */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {regular.map((resource, index) => (
              <motion.div
                key={resource.id}
                className="bg-white rounded-xl border border-border p-6 hover:shadow-lg hover:border-primary/20 transition-all"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-background-alt flex items-center justify-center">
                    <resource.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap gap-1 mb-2">
                      {resource.tags.map((tag) => (
                        <Badge key={tag} variant="outline" size="sm">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <h3 className="font-bold text-foreground mb-2">
                  {resource.title}
                </h3>
                <p className="text-sm text-foreground-muted mb-4 line-clamp-2">
                  {resource.description}
                </p>

                {resource.type === 'webinar' && resource.duration && (
                  <p className="text-xs text-foreground-muted mb-4">
                    Duration: {resource.duration}
                  </p>
                )}

                <Button
                  variant="outline"
                  size="sm"
                  fullWidth
                  icon={
                    resource.type === 'webinar' ? (
                      <Play className="w-4 h-4" />
                    ) : resource.type === 'tool' ? (
                      <ExternalLink className="w-4 h-4" />
                    ) : (
                      <Download className="w-4 h-4" />
                    )
                  }
                >
                  {resource.type === 'webinar'
                    ? 'Watch Now'
                    : resource.type === 'tool'
                    ? 'Use Tool'
                    : 'Download'}
                </Button>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filteredResources.length === 0 && (
          <div className="text-center py-12">
            <p className="text-foreground-muted">
              No resources found matching your criteria.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
