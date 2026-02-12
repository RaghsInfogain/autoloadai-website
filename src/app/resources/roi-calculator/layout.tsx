import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ROI Calculator | Resources',
  description:
    'Calculate the return on investment for implementing comprehensive performance testing in your organization.',
};

export default function ROICalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}


