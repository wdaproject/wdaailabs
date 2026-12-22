import Link from 'next/link';
import { BrandLogo } from '@/components/ui/Primitives';
import { BRAND, ECOSYSTEM_PLATFORMS } from '@/lib/constants/brand';

export function Footer() {
  return (
    <footer
      className="mt-16 border-t"
      style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border)' }}
    >
      <div className="wda-container py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <BrandLogo />
            <p className="mt-3 max-w-sm text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              Platform 04 of the <strong>{BRAND.parentName} ({BRAND.acronym})</strong> ecosystem —
              an independent artificial intelligence research, experimentation, and development laboratory.
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-medium">
              <span
                className="inline-flex items-center gap-1.5 rounded border px-2 py-0.5"
                style={{
                  borderColor: 'var(--border)',
                  color: 'var(--wda-green-text)',
                  backgroundColor: 'var(--wda-green-soft)',
                }}
              >
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: 'var(--wda-green)' }} />
                Green: Growth
              </span>
              <span
                className="inline-flex items-center gap-1.5 rounded border px-2 py-0.5"
                style={{
                  borderColor: 'var(--border)',
                  color: 'var(--wda-brown-text)',
                  backgroundColor: 'var(--wda-brown-soft)',
                }}
              >
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: 'var(--wda-brown)' }} />
                Brown: Land &amp; Rigor
              </span>
              <span
                className="inline-flex items-center gap-1.5 rounded border px-2 py-0.5"
                style={{
                  borderColor: 'var(--border)',
                  color: 'var(--wda-blue-text)',
                  backgroundColor: 'var(--wda-blue-soft)',
                }}
              >
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: 'var(--wda-blue)' }} />
                Blue: Computation
              </span>
            </div>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--ink)' }}>
              Laboratories
            </h4>
            <ul className="space-y-2 text-sm" style={{ color: 'var(--ink-secondary)' }}>
              <li><Link href="/llm-studio" className="hover:underline">LLM Studio</Link></li>
              <li><Link href="/generative-ai" className="hover:underline">Generative AI</Link></li>
              <li><Link href="/machine-learning" className="hover:underline">Machine Learning</Link></li>
              <li><Link href="/ai-agents" className="hover:underline">AI Agents</Link></li>
              <li><Link href="/computer-vision" className="hover:underline">Computer Vision</Link></li>
              <li><Link href="/ai-finance" className="hover:underline">AI Finance</Link></li>
              <li><Link href="/ai-games" className="hover:underline">AI Games</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--ink)' }}>
              Platform
            </h4>
            <ul className="space-y-2 text-sm" style={{ color: 'var(--ink-secondary)' }}>
              <li><Link href="/ai-agents/data-analysis-agent" className="hover:underline">Data Analysis Agent</Link></li>
              <li><Link href="/research" className="hover:underline">Research &amp; Blog</Link></li>
              <li><Link href="/projects" className="hover:underline">Projects Catalogue</Link></li>
              <li><Link href="/models" className="hover:underline">Models Catalogue</Link></li>
              <li><Link href="/resources" className="hover:underline">Resources</Link></li>
              <li><Link href="/dashboard" className="hover:underline">Developer Dashboard</Link></li>
              <li><Link href="/search" className="hover:underline">Global Search</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--ink)' }}>
              WDA Ecosystem
            </h4>
            <ul className="space-y-2 text-sm" style={{ color: 'var(--ink-secondary)' }}>
              {ECOSYSTEM_PLATFORMS.map((p) => (
                <li key={p.name}>
                  {p.current ? (
                    <span className="font-semibold" style={{ color: 'var(--ink)' }}>
                      {p.name} (this site)
                    </span>
                  ) : (
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      {p.name} ↗
                    </a>
                  )}
                </li>
              ))}
              <li className="pt-2">
                <Link href="/about" className="hover:underline">About WDA AI Labs</Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:underline">Privacy &amp; Security</Link>
              </li>
              <li>
                <Link href="/terms" className="hover:underline">Terms of Use</Link>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="mt-10 flex flex-col gap-3 border-t pt-6 text-xs sm:flex-row sm:items-center sm:justify-between"
          style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}
        >
          <p>© 2026 WDA AI Labs — World Data Analysis Project (WDA).</p>
          <p className="max-w-xl sm:text-right">
            Initial website deployment. Model APIs, training workers, and authenticated backend
            services are clearly marked as planned or prototype UI until implemented.
          </p>
        </div>
      </div>
      <div className="wda-triad-rule" aria-hidden="true" />
    </footer>
  );
}
