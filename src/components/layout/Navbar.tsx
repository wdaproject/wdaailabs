'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, LayoutDashboard, Menu, Moon, Search, Sun, X } from 'lucide-react';
import {
  ACCENT_TOKENS,
  ALL_MOBILE_NAV,
  LAB_NAV_LINKS,
  PRIMARY_NAV,
} from '@/lib/constants/brand';
import { BrandLogo } from '@/components/ui/Primitives';
import { GlobalSearchModal } from './GlobalSearchModal';
import { useTheme } from './ThemeProvider';

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [labsOpen, setLabsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMobileOpen(false);
    setLabsOpen(false);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const isLabRoute = LAB_NAV_LINKS.some(
    (link) => pathname === link.href || pathname.startsWith(`${link.href}/`),
  );

  const isActive = (href: string, dropdown?: string) => {
    if (dropdown === 'labs') return isLabRoute;
    return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <div className="wda-triad-rule" aria-hidden="true" />
      <header
        className="sticky top-0 z-40 border-b"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
      >
        <div className="wda-container flex h-15 items-center justify-between gap-3">
          <Link href="/" className="shrink-0" aria-label="WDA AI Labs home">
            <BrandLogo />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden items-center gap-0.5 lg:flex">
            {PRIMARY_NAV.map((item) => {
              const dropdown = 'dropdown' in item ? item.dropdown : undefined;
              const active = isActive(item.href, dropdown);

              if (dropdown === 'labs') {
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => setLabsOpen(true)}
                    onMouseLeave={() => setLabsOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setLabsOpen((v) => !v)}
                      aria-expanded={labsOpen}
                      className="inline-flex cursor-pointer items-center gap-1 rounded px-2.5 py-1.5 text-[13px] font-medium"
                      style={{
                        color: active ? 'var(--wda-blue-text)' : 'var(--ink-secondary)',
                        backgroundColor: active ? 'var(--wda-blue-soft)' : 'transparent',
                      }}
                    >
                      {item.label}
                      <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    {labsOpen && (
                      <div className="absolute left-0 top-full z-50 w-[560px] pt-1.5">
                        <div
                          className="wda-card p-3 shadow-lg"
                          style={{ backgroundColor: 'var(--surface)' }}
                        >
                          <div className="mb-2 flex items-center justify-between px-2">
                            <span
                              className="font-mono text-[10.5px] font-semibold uppercase tracking-wider"
                              style={{ color: 'var(--ink-muted)' }}
                            >
                              WDA AI Research Laboratories
                            </span>
                            <Link
                              href="/ai-agents/data-analysis-agent"
                              className="text-xs font-medium hover:underline"
                              style={{ color: 'var(--ai-cyan-text)' }}
                            >
                              Flagship Agent Showcase →
                            </Link>
                          </div>
                          <div className="grid grid-cols-2 gap-1">
                            {LAB_NAV_LINKS.map((lab) => {
                              const token = ACCENT_TOKENS[lab.accent];
                              return (
                                <Link
                                  key={lab.href}
                                  href={lab.href}
                                  className="flex items-start gap-2.5 rounded px-2.5 py-2 text-xs hover:bg-[var(--bg-subtle)]"
                                >
                                  <span
                                    className="mt-1 h-2 w-2 shrink-0 rounded-full"
                                    style={{ backgroundColor: token.color }}
                                    aria-hidden="true"
                                  />
                                  <span>
                                    <span className="block font-semibold" style={{ color: 'var(--ink)' }}>
                                      {lab.label}
                                    </span>
                                    <span className="line-clamp-1" style={{ color: 'var(--ink-muted)' }}>
                                      {lab.desc}
                                    </span>
                                  </span>
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded px-2.5 py-1.5 text-[13px] font-medium"
                  style={{
                    color: active ? 'var(--wda-blue-text)' : 'var(--ink-secondary)',
                    backgroundColor: active ? 'var(--wda-blue-soft)' : 'transparent',
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Header Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md border px-2.5 py-1.5 text-xs font-medium"
              style={{
                borderColor: 'var(--border)',
                color: 'var(--ink-secondary)',
                backgroundColor: 'var(--bg-subtle)',
              }}
              aria-label="Open global search"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
              <kbd
                className="hidden rounded border px-1 font-mono text-[10px] md:inline"
                style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-subtle)' }}
              >
                ⌘K
              </kbd>
            </button>

            <Link
              href="/dashboard"
              className="hidden items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium sm:inline-flex"
              style={{
                borderColor: pathname === '/dashboard' ? 'var(--ai-violet)' : 'var(--border)',
                color: pathname === '/dashboard' ? 'var(--ai-violet-text)' : 'var(--ink-secondary)',
                backgroundColor: pathname === '/dashboard' ? 'var(--ai-violet-soft)' : 'var(--surface)',
              }}
              title="Developer Dashboard (architecture preview)"
            >
              <LayoutDashboard className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden xl:inline">Dashboard</span>
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border"
              style={{
                borderColor: 'var(--border)',
                color: 'var(--ink-secondary)',
                backgroundColor: 'var(--surface)',
              }}
            >
              {theme === 'light' ? (
                <Moon className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Sun className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border lg:hidden"
              style={{
                borderColor: 'var(--border)',
                color: 'var(--ink)',
                backgroundColor: 'var(--surface)',
              }}
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div
            className="border-t lg:hidden"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <nav aria-label="Mobile navigation" className="wda-container py-3">
              <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                {ALL_MOBILE_NAV.map((item) => {
                  const active =
                    item.href === '/'
                      ? pathname === '/'
                      : pathname === item.href || pathname.startsWith(`${item.href}/`);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block rounded px-3 py-2 text-sm font-medium"
                        style={{
                          backgroundColor: active ? 'var(--wda-blue-soft)' : 'transparent',
                          color: active ? 'var(--wda-blue-text)' : 'var(--ink)',
                        }}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        )}
      </header>

      <GlobalSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
