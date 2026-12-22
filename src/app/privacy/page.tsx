import type { Metadata } from 'next';
import { PageHeader } from '@/components/ui/Primitives';

export const metadata: Metadata = {
  title: 'Privacy & Security Policy',
  description: 'Data privacy, client-side storage boundaries, and API secret handling for WDA AI Labs.',
};

export default function PrivacyPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Trust & Security"
        title="Privacy & Security"
        description="How WDA AI Labs handles browser state, future model API credentials, and private research records."
        accent="blue"
        breadcrumbs={[{ label: 'Privacy & Security' }]}
      />
      <section className="wda-container py-10">
        <div className="wda-card max-w-3xl space-y-5 p-6 sm:p-8 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          <div>
            <h2 className="font-editorial text-xl font-bold" style={{ color: 'var(--ink)' }}>
              Initial Preview Deployment
            </h2>
            <p className="mt-1.5">
              This initial WDA AI Labs website runs purely as a static/server-rendered Next.js
              frontend. It does not collect user accounts, store submitted prompts on a remote
              database, or transmit emails from the newsletter preview form. Only your light/dark
              theme preference (<code>wda-theme</code>) is saved in browser local storage.
            </p>
          </div>
          <div>
            <h2 className="font-editorial text-xl font-bold" style={{ color: 'var(--ink)' }}>
              API Key &amp; Credential Hygiene
            </h2>
            <p className="mt-1.5">
              Secret API keys for OpenAI, Anthropic, Google Gemini, Hugging Face, Supabase service
              roles, or owner notification webhooks are strictly forbidden in browser code and
              <code> NEXT_PUBLIC_*</code> environment variables. All future integrations route
              through server-side backend endpoints with authentication, validation, and rate limiting.
            </p>
          </div>
          <div>
            <h2 className="font-editorial text-xl font-bold" style={{ color: 'var(--ink)' }}>
              Database Isolation
            </h2>
            <p className="mt-1.5">
              WDA AI Labs will maintain its own dedicated Supabase PostgreSQL database separate from
              DataStatViz, WDA Charts Database, WDA Finance, and WDA Web Programs.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
