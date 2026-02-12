'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui';
import {
  Mail,
  Phone,
  Linkedin,
  Twitter,
  Github,
  ArrowRight,
} from 'lucide-react';

/* ============================================
   Footer Component
   Autoload.AI Footer with exact logo
   ============================================ */

const footerLinks = {
  platform: {
    title: 'Platform',
    links: [
      { label: 'Overview', href: '/platform' },
      { label: 'Solve Performance Problem Holistically', href: '/platform#holistic' },
      { label: 'Intelligent Dashboarding', href: '/platform#dashboarding' },
      { label: 'Smart Scripting Engine', href: '/platform#scripting' },
      { label: 'Powerful Execution Engine', href: '/platform#execution' },
      { label: 'Advanced Reporting & AI Insights', href: '/platform#reporting' },
      { label: 'Client‑Side & User Experience Performance', href: '/platform#client-side' },
    ],
  },
  solutions: {
    title: 'Solutions',
    links: [
      { label: 'Server-Side Testing', href: '/solutions#server' },
      { label: 'Client-Side Testing', href: '/solutions#client' },
      { label: 'Load Testing', href: '/solutions#load' },
      { label: 'API Testing', href: '/solutions#api' },
      { label: 'Regression Testing', href: '/solutions#regression' },
    ],
  },
  industries: {
    title: 'Industries',
    links: [
      { label: 'Finance', href: '/industries#finance' },
      { label: 'Insurance', href: '/industries#insurance' },
      { label: 'E-Commerce', href: '/industries#ecommerce' },
    ],
  },
  company: {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Our Capabilities', href: '/capabilities' },
      { label: 'Case Studies', href: '/case-studies' },
      { label: 'Resources', href: '/resources' },
      { label: 'Contact', href: '/contact' },
    ],
  },
};

const socialLinks = [
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: Linkedin },
  { label: 'Twitter', href: 'https://twitter.com', icon: Twitter },
  { label: 'GitHub', href: 'https://github.com', icon: Github },
];

function Footer() {
  return (
    <footer className="bg-background-dark text-white">
      {/* Newsletter Section */}
      <div className="border-b border-border-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="text-center lg:text-left">
              <h3 className="text-xl font-bold mb-2">
                Performance testing without the headache
              </h3>
              <p className="text-gray-400">
                Get tips, updates, and insights delivered to your inbox.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary flex-1 lg:w-64"
              />
              <Button
                variant="primary"
                icon={<ArrowRight className="w-4 h-4" />}
                iconPosition="right"
              >
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <Link href="/" className="inline-block mb-6">
              {/* Exact Autoload.AI Logo */}
              <Image
                src="/images/autoload-logo-white.png"
                alt="Autoload.AI"
                width={160}
                height={36}
                className="h-9 w-auto brightness-0 invert"
              />
            </Link>
            <p className="text-gray-400 mb-6 max-w-sm">
              Performance Testing without Headache. Complete end-to-end performance 
              testing lifecycle from requirements to actionable recommendations.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <a
                href="mailto:contact@autoload.ai"
                className="flex items-center gap-3 text-gray-400 hover:text-primary transition-colors"
              >
                <Mail className="w-5 h-5" />
                contact@autoload.ai
              </a>
              <a
                href="tel:+1234567890"
                className="flex items-center gap-3 text-gray-400 hover:text-primary transition-colors"
              >
                <Phone className="w-5 h-5" />
                +1 (234) 567-890
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 mt-6">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-primary transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.values(footerLinks).map((section) => (
            <div key={section.title}>
              <h4 className="font-semibold text-white mb-4">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-primary transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} Autoload.AI. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm">
              <Link href="/privacy" className="text-gray-500 hover:text-gray-300 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-500 hover:text-gray-300 transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export { Footer };
