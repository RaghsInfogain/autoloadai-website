'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui';
import { ArrowRight, Play, CheckCircle, GitBranch, Target, LayoutDashboard, Code, Zap, BarChart3, Monitor } from 'lucide-react';

/* ============================================
   Hero Section
   Tagline: Performance Testing without Headache
   Image: Sit back and Relax (actual image from user)
   ============================================ */

const highlights = [
  { icon: Target, text: 'Solve Performance Problem Holistically' },
  { icon: LayoutDashboard, text: 'Intelligent Dashboarding' },
  { icon: Code, text: 'Smart Scripting Engine' },
  { icon: Zap, text: 'Powerful Execution Engine' },
  { icon: BarChart3, text: 'Advanced Reporting & AI Insights' },
  { icon: Monitor, text: 'Client‑Side & User Experience Performance' },
];

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-mesh" />
      <div className="absolute inset-0 bg-grid opacity-50" />
      
      {/* Gradient Orbs - Blue theme */}
      <div className="absolute top-20 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Badge */}
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full mb-6"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              <span className="text-sm font-medium text-primary">
                AI-Powered Performance Testing
              </span>
            </motion.div>

            {/* Headline - Tagline */}
            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Performance Testing
              <br />
              <span className="text-gradient">without Headache</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              className="text-lg md:text-xl text-foreground-muted mb-8 max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              AutoloadAI is a next-generation performance engineering platform that removes manual effort and guesswork. It unifies intelligent scripting, realistic load testing, live monitoring, client-side insights, and AI-driven reports—delivering clear performance grades and actionable recommendations for confident release decisions.
            </motion.p>

            {/* Highlights */}
            <motion.div
              className="flex flex-wrap gap-4 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              {highlights.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-sm text-foreground-muted"
                >
                  <item.icon className="w-5 h-5 text-primary" />
                  <span>{item.text}</span>
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Link href="/contact">
                <Button
                  variant="primary"
                  size="lg"
                  icon={<ArrowRight className="w-5 h-5" />}
                  iconPosition="right"
                >
                  Start Free Trial
                </Button>
              </Link>
              <Button
                variant="outline"
                size="lg"
                icon={<Play className="w-5 h-5" />}
              >
                Watch Demo
              </Button>
            </motion.div>

            {/* Trust Signal - Real Customers */}
            <motion.div
              className="mt-10 pt-10 border-t border-border"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <p className="text-sm text-foreground-muted mb-4">
                Trusted by performance teams at
              </p>
              <div className="flex flex-wrap items-center gap-4">
                {['UTS Global', 'Successive', 'Systems APAC', 'Viom Technologies', 'RTCTEK'].map((name) => (
                  <div 
                    key={name} 
                    className="px-3 py-1.5 bg-background-alt rounded-lg border border-border text-sm font-medium text-foreground-muted hover:text-foreground hover:border-primary/30 transition-colors"
                  >
                    {name}
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Sit Back and Relax Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {/* Main Visual - Actual Sit Back and Relax Image */}
            <div className="relative">
              {/* Background Card with gradient */}
              <div className="bg-gradient-to-br from-[#F5EDE4] via-[#FDF6EC] to-[#F5EDE4] rounded-3xl p-4 border border-border shadow-2xl overflow-hidden">
                {/* Actual Image */}
                {/* <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                  <Image
                    src="/coming-soon.svg"
                    alt="Sit back and relax - Performance Testing without Headache"
                    fill
                    className="object-contain"
                    priority
                  />
                </div> */}
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
  <Image
    src="/images/coming-soon.svg"
    alt="Sit back and relax - Performance Testing without Headache"
    fill
    className="object-contain transition-all duration-300 dark:mix-blend-screen dark:brightness-110 dark:contrast-125 dark:opacity-90"
    priority
  />
</div>
                
                {/* Caption */}
                <div className="mt-4 text-center pb-2">
                  <p className="text-xl font-bold text-foreground">Sit Back & Relax</p>
                  <p className="text-sm text-foreground-muted">We handle your performance testing</p>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -z-10 top-8 -right-8 w-full h-full bg-primary/10 rounded-3xl" />
              <div className="absolute -z-20 top-16 -right-16 w-full h-full bg-secondary/5 rounded-3xl" />
            </div>

            {/* Floating Cards */}
            <motion.div
              className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg p-4 border border-border"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent-green/10 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-accent-green" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">
                    Auto Analysis
                  </div>
                  <div className="text-xs text-foreground-muted">
                    Actionable insights
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="absolute -top-4 -right-4 bg-white rounded-xl shadow-lg p-4 border border-border"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <GitBranch className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">
                    JMeter Ready
                  </div>
                  <div className="text-xs text-foreground-muted">
                    Migrate your scripts
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export { Hero };
