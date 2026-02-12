'use client';

import Link from 'next/link';
import {
  Users,
  Zap,
  Clock,
  AlertTriangle,
  ChevronRight,
  Radio,
  CheckCircle,
  XCircle,
  Calendar,
  BarChart3,
  Target,
} from 'lucide-react';

/* ============================================
   Performance Dashboard - Main content
   Metrics, Active Tests, SLA, Test Activity
   ============================================ */

const metrics = [
  {
    label: 'VIRTUAL USERS',
    value: '2.5K',
    sub: 'Active across all tests',
    vs: '↑ 12.5% vs baseline',
    trend: 'up',
    icon: Users,
  },
  {
    label: 'THROUGHPUT',
    value: '3.8K TPS',
    sub: 'Transactions per second',
    vs: '↑ 8.3% vs baseline',
    trend: 'up',
    icon: Zap,
  },
  {
    label: 'AVG RESPONSE TIME',
    value: '245 ms',
    sub: 'P50 response time',
    vs: '↓ 5.2% vs baseline',
    trend: 'down',
    icon: Clock,
  },
  {
    label: 'ERROR RATE',
    value: '0.12%',
    sub: 'Request failure rate',
    vs: '↑ 0.3% vs baseline',
    trend: 'up',
    icon: AlertTriangle,
  },
];

const tests = [
  { name: 'Peak Load Test - Feb 4', users: '1200', duration: '40m 0s', progress: 67, status: 'running', grade: null },
  { name: 'Soak Test - Backend API', users: '500', duration: '4h 0m', progress: 23, status: 'running', grade: null },
  { name: 'Stress Test - Checkout Flow', users: '2000', duration: '1h 0m', progress: null, status: 'completed', grade: 'B' },
  { name: 'Baseline Test - v2.5.0', users: '1000', duration: '30m 0s', progress: null, status: 'completed', grade: 'A' },
  { name: 'Spike Test - Flash Sale', users: '5000', duration: '30m 0s', progress: null, status: 'failed', grade: 'D' },
];

export function DashboardContent() {
  return (
    <div className="p-6 lg:p-8 max-w-[1600px] mx-auto">
      {/* Title */}
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-white">Performance Dashboard</h1>
        <p className="text-slate-400 mt-1">Real-time overview of your performance testing activities</p>
        <div className="mt-4 h-px bg-slate-700/80 flex">
          <div className="w-24 h-px bg-teal-500" />
          <div className="flex-1 bg-gradient-to-r from-teal-500/50 to-transparent" />
        </div>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {metrics.map((m) => {
          const Icon = m.icon;
          return (
            <div
              key={m.label}
              className="rounded-xl border border-slate-700/60 bg-slate-800/50 p-5 hover:border-slate-600 transition-colors"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 mb-1">{m.label}</p>
                  <p className="text-xl font-bold text-white truncate">{m.value}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{m.sub}</p>
                  <p
                    className={`text-xs mt-2 font-medium ${
                      m.trend === 'up' && m.label === 'ERROR RATE' ? 'text-amber-400' : m.trend === 'up' ? 'text-emerald-400' : 'text-red-400'
                    }`}
                  >
                    {m.vs}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-slate-700/80 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-slate-300" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Two columns */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left: Active & Recent Tests */}
        <div className="lg:col-span-2 rounded-xl border border-slate-700/60 bg-slate-800/50 overflow-hidden">
          <div className="p-4 border-b border-slate-700/60 flex items-center justify-between">
            <h2 className="font-semibold text-white">Active & Recent Tests</h2>
            <Link href="#" className="text-sm text-teal-400 hover:text-teal-300 flex items-center gap-1">
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <ul className="divide-y divide-slate-700/60">
            {tests.map((t) => (
              <li key={t.name} className="p-4 flex items-center gap-4 hover:bg-slate-800/80 transition-colors">
                <div className="shrink-0">
                  {t.status === 'running' && (
                    <div className="w-10 h-10 rounded-lg bg-teal-500/20 flex items-center justify-center">
                      <Radio className="w-5 h-5 text-teal-400 animate-pulse" />
                    </div>
                  )}
                  {t.status === 'completed' && (
                    <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-emerald-400" />
                    </div>
                  )}
                  {t.status === 'failed' && (
                    <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center">
                      <XCircle className="w-5 h-5 text-red-400" />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-white truncate">{t.name}</p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {t.users} users · {t.duration}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  {t.progress != null && (
                    <>
                      <p className="text-sm font-medium text-white">{t.progress}%</p>
                      <div className="w-16 h-1.5 rounded-full bg-slate-700 mt-1 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-teal-500"
                          style={{ width: `${t.progress}%` }}
                        />
                      </div>
                    </>
                  )}
                  {t.grade != null && (
                    <span
                      className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold ${
                        t.grade === 'A' || t.grade === 'B'
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : t.grade === 'D'
                            ? 'bg-amber-500/20 text-amber-400'
                            : 'bg-slate-600 text-slate-300'
                      }`}
                    >
                      {t.grade}
                    </span>
                  )}
                  <p className="text-[10px] text-slate-500 mt-1 capitalize">{t.status}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: SLA + Test Activity */}
        <div className="space-y-6">
          {/* SLA Compliance */}
          <div className="rounded-xl border border-slate-700/60 bg-slate-800/50 p-6">
            <h2 className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 mb-4">SLA Compliance</h2>
            <div className="flex flex-col items-center">
              <div className="relative w-36 h-36">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                  <path
                    d="M18 2.5 a 15.5 15.5 0 0 1 0 31 a 15.5 15.5 0 0 1 0 -31"
                    fill="none"
                    stroke="rgb(51 65 85)"
                    strokeWidth="3"
                  />
                  <path
                    d="M18 2.5 a 15.5 15.5 0 0 1 0 31 a 15.5 15.5 0 0 1 0 -31"
                    fill="none"
                    stroke="rgb(20 184 166)"
                    strokeWidth="3"
                    strokeDasharray="92 6"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-bold text-white">B</span>
                  <span className="text-sm text-slate-400">94.5/100</span>
                </div>
              </div>
              <div className="flex gap-3 mt-4">
                <span className="px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 text-xs font-medium">28 Passed</span>
                <span className="px-3 py-1.5 rounded-lg bg-amber-500/20 text-amber-400 text-xs font-medium">4 Warning</span>
                <span className="px-3 py-1.5 rounded-lg bg-red-500/20 text-red-400 text-xs font-medium">2 Failed</span>
              </div>
            </div>
          </div>

          {/* Test Activity */}
          <div className="rounded-xl border border-slate-700/60 bg-slate-800/50 p-6">
            <h2 className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 mb-4">Test Activity</h2>
            <ul className="space-y-3">
              <li className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 text-slate-300 text-sm">
                  <Calendar className="w-4 h-4 text-slate-500" />
                  Today
                </span>
                <span className="font-semibold text-white">8</span>
              </li>
              <li className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 text-slate-300 text-sm">
                  <BarChart3 className="w-4 h-4 text-slate-500" />
                  This Week
                </span>
                <span className="font-semibold text-white">34</span>
              </li>
              <li className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 text-slate-300 text-sm">
                  <Target className="w-4 h-4 text-slate-500" />
                  Success Rate
                </span>
                <span className="font-semibold text-emerald-400">92%</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
