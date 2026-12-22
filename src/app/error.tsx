'use client';

import Link from 'next/link';
import { AlertTriangle, RotateCcw } from 'lucide-react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="wda-container py-20">
      <div className="wda-card mx-auto max-w-lg p-8 text-center">
        <div
          className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full"
          style={{ backgroundColor: 'var(--negative-soft)', color: 'var(--negative)' }}
        >
          <AlertTriangle className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1 className="font-editorial text-2xl font-bold" style={{ color: 'var(--ink)' }}>
          Something went wrong
        </h1>
        <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          An unexpected error occurred while rendering this view. No sensitive data was exposed.
        </p>
        {error.digest && (
          <p className="mt-2 font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
            Reference ID: {error.digest}
          </p>
        )}
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={reset} className="wda-btn-primary">
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Try Again
          </button>
          <Link href="/" className="wda-btn-secondary">
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
