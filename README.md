# AutoloadAI Systems - Marketing Website

A modern, high-impact, production-ready marketing website for **AutoloadAI Systems** - a GenAI-powered performance testing platform.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

The site will be available at `http://localhost:3000`

## 📁 Project Structure

```
autoloadai-website/
├── src/
│   ├── app/                      # Next.js App Router pages
│   │   ├── page.tsx              # Home page
│   │   ├── layout.tsx            # Root layout with SEO
│   │   ├── platform/             # Platform page
│   │   ├── solutions/            # Solutions page
│   │   ├── industries/           # Industries page
│   │   ├── case-studies/         # Case Studies page
│   │   ├── resources/            # Resources page
│   │   └── contact/              # Contact page with forms
│   │
│   ├── components/
│   │   ├── ui/                   # Reusable UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── MetricCard.tsx
│   │   │   ├── SectionHeading.tsx
│   │   │   ├── TestimonialCard.tsx
│   │   │   └── Badge.tsx
│   │   │
│   │   ├── layout/               # Layout components
│   │   │   ├── Header.tsx
│   │   │   └── Footer.tsx
│   │   │
│   │   └── sections/             # Page sections
│   │       ├── Hero.tsx
│   │       ├── Metrics.tsx
│   │       ├── Features.tsx
│   │       ├── Industries.tsx
│   │       ├── Testimonials.tsx
│   │       ├── CTA.tsx
│   │       └── TrustLogos.tsx
│   │
│   └── lib/
│       └── utils.ts              # Utility functions
│
├── public/                       # Static assets
├── tailwind.config.ts            # Tailwind configuration
└── next.config.ts                # Next.js configuration
```

## 🎨 Design System

### Brand Colors
- **Primary (Orange):** `#F97316` - CTAs, highlights
- **Secondary (Teal):** `#14B8A6` - Secondary actions
- **Accent Green:** `#22C55E` - Success states
- **Dark:** `#0F172A` - Text, dark backgrounds

### Typography
- **Font:** Inter (Sans) + JetBrains Mono (Code)
- **Headings:** Bold, tight leading
- **Body:** Regular, relaxed leading

### Animations
- Powered by Framer Motion
- Subtle hover effects
- Scroll-triggered animations
- Animated metric counters

## 📄 Pages

### Home (/)
- Hero with value proposition
- Trust logos carousel
- Key metrics showcase
- Platform features
- Industry solutions
- Testimonials
- CTA section

### Platform (/platform)
- Platform overview
- Core capabilities
- Technical specifications
- Integrations

### Solutions (/solutions)
- Performance testing
- Load & stress testing
- API testing
- Regression testing
- Mobile testing
- Competitor comparison

### Industries (/industries)
- Banking & Finance
- Telecom
- Utilities
- Retail & eCommerce
- Mobile Applications

### Case Studies (/case-studies)
- Featured success story
- Multiple case studies with metrics
- Downloadable resources

### Resources (/resources)
- Whitepapers
- Guides
- Webinars
- Tools (ROI calculator, etc.)

### Contact (/contact)
- Contact form
- Demo request
- Calendly integration
- Office locations

## 🔧 Technical Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Utilities:** clsx

## 📊 Key Metrics Highlighted

| Metric | Before | After |
|--------|--------|-------|
| TPS | 3 | 90+ |
| Error Rate | 35% | 0.1% |
| Response Time | 20s | <3s |
| Regression Cycle | - | -70% |
| Cost Savings | - | 60% |
| Scripting Effort | - | -55% |

## 🔍 SEO Features

- ✅ Meta tags for all pages
- ✅ Open Graph tags
- ✅ Twitter Cards
- ✅ Structured data (JSON-LD)
- ✅ Semantic HTML
- ✅ Sitemap ready

## ⚡ Performance Optimization

- ✅ Static page generation
- ✅ Image optimization ready
- ✅ Font optimization
- ✅ Code splitting
- ✅ Tree shaking
- ✅ CSS purging

## 🚀 Deployment

### Local Deployment

```bash
npm run build
npm start
```

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Docker

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### AWS S3 + CloudFront

```bash
# Build static export
npm run build

# Sync to S3
aws s3 sync .next/static s3://your-bucket/_next/static
```

## 📝 Environment Variables

Create a `.env.local` file:

```env
# Analytics (optional)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Calendly (optional)
NEXT_PUBLIC_CALENDLY_URL=https://calendly.com/your-link

# Contact form API (optional)
CONTACT_FORM_API_URL=https://api.example.com/contact
```

## 🔄 Customization

### Updating Brand Colors

Edit `src/app/globals.css`:

```css
:root {
  --primary: #YOUR_COLOR;
  --secondary: #YOUR_COLOR;
  /* ... */
}
```

### Adding New Pages

1. Create folder in `src/app/`
2. Add `page.tsx` with metadata
3. Update navigation in `Header.tsx`

### Modifying Metrics

Edit the metrics data in:
- `src/components/sections/Metrics.tsx`
- `src/components/sections/Hero.tsx`

## 📧 Contact Form Integration

The contact form is ready for backend integration. Options:

1. **Formspree:** Add form action URL
2. **Netlify Forms:** Add `netlify` attribute
3. **Custom API:** Use the `handleSubmit` function

## 🎯 Calendly Integration

Replace the mock calendar in `CalendlySection.tsx` with:

```tsx
import { InlineWidget } from 'react-calendly';

<InlineWidget url="https://calendly.com/your-link" />
```

## 📄 License

Proprietary - AutoloadAI Systems

---

Built with ❤️ for enterprise performance excellence.
