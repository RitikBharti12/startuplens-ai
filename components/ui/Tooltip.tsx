import { ReactNode } from 'react';

export function Tooltip({ label, children }: { label: string; children: ReactNode }) {
  return (
    <span className="group relative inline-flex">
      {children}
      <span className="pointer-events-none absolute right-0 top-full z-20 mt-2 w-max max-w-56 rounded-md border border-[var(--border)] bg-[#0d0d13] px-2 py-1 text-xs text-[var(--text-secondary)] opacity-0 shadow-card transition group-hover:opacity-100">
        {label}
      </span>
    </span>
  );
}
