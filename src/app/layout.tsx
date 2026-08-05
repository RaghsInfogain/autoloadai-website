import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import Script from 'next/script'; // Next.js Script import karein
import './(homepage)/globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://autoload.ai'),
  title: {
    default: 'Autoload.AI | Performance Testing without Headache',
    template: '%s | Autoload.AI',
  },
  description: 'Performance Testing without Headache. End-to-end platform with JMeter migration.',
  // Baaki metadata properties aap yahan add kar sakte hain
  icons: {
    icon: '/logo-icon.svg', // Aapki file ka naam jo public folder mein hai (e.g., logo.png ya logo.svg)
    shortcut: '/logo-icon.svg',
    apple: '/logo-icon.svg',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Autoload.AI',
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Web-based',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        {/* Hydration safe JSON-LD */}
        <Script
          id="json-ld-main"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}