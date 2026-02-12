'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

/* ============================================
   ServiceSection - Left text, right image or illustration (light theme)
   Reusable detailed section for each capability
   ============================================ */

export interface ServiceSectionProps {
  id: string;
  title: string;
  subtitle?: string;
  body: string;
  bullets: string[];
  ctaText: string;
  ctaHref: string;
  imageSrc?: string;
  imageAlt?: string;
  illustration?: React.ReactNode;
  reverse?: boolean;
  index?: number;
}

export function ServiceSection({
  id,
  title,
  subtitle,
  body,
  bullets,
  ctaText,
  ctaHref,
  imageSrc,
  imageAlt,
  illustration,
  reverse = false,
  index = 0,
}: ServiceSectionProps) {
  const [imageError, setImageError] = useState(false);
  const showImage = imageSrc && !imageError;

  return (
    <section
      id={id}
      className="scroll-mt-24 py-16 md:py-24 border-t border-slate-200 first:border-t-0 bg-white"
      aria-labelledby={`section-${id}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
            reverse ? 'lg:grid-flow-dense' : ''
          }`}
        >
          <motion.div
            className={reverse ? 'lg:col-start-2' : ''}
            initial={{ opacity: 0, x: reverse ? 24 : -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <h2 id={`section-${id}`} className="text-2xl md:text-3xl font-bold text-slate-900">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-2 text-primary font-medium">{subtitle}</p>
            )}
            <p className="mt-4 text-slate-600 leading-relaxed">{body}</p>
            <ul className="mt-6 space-y-3" role="list">
              {bullets.map((item) => (
                <li key={item} className="flex items-start gap-3 text-slate-600">
                  <Check className="w-5 h-5 shrink-0 text-emerald-500 mt-0.5" strokeWidth={2.5} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link
                href={ctaHref}
                className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:bg-primary-hover hover:shadow-primary/30"
              >
                {ctaText}
              </Link>
            </div>
          </motion.div>
          <motion.div
            className={`min-h-[240px] rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center overflow-hidden ${
              reverse ? 'lg:col-start-1 lg:row-start-1' : ''
            }`}
            initial={{ opacity: 0, x: reverse ? -24 : 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: index * 0.1 + 0.1 }}
          >
            {showImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={imageSrc}
                alt={imageAlt ?? title}
                className="w-full h-full object-cover"
                onError={() => setImageError(true)}
              />
            ) : (
              illustration
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
