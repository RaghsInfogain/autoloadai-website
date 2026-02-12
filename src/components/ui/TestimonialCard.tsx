'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Quote } from 'lucide-react';

/* ============================================
   TestimonialCard Component
   Client testimonials with visual impact
   ============================================ */

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  company: string;
  companyLogo?: string;
  avatar?: string;
  metric?: {
    value: string;
    label: string;
  };
  className?: string;
  variant?: 'default' | 'featured';
}

function TestimonialCard({
  quote,
  author,
  role,
  company,
  companyLogo,
  avatar,
  metric,
  className,
  variant = 'default',
}: TestimonialCardProps) {
  const isFeatured = variant === 'featured';

  return (
    <motion.div
      className={cn(
        'relative rounded-2xl transition-all duration-300',
        isFeatured
          ? 'bg-gradient-to-br from-primary/5 via-white to-secondary/5 border-2 border-primary/20 p-8 lg:p-10'
          : 'bg-white border border-border p-6 lg:p-8',
        'hover:shadow-xl hover:shadow-black/5',
        className
      )}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -4 }}
    >
      {/* Quote icon */}
      <div
        className={cn(
          'absolute -top-4 -left-2',
          isFeatured ? 'text-primary' : 'text-border'
        )}
      >
        <Quote className="w-12 h-12 fill-current opacity-30" />
      </div>

      {/* Metric highlight (if provided) */}
      {metric && (
        <div className="mb-6 pb-6 border-b border-border">
          <div className="text-4xl lg:text-5xl font-bold text-primary mb-1">
            {metric.value}
          </div>
          <div className="text-sm text-foreground-muted">
            {metric.label}
          </div>
        </div>
      )}

      {/* Quote text */}
      <blockquote
        className={cn(
          'relative z-10 mb-6',
          isFeatured ? 'text-lg lg:text-xl' : 'text-base',
          'text-foreground leading-relaxed'
        )}
      >
        &ldquo;{quote}&rdquo;
      </blockquote>

      {/* Author info */}
      <div className="flex items-center gap-4">
        {/* Avatar */}
        {avatar ? (
          <img
            src={avatar}
            alt={author}
            className="w-12 h-12 rounded-full object-cover border-2 border-border"
          />
        ) : (
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-lg">
            {author.charAt(0)}
          </div>
        )}

        <div className="flex-1">
          <div className="font-semibold text-foreground">{author}</div>
          <div className="text-sm text-foreground-muted">
            {role}, {company}
          </div>
        </div>

        {/* Company logo */}
        {companyLogo && (
          <img
            src={companyLogo}
            alt={company}
            className="h-8 w-auto opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition-all"
          />
        )}
      </div>

      {/* Featured badge */}
      {isFeatured && (
        <div className="absolute -top-3 right-6">
          <span className="inline-block bg-primary text-white text-xs font-semibold px-3 py-1 rounded-full">
            Featured
          </span>
        </div>
      )}
    </motion.div>
  );
}

export { TestimonialCard };
export type { TestimonialCardProps };
