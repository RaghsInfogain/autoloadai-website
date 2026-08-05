'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button, Badge } from '@/components/ui';
import {
  ArrowRight,
  Sparkles,
  Layers,
  Gauge,
  Cloud,
  Activity,
  Users,
  Zap,
  PlayCircle,
  Clock,
  AlertTriangle,
  Radio,
  CheckCircle,
  XCircle,
  Target,
  BarChart3,
  Calendar,
} from 'lucide-react';

/* ============================================
   Platform Hero Section
   ============================================ */

const capabilities = [
  { icon: Sparkles, label: 'GenAI Automation' },
  { icon: Layers, label: 'End-to-End Testing' },
  { icon: Gauge, label: 'UI Performance' },
  { icon: Cloud, label: 'Cloud Scale' },
];

export function PlatformHero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background-alt to-white" />
      <div className="absolute inset-0 bg-grid opacity-30" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Badge variant="primary" size="lg" className="mb-6">
              Platform Overview
            </Badge>
          </motion.div>

          {/* Headline */}
          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            The Complete Performance
            <br />
            <span className="text-gradient">Testing Platform</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            className="text-lg md:text-xl text-foreground-muted mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            From intelligent script generation to unlimited cloud scaling,
            AutoloadAI provides everything you need to ensure your applications
            perform flawlessly under any conditions.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Link href="/contact">
              <Button
                variant="primary"
                size="lg"
                icon={<ArrowRight className="w-5 h-5" />}
                iconPosition="right"
              >
                Get Started
              </Button>
            </Link>
            <Link href="/platform/dashboard">
              <Button variant="outline" size="lg">
                View Performance Dashboard
              </Button>
            </Link>
            <Button variant="outline" size="lg">
              View Documentation
            </Button>
          </motion.div>

          {/* Capabilities */}
          <motion.div
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            {capabilities.map((item, index) => (
              <motion.div
                key={item.label}
                className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg border border-border shadow-sm"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                <item.icon className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium text-foreground">
                  {item.label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Dashboard Preview - Performance Dashboard (dark) */}
        <motion.div
          className="mt-16 relative"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="rounded-2xl shadow-2xl border border-slate-700/60 overflow-hidden bg-slate-900">
            {/* Browser Bar */}
            <div className="flex items-center gap-2 px-4 py-2.5 bg-slate-800/80 border-b border-slate-700/60">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
              </div>
              <div className="flex-1 mx-3">
                <div className="bg-slate-700/60 rounded px-2.5 py-1 text-[10px] text-slate-400">
                  app.autoloadai.com/dashboard
                </div>
              </div>
            </div>

            {/* Dashboard Content - Performance Dashboard layout */}
            <div className="flex min-h-[420px]">
              {/* Sidebar strip */}
              <div className="w-14 shrink-0 border-r border-slate-700/60 bg-slate-900/95 flex flex-col py-2">
                <div className="flex flex-col items-center gap-1">
                  <div className="w-8 h-8 rounded-lg bg-primary/80 flex items-center justify-center">
                    <Activity className="w-4 h-4 text-white" />
                  </div>
                  <div className="w-px h-4 bg-slate-700" />
                  {[Activity, Layers, Zap, PlayCircle].map((Icon, i) => (
                    <div
                      key={i}
                      className={`w-8 h-8 rounded-lg flex items-center justify-center ${i === 0 ? 'bg-teal-500/20 text-teal-400' : 'text-slate-500'}`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Main content */}
              <div className="flex-1 p-4 min-w-0">
                <div className="mb-3">
                  <h3 className="text-sm font-bold text-white">Performance Dashboard</h3>
                  <p className="text-[10px] text-slate-400">Real-time overview of your performance testing activities</p>
                  <div className="mt-2 h-px bg-slate-700/80 flex">
                    <div className="w-12 h-px bg-teal-500" />
                  </div>
                </div>

                {/* Metric cards */}
                <div className="grid grid-cols-4 gap-2 mb-4">
                  {[
                    { label: 'VIRTUAL USERS', value: '2.5K', sub: 'Active', icon: Users, vs: '↑ 12.5%' },
                    { label: 'THROUGHPUT', value: '3.8K TPS', sub: 'TPS', icon: Zap, vs: '↑ 8.3%' },
                    { label: 'AVG RESPONSE', value: '245 ms', sub: 'P50', icon: Clock, vs: '↓ 5.2%' },
                    { label: 'ERROR RATE', value: '0.12%', sub: 'Failure', icon: AlertTriangle, vs: '↑ 0.3%' },
                  ].map((m) => {
                    const Icon = m.icon;
                    return (
                      <div key={m.label} className="rounded-lg border border-slate-700/60 bg-slate-800/50 p-2.5">
                        <div className="flex items-start justify-between gap-1">
                          <div className="min-w-0">
                            <p className="text-[8px] font-semibold uppercase text-slate-500 truncate">{m.label}</p>
                            <p className="text-sm font-bold text-white truncate">{m.value}</p>
                            <p className="text-[9px] text-emerald-400">{m.vs}</p>
                          </div>
                          <Icon className="w-4 h-4 text-slate-400 shrink-0" />
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Two columns */}
                <div className="grid grid-cols-3 gap-3">
                  {/* Active & Recent Tests */}
                  <div className="col-span-2 rounded-lg border border-slate-700/60 bg-slate-800/50 overflow-hidden">
                    <div className="px-2.5 py-1.5 border-b border-slate-700/60 flex items-center justify-between">
                      <span className="text-[10px] font-semibold text-white">Active & Recent Tests</span>
                      <span className="text-[9px] text-teal-400">View All →</span>
                    </div>
                    <ul className="divide-y divide-slate-700/60">
                      {[
                        { name: 'Peak Load Test - Feb 4', users: '1200', pct: 67, status: 'running' },
                        { name: 'Soak Test - Backend API', users: '500', pct: 23, status: 'running' },
                        { name: 'Stress Test - Checkout', users: '2000', grade: 'B', status: 'completed' },
                        { name: 'Spike Test - Flash Sale', users: '5000', grade: 'D', status: 'failed' },
                      ].map((t) => (
                        <li key={t.name} className="px-2.5 py-1.5 flex items-center gap-2">
                          {t.status === 'running' && <Radio className="w-3.5 h-3.5 text-teal-400 shrink-0 animate-pulse" />}
                          {t.status === 'completed' && <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                          {t.status === 'failed' && <XCircle className="w-3.5 h-3.5 text-red-400 shrink-0" />}
                          <span className="text-[10px] text-white truncate flex-1">{t.name}</span>
                          {t.pct != null && (
                            <span className="text-[9px] text-slate-400">{t.pct}%</span>
                          )}
                          {t.grade != null && (
                            <span className={`text-[9px] font-bold px-1 rounded ${t.grade === 'B' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}`}>
                              {t.grade}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* SLA + Test Activity */}
                  <div className="space-y-2">
                    <div className="rounded-lg border border-slate-700/60 bg-slate-800/50 p-2.5 flex flex-col items-center">
                      <span className="text-[8px] font-semibold uppercase text-slate-500 mb-1.5">SLA Compliance</span>
                      <div className="relative w-16 h-16">
                        <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                          <path d="M18 2.5 a 15.5 15.5 0 0 1 0 31 a 15.5 15.5 0 0 1 0 -31" fill="none" stroke="rgb(51 65 85)" strokeWidth="2.5" />
                          <path d="M18 2.5 a 15.5 15.5 0 0 1 0 31 a 15.5 15.5 0 0 1 0 -31" fill="none" stroke="rgb(20 184 166)" strokeWidth="2.5" strokeDasharray="92 6" strokeLinecap="round" />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="text-sm font-bold text-white">B</span>
                          <span className="text-[8px] text-slate-400">94.5</span>
                        </div>
                      </div>
                      <div className="flex gap-1 mt-1.5">
                        <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-[8px] text-emerald-400">28</span>
                        <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-[8px] text-amber-400">4</span>
                        <span className="px-1.5 py-0.5 rounded bg-red-500/20 text-[8px] text-red-400">2</span>
                      </div>
                    </div>
                    <div className="rounded-lg border border-slate-700/60 bg-slate-800/50 p-2.5">
                      <span className="text-[8px] font-semibold uppercase text-slate-500 mb-1.5 block">Test Activity</span>
                      <ul className="space-y-1">
                        <li className="flex items-center justify-between text-[9px]">
                          <span className="flex items-center gap-1 text-slate-400"><Calendar className="w-3 h-3" /> Today</span>
                          <span className="text-white font-medium">8</span>
                        </li>
                        <li className="flex items-center justify-between text-[9px]">
                          <span className="flex items-center gap-1 text-slate-400"><BarChart3 className="w-3 h-3" /> Week</span>
                          <span className="text-white font-medium">34</span>
                        </li>
                        <li className="flex items-center justify-between text-[9px]">
                          <span className="flex items-center gap-1 text-slate-400"><Target className="w-3 h-3" /> Success</span>
                          <span className="text-emerald-400 font-medium">92%</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Glow Effect */}
          <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 via-teal-500/20 to-primary/20 rounded-3xl blur-3xl -z-10 opacity-50" />
        </motion.div>
      </div>
    </section>
  );
}
