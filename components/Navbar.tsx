'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onBookDemo: () => void;
}

const NAV_ITEMS = [
  { label: 'Home', href: 'https://infinira.org/', external: true, active: false },
  { label: 'Services', href: 'https://infinira.org/services', external: true, active: false },
  { label: 'ROI Simulator', href: 'https://infinira.org/roi-simulator', external: true, active: false },
  { label: 'Live Sandbox', href: 'https://infinira.org/sandbox', external: true, active: false },
  { label: 'System Audit', href: 'https://infinira.org/system-audit', external: true, active: false },
  { label: 'Architecture Vault', href: 'https://infinira.org/architecture-vault', external: true, active: false },
  { label: 'Build vs. Buy', href: '/build-vs-buy', external: false, active: true },
];

export default function Navbar({ onBookDemo }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/90 bg-[#060913]/95 backdrop-blur-md print:hidden">
      <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="https://infinira.org/"
          className="font-display text-lg font-bold tracking-[0.14em] text-slate-50 whitespace-nowrap shrink-0 transition-colors hover:text-cyan-400"
        >
          INFINIRA
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-6 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) =>
            item.external ? (
              <a
                key={item.label}
                href={item.href}
                className="relative py-5 text-slate-400 transition-colors hover:text-slate-100 whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                aria-current="page"
                className="relative py-5 text-cyan-400 font-semibold whitespace-nowrap shrink-0"
              >
                {item.label}
                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-cyan-400" />
              </Link>
            )
          )}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookDemo}
            className="rounded-lg bg-cyan-500 px-4 py-2 text-xs sm:text-sm font-semibold text-[#060913] transition-colors hover:bg-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060913] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book Demo
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex xl:hidden items-center justify-center rounded-lg border border-slate-800 bg-[#0B1120] p-2 text-slate-300 transition-colors hover:border-slate-700 hover:text-white cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="xl:hidden border-t border-slate-800 bg-[#0B1120] px-4 py-4 sm:px-6">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) =>
              item.external ? (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800/60 hover:text-white"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg bg-cyan-500/10 px-3 py-2.5 text-sm font-semibold text-cyan-400"
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
