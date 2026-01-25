'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

/* ============================================
   SectionHeading Component
   Consistent section titles across pages
   ============================================ */

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  description?: string;
  align?: 'left' | 'center' | 'right';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  descriptionClassName?: string;
  animate?: boolean;
  gradient?: boolean;
}

function SectionHeading({
  title,
  subtitle,
  description,
  align = 'center',
  size = 'md',
  className,
  titleClassName,
  subtitleClassName,
  descriptionClassName,
  animate = true,
  gradient = false,
}: SectionHeadingProps) {
  const alignClasses = {
    left: 'text-left',
    center: 'text-center mx-auto',
    right: 'text-right ml-auto',
  };

  const titleSizes = {
    sm: 'text-2xl lg:text-3xl',
    md: 'text-3xl lg:text-4xl',
    lg: 'text-4xl lg:text-5xl',
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut' as const,
      },
    },
  };

  const content = (
    <>
      {/* Subtitle / Label */}
      {subtitle && (
        <motion.span
          className={cn(
            'inline-block text-sm font-semibold tracking-wider uppercase mb-3',
            'text-primary',
            subtitleClassName
          )}
          variants={animate ? itemVariants : undefined}
        >
          {subtitle}
        </motion.span>
      )}

      {/* Main Title */}
      <motion.h2
        className={cn(
          'font-bold text-foreground leading-tight mb-4',
          titleSizes[size],
          gradient && 'text-gradient',
          titleClassName
        )}
        variants={animate ? itemVariants : undefined}
      >
        {title}
      </motion.h2>

      {/* Description */}
      {description && (
        <motion.p
          className={cn(
            'text-lg text-foreground-muted max-w-2xl',
            align === 'center' && 'mx-auto',
            align === 'right' && 'ml-auto',
            descriptionClassName
          )}
          variants={animate ? itemVariants : undefined}
        >
          {description}
        </motion.p>
      )}
    </>
  );

  if (animate) {
    return (
      <motion.div
        className={cn('mb-12', alignClasses[align], className)}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        {content}
      </motion.div>
    );
  }

  return (
    <div className={cn('mb-12', alignClasses[align], className)}>
      {content}
    </div>
  );
}

export { SectionHeading };
export type { SectionHeadingProps };
