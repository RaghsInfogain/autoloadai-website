'use client';

import { motion } from 'framer-motion';

/* ============================================
   ProcessStep - Single step in horizontal process (Assess → Plan → Execute → Improve)
   ============================================ */

export interface ProcessStepProps {
  step: number;
  title: string;
  description: string;
  isLast?: boolean;
  index?: number;
}

export function ProcessStep({
  step,
  title,
  description,
  index = 0,
}: ProcessStepProps) {
  return (
    <motion.div
      className="flex flex-col items-center text-center"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <div className="w-14 h-14 rounded-xl bg-white border border-slate-200 shadow-sm flex items-center justify-center text-lg font-bold text-primary mb-4">
        {step}
      </div>
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm text-slate-600 max-w-[200px]">{description}</p>
    </motion.div>
  );
}
