'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  LayoutDashboard,
  FolderOpen,
  FileCode,
  Zap,
  Target,
  Play,
  Activity,
  BarChart3,
  FileText,
  Sparkles,
  Settings,
  ClipboardList,
  Baseline,
  FileBarChart,
  Users,
  HelpCircle,
  Search,
  Plus,
  Sun,
  Bell,
  ChevronDown,
} from 'lucide-react';

/* ============================================
   Dashboard Shell - Sidebar + Header
   Matches AutoloadAI Performance Platform UI
   ============================================ */

const mainNav = [
  { label: 'Dashboard', href: '/platform/dashboard', icon: LayoutDashboard, active: true },
  { label: 'Projects', href: '#', icon: FolderOpen },
  { label: 'Scripts', href: '#', icon: FileCode },
  { label: 'Script Studio', href: '#', icon: Zap },
  { label: 'Scenarios', href: '#', icon: Target },
  { label: 'Execution', href: '#', icon: Play, badge: 2 },
  { label: 'Monitoring', href: '#', icon: Activity },
  { label: 'Results', href: '#', icon: BarChart3 },
  { label: 'AI Reports', href: '#', icon: Sparkles },
];

const managementNav = [
  { label: 'NFR Management', href: '#', icon: ClipboardList },
  { label: 'Baselines', href: '#', icon: Baseline },
  { label: 'Reports', href: '#', icon: FileBarChart },
];

const adminNav = [
  { label: 'Admin', href: '#', icon: Settings },
  { label: 'Team', href: '#', icon: Users },
];

export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-slate-900 text-slate-100">
      {/* Sidebar */}
      <aside className="w-64 shrink-0 border-r border-slate-700/50 bg-slate-900/95 flex flex-col">
        <Link href="/platform" className="p-4 border-b border-slate-700/50 flex items-center gap-2">
          <div className="relative w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Activity className="w-4 h-4 text-white" />
          </div>
          <span className="font-semibold text-sm text-white">AutoloadAI</span>
          <span className="text-xs text-slate-400">Performance Platform</span>
        </Link>
        <nav className="flex-1 p-3 space-y-6 overflow-y-auto">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 px-3 mb-2">Main</p>
            <ul className="space-y-0.5">
              {mainNav.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                      item.active ? 'bg-teal-500/20 text-teal-400' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <item.icon className="w-5 h-5 shrink-0" />
                    <span className="flex-1">{item.label}</span>
                    {item.badge != null && (
                      <span className="bg-teal-500/30 text-teal-300 text-xs font-medium px-2 py-0.5 rounded">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 px-3 mb-2">Management</p>
            <ul className="space-y-0.5">
              {managementNav.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
                  >
                    <item.icon className="w-5 h-5 shrink-0" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 px-3 mb-2">Admin</p>
            <ul className="space-y-0.5">
              {adminNav.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
                  >
                    <item.icon className="w-5 h-5 shrink-0" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
        <div className="p-3 border-t border-slate-700/50">
          <Link
            href="#"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
          >
            <HelpCircle className="w-5 h-5 shrink-0" />
            Help & Support
          </Link>
        </div>
      </aside>

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-14 border-b border-slate-700/50 bg-slate-900/95 flex items-center justify-between px-4 gap-4 shrink-0">
          <div className="flex items-center gap-4 flex-1 max-w-xl">
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              <Search className="w-4 h-4" />
              <span>Search anything...</span>
              <kbd className="hidden sm:inline ml-2 px-1.5 py-0.5 rounded bg-slate-800 text-xs">⌘K</kbd>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-teal-500/20 text-teal-400 text-sm hover:bg-teal-500/30">
              <Plus className="w-4 h-4" />
              Quick Actions
            </button>
            <button type="button" className="p-2 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white" aria-label="Theme">
              <Sun className="w-5 h-5" />
            </button>
            <button type="button" className="p-2 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white relative" aria-label="Notifications">
              <Bell className="w-5 h-5" />
            </button>
            <div className="w-8 h-8 rounded-full bg-teal-500/30 flex items-center justify-center text-teal-300 text-sm font-medium">
              RK
            </div>
            <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-slate-700">
              <span className="flex items-center gap-1.5 text-sm text-slate-300">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                2 Tests Running
              </span>
              <button type="button" className="flex items-center gap-1 px-2 py-1 rounded bg-slate-800 text-slate-300 text-sm hover:bg-slate-700">
                Last 1 Hour
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>
        </header>

        {/* Page content */}
        <div className="flex-1 overflow-auto">
          {children}
        </div>
      </div>
    </div>
  );
}
