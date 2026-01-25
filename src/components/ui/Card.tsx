'use client';

import { forwardRef, HTMLAttributes } from 'react';
import { motion, Variants } from 'framer-motion';
import { cn } from '@/lib/utils';

/* ============================================
   Card Component
   Flexible card with hover effects
   ============================================ */

interface CardProps {
  variant?: 'default' | 'bordered' | 'elevated' | 'glass';
  hover?: boolean;
  animate?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  className?: string;
  children?: React.ReactNode;
}

const cardVariants: Record<string, string> = {
  default: 'bg-white border border-border',
  bordered: 'bg-white border-2 border-border',
  elevated: 'bg-white shadow-lg shadow-black/5',
  glass: 'bg-white/80 backdrop-blur-md border border-white/20',
};

const paddingSizes: Record<string, string> = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

const hoverAnimation: Variants = {
  initial: { y: 0 },
  hover: { 
    y: -4,
    transition: { duration: 0.3, ease: 'easeOut' as const }
  },
};

const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className,
      variant = 'default',
      hover = true,
      animate = true,
      padding = 'md',
      children,
    },
    ref
  ) => {
    const baseClasses = cn(
      'rounded-xl transition-all duration-300',
      cardVariants[variant],
      paddingSizes[padding],
      hover && 'hover:shadow-xl hover:shadow-black/10',
      className
    );

    if (animate) {
      return (
        <motion.div
          ref={ref}
          className={baseClasses}
          variants={hoverAnimation}
          initial="initial"
          whileHover={hover ? "hover" : undefined}
        >
          {children}
        </motion.div>
      );
    }

    return (
      <div ref={ref} className={baseClasses}>
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

/* Card Header */
interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {}

const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('flex flex-col space-y-1.5', className)}
      {...props}
    />
  )
);
CardHeader.displayName = 'CardHeader';

/* Card Title */
interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {}

const CardTitle = forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn('text-xl font-bold text-foreground', className)}
      {...props}
    />
  )
);
CardTitle.displayName = 'CardTitle';

/* Card Description */
interface CardDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {}

const CardDescription = forwardRef<HTMLParagraphElement, CardDescriptionProps>(
  ({ className, ...props }, ref) => (
    <p
      ref={ref}
      className={cn('text-sm text-foreground-muted', className)}
      {...props}
    />
  )
);
CardDescription.displayName = 'CardDescription';

/* Card Content */
interface CardContentProps extends HTMLAttributes<HTMLDivElement> {}

const CardContent = forwardRef<HTMLDivElement, CardContentProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('', className)} {...props} />
  )
);
CardContent.displayName = 'CardContent';

/* Card Footer */
interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {}

const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('flex items-center pt-4', className)}
      {...props}
    />
  )
);
CardFooter.displayName = 'CardFooter';

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter };
export type { CardProps };
