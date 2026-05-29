import Link from 'next/link';
import { Sparkles } from 'lucide-react';

const columns = [
  ['Product', ['Features', 'Pricing', 'Reports']],
  ['Company', ['About', 'Careers', 'Contact']],
  ['Legal', ['Privacy', 'Terms', 'Security']],
  ['Connect', ['X', 'LinkedIn', 'GitHub']],
];

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--surface)]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_2fr] lg:px-8">
        <div>
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-[linear-gradient(135deg,#4f8ef7_0%,#7c5ef4_100%)]">
              <Sparkles className="h-5 w-5" />
            </span>
            StartupLens AI
          </Link>
          <p className="mt-4 max-w-sm text-sm text-[var(--text-secondary)]">AI startup validation for founders who want sharper evidence before they build.</p>
        </div>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {columns.map(([title, links]) => (
            <div key={title as string}>
              <h3 className="text-sm font-semibold">{title as string}</h3>
              <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                {(links as string[]).map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-white">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-[var(--border-subtle)] py-5 text-center text-xs text-[var(--text-muted)]">
        Copyright 2026 StartupLens AI. All rights reserved.
      </div>
    </footer>
  );
}
