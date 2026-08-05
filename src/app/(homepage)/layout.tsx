// import type { Metadata } from 'next';
// import { Inter, JetBrains_Mono } from 'next/font/google';
// import { Header, Footer } from '@/components/layout';
// import './globals.css';

// /* ============================================
//    Root Layout
//    Global layout with Header and Footer
//    ============================================ */

// const inter = Inter({
//   variable: '--font-geist-sans',
//   subsets: ['latin'],
//   display: 'swap',
// });

// const jetbrainsMono = JetBrains_Mono({
//   variable: '--font-geist-mono',
//   subsets: ['latin'],
//   display: 'swap',
// });

// export const metadata: Metadata = {
//   metadataBase: new URL('https://autoload.ai'),
//   title: {
//     default: 'Autoload.AI | Performance Testing without Headache',
//     template: '%s | Autoload.AI',
//   },
//   description:
//     'Performance Testing without Headache. End-to-end performance testing platform covering server-side and client-side testing. Migrate JMeter scripts, build Performance Bots, and get actionable recommendations.',
//   keywords: [
//     'performance testing',
//     'load testing',
//     'JMeter migration',
//     'performance bots',
//     'server side testing',
//     'client side testing',
//     'stress testing',
//     'API testing',
//     'performance analysis',
//     'test automation',
//   ],
//   authors: [{ name: 'Autoload.AI' }],
//   creator: 'Autoload.AI',
//   publisher: 'Autoload.AI',
//   robots: {
//     index: true,
//     follow: true,
//     googleBot: {
//       index: true,
//       follow: true,
//       'max-video-preview': -1,
//       'max-image-preview': 'large',
//       'max-snippet': -1,
//     },
//   },
//   openGraph: {
//     type: 'website',
//     locale: 'en_US',
//     url: 'https://autoload.ai',
//     siteName: 'Autoload.AI',
//     title: 'Autoload.AI | Performance Testing without Headache',
//     description:
//       'Performance Testing without Headache. End-to-end performance testing platform with JMeter migration, Performance Bots, and actionable recommendations.',
//     images: [
//       {
//         url: '/og-image.png',
//         width: 1200,
//         height: 630,
//         alt: 'Autoload.AI - Performance Testing without Headache',
//       },
//     ],
//   },
//   twitter: {
//     card: 'summary_large_image',
//     title: 'Autoload.AI | Performance Testing without Headache',
//     description:
//       'Performance Testing without Headache. End-to-end testing, JMeter migration, and actionable insights.',
//     images: ['/og-image.png'],
//     creator: '@autoloadai',
//   },
//   verification: {
//     google: 'your-google-verification-code',
//   },
//   alternates: {
//     canonical: 'https://autoload.ai',
//   },
// };

// // Structured Data for SEO
// const jsonLd = {
//   '@context': 'https://schema.org',
//   '@type': 'SoftwareApplication',
//   name: 'Autoload.AI',
//   applicationCategory: 'DeveloperApplication',
//   description:
//     'Performance Testing without Headache. End-to-end performance testing platform with server-side and client-side testing, JMeter migration, and actionable recommendations.',
//   operatingSystem: 'Web-based',
//   offers: {
//     '@type': 'Offer',
//     price: '0',
//     priceCurrency: 'USD',
//     description: 'Free trial available',
//   },
//   provider: {
//     '@type': 'Organization',
//     name: 'Autoload.AI',
//     url: 'https://autoload.ai',
//   },
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en" className="scroll-smooth">
//       <head>
//         <script
//           type="application/ld+json"
//           dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
//         />
//       </head>
//       <body
//         className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
//       >
//         <Header />
//         <main className="min-h-screen">{children}</main>
//         <Footer />
//       </body>
//     </html>
//   );
// }

import { Header, Footer } from '@/components/layout';
import './globals.css';

export default function HomepageLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="min-h-screen">{children}</main>
      <Footer />
    </>
  );
}