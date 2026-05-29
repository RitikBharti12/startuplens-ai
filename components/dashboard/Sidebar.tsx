'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { FileText, LayoutDashboard, LogOut, Plus, Sparkles } from 'lucide-react';
import { createBrowserClient } from '@/lib/supabase/client';
import { cn, initials } from '@/lib/utils/formatters';
import { Profile } from '@/types';
import { Badge } from '@/components/ui/Badge';

const nav = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/validate', label: 'New Validation', icon: Plus },
  { href: '/reports', label: 'My Reports', icon: FileText },
];

export function Sidebar({ profile }: { profile: Profile | null }) {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createBrowserClient();

  async function signOut() {
    await supabase.auth.signOut();
    router.push('/login');
    router.refresh();
  }

  return (
    <aside className="hidden h-screen w-60 shrink-0 border-r border-[var(--border-subtle)] bg-[var(--surface)] p-4 lg:sticky lg:top-0 lg:flex lg:flex-col">
      <Link href="/dashboard" className="mb-8 flex items-center gap-2 px-2">
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-[linear-gradient(135deg,#4f8ef7_0%,#7c5ef4_100%)]">
          <Sparkles className="h-5 w-5" />
        </span>
        <span className="font-semibold">StartupLens AI</span>
      </Link>
      <nav className="space-y-1">
        {nav.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[var(--text-secondary)] transition hover:bg-white/[0.05] hover:text-white',
                active && 'bg-white/[0.06] text-white',
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto rounded-xl border border-[var(--border-subtle)] bg-white/[0.03] p-3">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-full bg-white/[0.08] text-sm font-semibold">
            {initials(profile?.name ?? profile?.email)}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{profile?.name ?? 'Founder'}</p>
            <p className="truncate text-xs text-[var(--text-muted)]">{profile?.email ?? 'founder@startuplens.ai'}</p>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <Badge className="capitalize">{profile?.plan ?? 'free'}</Badge>
          <button aria-label="Sign out" onClick={signOut} className="rounded-md p-2 text-[var(--text-secondary)] hover:bg-white/[0.06] hover:text-white">
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
