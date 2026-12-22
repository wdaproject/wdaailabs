import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="wda-container py-24 text-center">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: 'var(--wda-blue-text)' }}>
        404 · Route Not Found
      </p>
      <h1 className="font-editorial mt-3 text-4xl font-bold" style={{ color: 'var(--ink)' }}>
        This laboratory route does not exist.
      </h1>
      <p className="mx-auto mt-3 max-w-md text-sm" style={{ color: 'var(--ink-secondary)' }}>
        The page may have moved or belongs to a planned future module. Use the links below to
        continue exploring WDA AI Labs.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link href="/" className="wda-btn-primary">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
        <Link href="/labs" className="wda-btn-secondary">
          Explore AI Labs
        </Link>
      </div>
    </div>
  );
}
