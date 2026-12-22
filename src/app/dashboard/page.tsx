import type { Metadata } from 'next';
import { DashboardPreviewClient } from '@/components/dashboard/DashboardPreviewClient';
import { PageHeader } from '@/components/ui/Primitives';

export const metadata: Metadata = {
  title: 'Developer Dashboard (Architecture Preview)',
  description:
    'Frontend structure preview for the future authenticated WDA AI Labs private developer dashboard.',
  robots: { index: false, follow: false },
};

export default function DashboardPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Private Workspace · Architecture Preview"
        title="Developer Dashboard"
        description="Blueprint for the authenticated research management console supporting experiments, chatbot configs, training runs, evaluation reports, datasets, and approval queues."
        accent="violet"
        badge="Auth Pending"
        breadcrumbs={[{ label: 'Developer Dashboard' }]}
      />
      <section className="wda-container py-10">
        <DashboardPreviewClient />
      </section>
    </div>
  );
}
