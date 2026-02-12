'use client';

import { useState } from 'react';
import Link from 'next/link';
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
  Eye,
} from 'lucide-react';

/* ============================================
   Resources List Section
   All resources have working download or action links.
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
    downloadUrl: '/whitepapers/state-of-performance-testing-2026.pdf',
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
    downloadUrl: '/whitepapers/genai-performance-testing-guide.pdf',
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
    downloadUrl: '/whitepapers/performance-testing-microservices.pdf',
    tags: ['Microservices', 'DevOps'],
  },
  {
    id: 4,
    type: 'tool' as const,
    title: 'ROI Calculator: Performance Testing Investment',
    description:
      'Calculate the return on investment for implementing comprehensive performance testing in your organization.',
    icon: Calculator,
    downloadUrl: '/resources/roi-calculator',
    tags: ['Business Case', 'ROI'],
  },
  {
    id: 5,
    type: 'webinar' as const,
    title: 'From 20s to <3s: A Performance Transformation Story',
    description:
      'Watch how a Fortune 500 retailer achieved 85% response time improvement using AutoloadAI.',
    icon: Video,
    downloadUrl: '/contact?subject=webinar',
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
    downloadUrl: '/whitepapers/performance-testing-cicd-pipelines.pdf',
    featured: true,
    tags: ['CI/CD', 'DevOps'],
  },
  {
    id: 7,
    type: 'guide' as const,
    title: 'API Performance Testing Handbook',
    description:
      'Complete guide to testing REST, GraphQL, and gRPC APIs for performance and reliability.',
    icon: BookOpen,
    downloadUrl: '/whitepapers/api-performance-testing-handbook.pdf',
    tags: ['API', 'Testing'],
  },
  {
    id: 8,
    type: 'webinar' as const,
    title: 'Black Friday Preparation: A Performance Checklist',
    description:
      'Learn how leading retailers prepare their systems for peak shopping events.',
    icon: Video,
    downloadUrl: '/contact?subject=webinar',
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
    downloadUrl: '/whitepapers/performance-audit-template.pdf',
    tags: ['Template', 'Audit'],
  },
  {
    id: 10,
    type: 'whitepaper' as const,
    title: 'Banking Performance Testing: Compliance & Best Practices',
    description:
      'Industry-specific guide to performance testing in regulated financial environments.',
    icon: FileText,
    downloadUrl: '/whitepapers/banking-performance-testing-compliance.pdf',
    featured: true,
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
  const showFeaturedBlock = activeFilter === 'all' && featured.length > 0;
  const gridResources = activeFilter === 'all' ? regular : filteredResources;

  return (
    <section className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Resource Center"
          title="Whitepapers, Guides & Tools"
          description="Download whitepapers, guides, and templates. Use our ROI calculator or request webinar access."
        />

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

        {/* Featured Resources - only when viewing All */}
        {showFeaturedBlock && (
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
                      {resource.downloadUrl && resource.downloadUrl.endsWith('.pdf') ? (
                        <div className="flex flex-wrap gap-3">
                          <a
                            href={resource.downloadUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block"
                            title="View in new tab"
                          >
                            <Button
                              variant="outline"
                              icon={<Eye className="w-4 h-4" />}
                            >
                              View
                            </Button>
                          </a>
                          <a
                            href={resource.downloadUrl}
                            download={resource.downloadUrl.split('/').pop() || 'whitepaper.pdf'}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block"
                            title="Download"
                          >
                            <Button
                              variant="primary"
                              icon={<Download className="w-4 h-4" />}
                            >
                              Download
                            </Button>
                          </a>
                        </div>
                      ) : resource.downloadUrl && resource.downloadUrl !== '#' ? (
                        <a
                          href={resource.downloadUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block"
                        >
                          <Button
                            variant="primary"
                            icon={<Download className="w-4 h-4" />}
                          >
                            Download Now
                          </Button>
                        </a>
                      ) : (
                        <Button
                          variant="primary"
                          icon={<Download className="w-4 h-4" />}
                        >
                          Download Now
                        </Button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Whitepapers tab: use Featured-style design (2x2 grid, large cards) */}
        {activeFilter === 'whitepaper' && gridResources.length > 0 && (
          <div className="grid md:grid-cols-2 gap-6">
            {gridResources.map((resource, index) => (
              <motion.div
                key={resource.id}
                className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-8 border-2 border-primary/20 hover:border-primary/40 transition-colors"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <resource.icon className="w-7 h-7 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap gap-2 mb-2">
                      {resource.featured && (
                        <Badge variant="primary" size="sm">
                          Featured
                        </Badge>
                      )}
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
                    {resource.downloadUrl && resource.downloadUrl.endsWith('.pdf') && (
                      <div className="flex flex-wrap gap-3">
                        <a
                          href={resource.downloadUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block"
                          title="View in new tab"
                        >
                          <Button
                            variant="outline"
                            icon={<Eye className="w-4 h-4" />}
                          >
                            View
                          </Button>
                        </a>
                        <a
                          href={resource.downloadUrl}
                          download={resource.downloadUrl.split('/').pop() || 'whitepaper.pdf'}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block"
                          title="Download"
                        >
                          <Button
                            variant="primary"
                            icon={<Download className="w-4 h-4" />}
                          >
                            Download
                          </Button>
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Resource Grid - for All, Guides, Webinars, Tools (or when Whitepapers has no results) */}
        {!(activeFilter === 'whitepaper' && gridResources.length > 0) && (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {gridResources.map((resource, index) => (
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

                  {resource.type === 'webinar' ? (
                    <Link href={resource.downloadUrl} className="block w-full">
                      <Button
                        variant="outline"
                        size="sm"
                        fullWidth
                        icon={<Play className="w-4 h-4" />}
                      >
                        Watch Now
                      </Button>
                    </Link>
                  ) : resource.downloadUrl && resource.downloadUrl.endsWith('.pdf') ? (
                    <div className="flex gap-2">
                      <a
                        href={resource.downloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 min-w-0"
                        title="View in new tab"
                      >
                        <Button
                          variant="outline"
                          size="sm"
                          fullWidth
                          icon={<Eye className="w-4 h-4" />}
                        >
                          View
                        </Button>
                      </a>
                      <a
                        href={resource.downloadUrl}
                        download={resource.downloadUrl.split('/').pop() || 'resource.pdf'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 min-w-0"
                        title="Download"
                      >
                        <Button
                          variant="outline"
                          size="sm"
                          fullWidth
                          icon={
                            resource.type === 'tool' ? (
                              <ExternalLink className="w-4 h-4" />
                            ) : (
                              <Download className="w-4 h-4" />
                            )
                          }
                        >
                          Download
                        </Button>
                      </a>
                    </div>
                  ) : resource.downloadUrl ? (
                    <Link href={resource.downloadUrl} className="block w-full">
                      <Button
                        variant="outline"
                        size="sm"
                        fullWidth
                        icon={<ExternalLink className="w-4 h-4" />}
                      >
                        Use Tool
                      </Button>
                    </Link>
                  ) : (
                    <Button variant="outline" size="sm" fullWidth icon={<Download className="w-4 h-4" />}>
                      Download
                    </Button>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        )}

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
