'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Calculator, ArrowLeft, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui';

/* ============================================
   ROI Calculator - Performance Testing Investment
   ============================================ */

export default function ROICalculatorPage() {
  const [downtimeCostPerHour, setDowntimeCostPerHour] = useState(50000);
  const [incidentsPerYear, setIncidentsPerYear] = useState(4);
  const [avgDowntimeHours, setAvgDowntimeHours] = useState(2);
  const [testingInvestment, setTestingInvestment] = useState(100000);
  const [preventedPercent, setPreventedPercent] = useState(70);

  const costOfDowntime = downtimeCostPerHour * incidentsPerYear * avgDowntimeHours;
  const estimatedSavings = costOfDowntime * (preventedPercent / 100);
  const roi = testingInvestment > 0 ? ((estimatedSavings - testingInvestment) / testingInvestment) * 100 : 0;
  const paybackMonths = estimatedSavings > 0 ? (testingInvestment / estimatedSavings) * 12 : 0;

  return (
    <div className="min-h-screen bg-gradient-to-b from-background-alt to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <Link
          href="/resources"
          className="inline-flex items-center gap-2 text-foreground-muted hover:text-primary mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Resources
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
              <Calculator className="w-7 h-7 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold text-foreground">
                ROI Calculator: Performance Testing Investment
              </h1>
              <p className="text-foreground-muted mt-1">
                Estimate the return on investment for comprehensive performance testing.
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid lg:grid-cols-2 gap-8 lg:gap-12"
        >
          {/* Inputs */}
          <div className="bg-white rounded-2xl border border-border p-6 lg:p-8 shadow-sm">
            <h2 className="text-lg font-bold text-foreground mb-6">Your assumptions</h2>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Cost of downtime per hour ($)
                </label>
                <input
                  type="number"
                  value={downtimeCostPerHour}
                  onChange={(e) => setDowntimeCostPerHour(Number(e.target.value) || 0)}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  min={0}
                  step={1000}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Performance-related incidents per year
                </label>
                <input
                  type="number"
                  value={incidentsPerYear}
                  onChange={(e) => setIncidentsPerYear(Number(e.target.value) || 0)}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  min={0}
                  max={100}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Average downtime per incident (hours)
                </label>
                <input
                  type="number"
                  value={avgDowntimeHours}
                  onChange={(e) => setAvgDowntimeHours(Number(e.target.value) || 0)}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  min={0}
                  step={0.5}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Annual performance testing investment ($)
                </label>
                <input
                  type="number"
                  value={testingInvestment}
                  onChange={(e) => setTestingInvestment(Number(e.target.value) || 0)}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  min={0}
                  step={5000}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  % of incidents testing could prevent
                </label>
                <input
                  type="range"
                  value={preventedPercent}
                  onChange={(e) => setPreventedPercent(Number(e.target.value))}
                  min={10}
                  max={90}
                  step={5}
                  className="w-full accent-primary"
                />
                <span className="text-sm text-foreground-muted">{preventedPercent}%</span>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl border-2 border-primary/20 p-6 lg:p-8">
            <h2 className="text-lg font-bold text-foreground mb-6 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Estimated ROI
            </h2>
            <div className="space-y-6">
              <div>
                <p className="text-sm text-foreground-muted">Annual cost of downtime (current)</p>
                <p className="text-2xl font-bold text-foreground">
                  ${costOfDowntime.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-sm text-foreground-muted">Estimated savings with testing</p>
                <p className="text-2xl font-bold text-primary">
                  ${estimatedSavings.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-sm text-foreground-muted">Return on investment</p>
                <p className="text-3xl font-bold text-foreground">
                  {roi >= 0 ? '' : '-'}{Math.abs(roi).toFixed(0)}%
                </p>
              </div>
              <div>
                <p className="text-sm text-foreground-muted">Payback period</p>
                <p className="text-xl font-bold text-foreground">
                  {paybackMonths <= 12
                    ? `${paybackMonths.toFixed(1)} months`
                    : `${(paybackMonths / 12).toFixed(1)} years`}
                </p>
              </div>
            </div>
            <Link href="/contact" className="mt-8 block">
              <Button variant="primary" fullWidth>
                Get a detailed assessment
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}


