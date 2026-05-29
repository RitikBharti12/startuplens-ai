'use client';

import { usePathname } from 'next/navigation';
import { Bell, Menu, Search } from 'lucide-react';
import { Tooltip } from '@/components/ui/Tooltip';
import { initials } from '@/lib/utils/formatters';
import { Profile } from '@/types';

function titleFromPath(pathname: string) {
  if (pathname.startsWith('/validate')) return 'New Validation';
  if (pathname.startsWith('/reports')) return 'My Reports';
  if (pathname.startsWith('/analysis')) return 'Analysis Report';
  return 'Dashboard';
}

export function TopBar({ profile }: { profile: Profile | null }) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-[var(--border-subtle)] bg-[var(--background)]/82 px-4 backdrop-blur lg:px-8">
      <button aria-label="Open navigation" className="rounded-lg border border-[var(--border)] p-2 text-[var(--text-secondary)] lg:hidden">
        <Menu className="h-4 w-4" />
      </button>
      <h1 className="mr-auto text-lg font-semibold">{titleFromPath(pathname)}</h1>
      <Tooltip label="Report search is queued for the next release.">
        <div className="hidden h-10 w-64 items-center gap-2 rounded-lg border border-[var(--border)] bg-white/[0.03] px-3 text-sm text-[var(--text-muted)] md:flex">
          <Search className="h-4 w-4" />
          Search reports
        </div>
      </Tooltip>
      <button aria-label="Notifications" className="relative rounded-lg border border-[var(--border)] p-2 text-[var(--text-secondary)]">
        <Bell className="h-4 w-4" />
        <span className="absolute -right-1 -top-1 grid h-4 w-4 place-items-center rounded-full bg-[var(--accent-blue)] text-[10px] text-white">
          0
        </span>
      </button>
      <div className="grid h-9 w-9 place-items-center rounded-full bg-white/[0.08] text-sm font-semibold">
        {initials(profile?.name ?? profile?.email)}
      </div>
    </header>
  );
}
