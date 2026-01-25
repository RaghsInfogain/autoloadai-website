'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Linkedin, Twitter, Github } from 'lucide-react';

/* ============================================
   Contact Info Section
   Office locations and contact details
   ============================================ */

const offices = [
  {
    city: 'San Francisco',
    country: 'USA (HQ)',
    address: '100 California St, Suite 500',
    phone: '+1 (415) 555-0123',
    email: 'sf@autoloadai.com',
  },
  {
    city: 'London',
    country: 'UK',
    address: '30 St Mary Axe',
    phone: '+44 20 7123 4567',
    email: 'uk@autoloadai.com',
  },
  {
    city: 'Singapore',
    country: 'APAC',
    address: '1 Raffles Place, #30-01',
    phone: '+65 6123 4567',
    email: 'apac@autoloadai.com',
  },
];

export function ContactInfo() {
  return (
    <section className="py-20 lg:py-32 bg-background-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Column - Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Contact Information
            </h2>
            <p className="text-gray-400 mb-8">
              Reach out through any of the following channels. Our team operates
              globally and responds within 24 hours.
            </p>

            {/* Quick Contact */}
            <div className="space-y-6 mb-12">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <div className="text-sm text-gray-400">Email us at</div>
                  <a
                    href="mailto:hello@autoloadai.com"
                    className="text-lg font-semibold hover:text-primary transition-colors"
                  >
                    hello@autoloadai.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center">
                  <Phone className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <div className="text-sm text-gray-400">Call us at</div>
                  <a
                    href="tel:+14155550123"
                    className="text-lg font-semibold hover:text-secondary transition-colors"
                  >
                    +1 (415) 555-0123
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent-green/20 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-accent-green" />
                </div>
                <div>
                  <div className="text-sm text-gray-400">Business hours</div>
                  <div className="text-lg font-semibold">
                    24/7 Enterprise Support
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="font-semibold mb-4">Follow Us</h3>
              <div className="flex gap-4">
                {[
                  { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
                  { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
                  { icon: Github, href: 'https://github.com', label: 'GitHub' },
                ].map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-primary transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column - Office Locations */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold mb-6">Global Offices</h3>
            <div className="space-y-6">
              {offices.map((office, index) => (
                <motion.div
                  key={office.city}
                  className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">
                        {office.city}
                        <span className="text-gray-400 font-normal ml-2 text-sm">
                          {office.country}
                        </span>
                      </h4>
                      <p className="text-gray-400 text-sm mt-1">
                        {office.address}
                      </p>
                      <div className="flex flex-wrap gap-4 mt-3 text-sm">
                        <a
                          href={`tel:${office.phone.replace(/\s/g, '')}`}
                          className="text-gray-400 hover:text-white transition-colors"
                        >
                          {office.phone}
                        </a>
                        <a
                          href={`mailto:${office.email}`}
                          className="text-gray-400 hover:text-primary transition-colors"
                        >
                          {office.email}
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Map Placeholder */}
            <div className="mt-8 bg-white/5 rounded-xl overflow-hidden border border-white/10 h-48 flex items-center justify-center">
              <div className="text-center text-gray-400">
                <MapPin className="w-8 h-8 mx-auto mb-2" />
                <p className="text-sm">Interactive map integration</p>
                <p className="text-xs">(Google Maps / Mapbox)</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
