import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-800/90 bg-[#060913] print:hidden">
      <div className="mx-auto flex max-w-[1380px] flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <div className="font-display text-sm font-bold tracking-[0.14em] text-slate-100">
            INFINIRA
          </div>
          <p className="mt-1 text-xs text-slate-400">
            The Infinite Era — Digitalizing Systems. Innervating Worlds.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400">
          <a
            href="https://infinira.org/"
            className="transition-colors hover:text-slate-100 whitespace-nowrap"
          >
            infinira.org
          </a>
          <a
            href="https://infinira.org/services"
            className="transition-colors hover:text-slate-100 whitespace-nowrap"
          >
            Services
          </a>
          <a
            href="https://infinira.org/architecture-vault"
            className="transition-colors hover:text-slate-100 whitespace-nowrap"
          >
            Architecture Vault
          </a>
          <Link
            href="/build-vs-buy"
            className="text-cyan-400 transition-colors hover:text-cyan-300 whitespace-nowrap"
          >
            Build vs. Buy Modeler
          </Link>
          <a
            href="mailto:hello@infinira.org"
            className="font-mono text-slate-300 transition-colors hover:text-cyan-400 whitespace-nowrap"
          >
            hello@infinira.org
          </a>
        </div>
      </div>
    </footer>
  );
}
