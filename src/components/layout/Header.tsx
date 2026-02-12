'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui';
import {
  Menu,
  X,
  Layers,
  BarChart3,
  Building2,
  FileText,
  FolderOpen,
  Phone,
  CreditCard,
  Target,
} from 'lucide-react';

/* ============================================
   Header Component
   Autoload.AI Navigation with exact logo
   ============================================ */

interface NavItem {
  label: string;
  href: string;
  icon?: React.ReactNode;
}

const navigation: NavItem[] = [
  {
    label: 'Platform',
    href: '/platform',
    icon: <Layers className="w-4 h-4" />,
  },
  {
    label: 'Solutions',
    href: '/solutions',
    icon: <BarChart3 className="w-4 h-4" />,
  },
  {
    label: 'Capabilities',
    href: '/capabilities',
    icon: <Target className="w-4 h-4" />,
  },
  {
    label: 'Industries',
    href: '/industries',
    icon: <Building2 className="w-4 h-4" />,
  },
  {
    label: 'Case Studies',
    href: '/case-studies',
    icon: <FileText className="w-4 h-4" />,
  },
  {
    label: 'Resources',
    href: '/resources',
    icon: <FolderOpen className="w-4 h-4" />,
  },
  {
    label: 'Pricing',
    href: '/pricing',
    icon: <CreditCard className="w-4 h-4" />,
  },
  {
    label: 'Contact',
    href: '/contact',
    icon: <Phone className="w-4 h-4" />,
  },
];
function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-border'
          : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo - Using exact Autoload.AI logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <motion.div
              className="flex items-center"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Image
                src="/side-logo-small.svg"
                alt="Autoload.AI"
                width={180}
                height={40}
                className="h-10 w-auto"
                priority
              />
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navigation.map((item) => (
              <NavLink key={item.href} item={item} pathname={pathname} />
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
           <Link href="/login">
              <Button variant="ghost" size="sm">
                Log In
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="primary" size="sm">
                Get Started Free
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-background-alt transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-foreground" />
            ) : (
              <Menu className="w-6 h-6 text-foreground" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="lg:hidden fixed inset-0 top-16 bg-white z-40"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <nav className="flex flex-col p-4 h-full overflow-y-auto">
              {navigation.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      'flex items-center gap-3 px-4 py-3 rounded-lg text-lg font-medium transition-colors',
                      pathname === item.href
                        ? 'bg-primary/10 text-primary'
                        : 'text-foreground hover:bg-background-alt'
                    )}
                  >
                    {item.icon}
                    {item.label}
                  </Link>
                </motion.div>
              ))}

              <div className="mt-auto pt-6 space-y-3 border-t border-border">
                <Button variant="outline" fullWidth>
                  Log In
                </Button>
                <Link href="/contact" className="block">
                  <Button variant="primary" fullWidth>
                    Get Started Free
                  </Button>
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function NavLink({ item, pathname }: { item: NavItem; pathname: string }) {
  const isActive = pathname === item.href;

  return (
    <Link
      href={item.href}
      className={cn(
        'relative px-4 py-2 text-sm font-medium rounded-lg transition-colors',
        isActive
          ? 'text-primary'
          : 'text-foreground-muted hover:text-foreground hover:bg-background-alt'
      )}
    >
      {item.label}
      {isActive && (
        <motion.div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary"
          layoutId="nav-indicator"
        />
      )}
    </Link>
  );
}

export { Header };
