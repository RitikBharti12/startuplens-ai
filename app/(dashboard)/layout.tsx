import { ReactNode } from 'react';
import { Sidebar } from '@/components/dashboard/Sidebar';
import { TopBar } from '@/components/dashboard/TopBar';
import { createServerClient } from '@/lib/supabase/server';
import { Profile } from '@/types';

export const dynamic = 'force-dynamic';

async function getProfile(): Promise<Profile | null> {
  try {
    const supabase = createServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return null;
    const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single();
    return data as Profile | null;
  } catch {
    return null;
  }
}

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const profile = await getProfile();
  return (
    <div className="min-h-screen lg:flex">
      <Sidebar profile={profile} />
      <div className="min-w-0 flex-1">
        <TopBar profile={profile} />
        <main className="mx-auto w-full max-w-7xl px-4 py-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
