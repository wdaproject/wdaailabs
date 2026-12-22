'use client';

import { useState } from 'react';
import { CheckCircle2, Mail } from 'lucide-react';

export function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubmitted(true);
    setEmail('');
  };

  return (
    <div
      className="wda-card p-6 sm:p-8"
      style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border)' }}
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p
            className="font-mono text-[11px] font-semibold uppercase tracking-[0.09em]"
            style={{ color: 'var(--wda-green-text)' }}
          >
            Research Updates
          </p>
          <h2 className="font-editorial mt-1 text-2xl font-bold" style={{ color: 'var(--ink)' }}>
            Follow WDA AI Labs milestones
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            Receive periodic notes when new laboratory modules, verified experiments, or the WDA
            Data Analysis Agent architecture enter active development.
          </p>
        </div>

        <div className="lg:col-span-5">
          {submitted ? (
            <div
              className="flex items-start gap-2.5 rounded-md border p-3.5 text-xs"
              style={{
                backgroundColor: 'var(--wda-green-soft)',
                borderColor: 'var(--wda-green)',
                color: 'var(--wda-green-text)',
              }}
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                Preview form acknowledged. Email subscription storage is not connected yet — no
                personal address was saved or transmitted.
              </span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-2.5 sm:flex-row">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="researcher@example.com"
                className="wda-input flex-1"
              />
              <button type="submit" className="wda-btn-primary shrink-0">
                <Mail className="h-4 w-4" aria-hidden="true" />
                Notify Me
              </button>
            </form>
          )}
          <p className="mt-2 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
            Interface preview only — mailing list backend pending deployment.
          </p>
        </div>
      </div>
    </div>
  );
}
