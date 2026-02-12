import { Metadata } from 'next';
import Login from './components/login';
import { CTA } from '@/components/sections/CTA';

/* ============================================
   Case Studies Page
   Customer success stories
   ============================================ */

export const metadata: Metadata = {
  title: 'Login',
  description:
    'Read success stories from AutoloadAI customers. Real metrics, real results across Banking, Telecom, Retail, and more industries.',
  openGraph: {
    title: 'Login | AutoloadAI Systems',
    description:
      'Real customer success stories with measurable performance improvements.',
  },
};

export default function LoginPage() {
  return (
    <>
      <Login />
      <CTA />
    </>
  );
}
