// =============================================================================
// HEADER COMPONENT — Progressive Enhancement Navigation Bar
// =============================================================================
// ARCHITECTURE HIGHLIGHT:
// Mobile navigation uses native HTML5 <details> / <summary> with Tailwind styling.
//
// WHY THIS MATTERS (JAVA / ENTERPRISE PERSPECTIVE):
// 1. Zero-JS Native Resilience (Progressive Enhancement):
//    On mobile devices over tunnels or high-latency mobile networks, React
//    JavaScript bundles may take 1-3 seconds to download and hydrate.
//    By using native browser <details>, the hamburger menu is 100% interactive
//    on the FIRST MILLISECOND the HTML arrives — it NEVER freezes waiting for JS!
// 2. Full React Compatibility:
//    When React hydrates, Next.js <Link> components provide seamless, client-side
//    instant routing.
// =============================================================================

"use client";

import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/siteConfig";
import { getNavigation } from "@/lib/nav";
import type { NavItem, NavGroup } from "@/types/site";

function hasChildren(item: NavItem | NavGroup): item is NavGroup {
  return "children" in item && Array.isArray((item as NavGroup).children);
}

export function Header() {
  const navItems = getNavigation(siteConfig);

  // Helper to close mobile details drawer on link selection
  const closeMobileMenu = (e: React.MouseEvent) => {
    const details = (e.target as HTMLElement).closest("details");
    if (details) {
      details.removeAttribute("open");
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/75 backdrop-blur-md shadow-lg shadow-black/20 supports-[backdrop-filter]:bg-neutral-950/70 transition-colors">
      <Container>
        <div className="flex h-16 items-center justify-between lg:h-20">
          {/* ---- LOGO / COMPANY NAME ---- */}
          <Link href="/" className="flex items-center gap-2 py-1" aria-label={siteConfig.companyName}>
            {siteConfig.logoUrl ? (
              <Image
                src={siteConfig.logoUrl}
                alt={siteConfig.companyName}
                width={200}
                height={48}
                className="h-9 w-auto sm:h-11 object-contain"
                priority
              />
            ) : (
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary font-mono text-base font-black text-white shadow-md shadow-primary/30">
                  {siteConfig.companyShortName.charAt(0)}
                </span>
                <span className="text-xl font-bold tracking-tight text-white lg:text-2xl">
                  {siteConfig.companyShortName}
                </span>
              </div>
            )}
          </Link>

          {/* ---- DESKTOP NAVIGATION (hidden on mobile) ---- */}
          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) =>
              hasChildren(item) ? (
                <div key={item.label} className="group relative">
                  <button
                    type="button"
                    className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-primary group-hover:text-primary"
                  >
                    {item.label}
                    <svg className="h-4 w-4 transition-transform group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                    <div className="w-64 rounded-xl border border-white/15 bg-neutral-950/75 backdrop-blur-md p-2 shadow-2xl shadow-black/50 ring-1 ring-inset ring-white/5">
                      {item.children!.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block rounded-lg px-4 py-2.5 text-sm font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-primary"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href!}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-primary"
                >
                  {item.label}
                </Link>
              ),
            )}

            <Link
              href="/quote"
              className="ml-4 rounded-lg bg-gradient-to-b from-[#a12a00] via-[#851e00] to-[#611200] border border-white/20 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:from-[#b83300] hover:via-[#992500] hover:to-[#731700] hover:border-white/35 hover:shadow-lg active:scale-[0.98]"
            >
              Get a Quote
            </Link>
          </nav>

          {/* ---- MOBILE NAVIGATION: NATIVE HTML5 DETAILS TOGGLE (ZERO JS FREEZE) ---- */}
          <details className="group lg:hidden">
            <summary
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg text-white/90 hover:bg-white/10 active:scale-95 transition-all list-none [&::-webkit-details-marker]:hidden select-none touch-manipulation"
              aria-label="Toggle navigation menu"
            >
              {/* Hamburger Icon: visible by default, hidden when details is open */}
              <svg
                className="h-6 w-6 group-open:hidden pointer-events-none"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              {/* Close (X) Icon: hidden by default, visible when details is open */}
              <svg
                className="h-6 w-6 hidden group-open:block pointer-events-none"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </summary>

            {/* Mobile Menu Dropdown Drawer */}
            <div className="fixed inset-x-0 top-16 border-b border-white/15 bg-neutral-950/80 backdrop-blur-md px-4 py-4 shadow-2xl max-h-[calc(100vh-4rem)] overflow-y-auto z-50">
              <div className="mx-auto max-w-lg flex flex-col gap-1 pb-6">
                {navItems.map((item) =>
                  hasChildren(item) ? (
                    <div key={item.label} className="flex flex-col border-b border-white/5 py-2">
                      <div className="flex items-center justify-between px-3 py-1">
                        <span className="text-xs font-bold uppercase tracking-wider text-primary">
                          {item.label}
                        </span>
                        {item.href && (
                          <Link
                            href={item.href}
                            className="text-xs font-semibold text-secondary hover:underline"
                            onClick={closeMobileMenu}
                          >
                            View All &rarr;
                          </Link>
                        )}
                      </div>
                      <div className="mt-1 flex flex-col gap-0.5">
                        {item.children!.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="rounded-lg px-4 py-2.5 text-sm font-medium text-white/80 hover:bg-white/10 hover:text-primary active:bg-white/15 transition-colors"
                            onClick={closeMobileMenu}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link
                      key={item.href}
                      href={item.href!}
                      className="rounded-lg px-3 py-3 text-sm font-medium text-white/80 hover:bg-white/10 hover:text-primary active:bg-white/15 transition-colors"
                      onClick={closeMobileMenu}
                    >
                      {item.label}
                    </Link>
                  ),
                )}

                <div className="mt-3 pt-3 border-t border-white/10">
                  <Link
                    href="/quote"
                    className="flex w-full items-center justify-center rounded-lg bg-gradient-to-b from-[#a12a00] via-[#851e00] to-[#611200] border border-white/20 py-3 text-center text-sm font-semibold text-white shadow-sm hover:from-[#b83300] hover:via-[#992500] hover:to-[#731700] active:scale-[0.98] transition-all"
                    onClick={closeMobileMenu}
                  >
                    Get an Export Quote
                  </Link>
                </div>
              </div>
            </div>
          </details>
        </div>
      </Container>
    </header>
  );
}
