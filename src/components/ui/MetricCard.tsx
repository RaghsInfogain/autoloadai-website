'use client';

import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { ArrowUp, ArrowDown, TrendingUp } from 'lucide-react';

/* ============================================
   MetricCard Component
   Displays key performance metrics with animations
   ============================================ */

interface MetricCardProps {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  previousValue?: number;
  trend?: 'up' | 'down' | 'neutral';
  description?: string;
  variant?: 'default' | 'highlight' | 'comparison';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  animateOnView?: boolean;
  delay?: number;
}

function MetricCard({
  label,
  value,
  suffix = '',
  prefix = '',
  previousValue,
  trend,
  description,
  variant = 'default',
  size = 'md',
  className,
  animateOnView = true,
  delay = 0,
}: MetricCardProps) {
  const [isInView, setIsInView] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => {
    if (value < 1) return latest.toFixed(1);
    if (value < 100) return Math.round(latest).toString();
    return Math.round(latest).toLocaleString();
  });

  // Intersection Observer for triggering animation
  useEffect(() => {
    if (!animateOnView) {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [animateOnView]);

  // Animate count when in view
  useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, {
        duration: 2,
        delay: delay,
        ease: [0.25, 0.1, 0.25, 1],
      });
      return controls.stop;
    }
  }, [isInView, value, count, delay]);

  // Calculate percentage change
  const percentChange = previousValue
    ? ((value - previousValue) / previousValue) * 100
    : null;

  // Determine trend if not provided
  const displayTrend = trend || (percentChange !== null 
    ? percentChange > 0 ? 'up' : percentChange < 0 ? 'down' : 'neutral'
    : undefined);

  const sizeClasses = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  const valueSizeClasses = {
    sm: 'text-3xl',
    md: 'text-4xl lg:text-5xl',
    lg: 'text-5xl lg:text-6xl',
  };

  const variantClasses = {
    default: 'bg-white border border-border',
    highlight: 'bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20',
    comparison: 'bg-background-alt border border-border',
  };

  const trendColors = {
    up: 'text-accent-green',
    down: 'text-accent-red',
    neutral: 'text-foreground-muted',
  };

  const TrendIcon = displayTrend === 'up' ? ArrowUp : displayTrend === 'down' ? ArrowDown : TrendingUp;

  return (
    <motion.div
      ref={cardRef}
      className={cn(
        'rounded-xl transition-all duration-300 hover:shadow-lg metric-glow',
        sizeClasses[size],
        variantClasses[variant],
        className
      )}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: delay }}
    >
      {/* Label */}
      <p className="text-sm font-medium text-foreground-muted uppercase tracking-wider mb-2">
        {label}
      </p>

      {/* Value */}
      <div className="flex items-end gap-2 mb-2">
        <motion.span
          className={cn(
            'font-bold text-foreground leading-none',
            valueSizeClasses[size]
          )}
        >
          {prefix}
          <motion.span>{rounded}</motion.span>
          {suffix}
        </motion.span>

        {/* Trend indicator */}
        {displayTrend && (
          <motion.div
            className={cn(
              'flex items-center gap-1 text-sm font-semibold mb-1',
              trendColors[displayTrend]
            )}
            initial={{ opacity: 0, x: -10 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.3, delay: delay + 0.5 }}
          >
            <TrendIcon className="w-4 h-4" />
            {percentChange !== null && (
              <span>{Math.abs(percentChange).toFixed(0)}%</span>
            )}
          </motion.div>
        )}
      </div>

      {/* Description */}
      {description && (
        <p className="text-sm text-foreground-muted">
          {description}
        </p>
      )}

      {/* Comparison (for variant="comparison") */}
      {variant === 'comparison' && previousValue !== undefined && (
        <div className="mt-3 pt-3 border-t border-border">
          <div className="flex justify-between text-sm">
            <span className="text-foreground-muted">Before</span>
            <span className="font-semibold text-foreground-muted">
              {prefix}{previousValue.toLocaleString()}{suffix}
            </span>
          </div>
          <div className="flex justify-between text-sm mt-1">
            <span className="text-foreground-muted">After</span>
            <span className="font-semibold text-primary">
              {prefix}{value.toLocaleString()}{suffix}
            </span>
          </div>
        </div>
      )}
    </motion.div>
  );
}

export { MetricCard };
export type { MetricCardProps };
