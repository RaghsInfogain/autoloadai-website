import { Metadata } from 'next';
import { DashboardShell } from './components/DashboardShell';
import { DashboardContent } from './components/DashboardContent';

export const metadata: Metadata = {
  title: 'Performance Dashboard',
  description: 'Real-time overview of your performance testing activities on AutoloadAI.',
};

export default function PlatformDashboardPage() {
  return (
    <DashboardShell>
      <DashboardContent />
    </DashboardShell>
  );
}
