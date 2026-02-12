'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

/* ============================================
   ServiceCard - Clickable card that scrolls to section
   ============================================ */

export interface ServiceCardProps {
  title: string;
  href: string;
  description?: string;
  index?: number;
}

export function ServiceCard({ title, href, description, index = 0 }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
    >
      <Link
        href={href}
        className="group block h-full rounded-xl border border-slate-200 bg-white p-6 text-left shadow-sm transition-all duration-300 hover:border-primary/30 hover:shadow-md"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <h3 className="text-lg font-semibold text-slate-900 group-hover:text-primary transition-colors">
              {title}
            </h3>
            {description && (
              <p className="mt-1.5 text-sm text-slate-600 line-clamp-2">
                {description}
              </p>
            )}
          </div>
          <ChevronRight className="w-5 h-5 shrink-0 text-slate-400 group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
        </div>
      </Link>
    </motion.div>
  );
}
