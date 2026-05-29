'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';
import { Chrome, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { FieldLabel, Input } from '@/components/ui/Input';
import { Spinner } from '@/components/ui/Spinner';
import { createBrowserClient, isSupabaseConfigured } from '@/lib/supabase/client';

export default function LoginPage() {
  const router = useRouter();
  const supabase = createBrowserClient();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!isSupabaseConfigured()) {
      setError('Supabase is not configured yet. Add your project URL and anon key to .env.local, then restart the dev server.');
      return;
    }
    setLoading(true);
    setError('');
    const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (authError) {
      setError('Sign in failed. Check your email and password.');
      return;
    }
    router.push('/dashboard');
    router.refresh();
  }

  async function google() {
    if (!isSupabaseConfigured()) {
      setError('Google login needs a real Supabase project. Add Supabase credentials to .env.local, then enable Google in Supabase Auth.');
      return;
    }
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/auth/callback?next=/dashboard` },
    });
  }

  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <section className="hidden bg-[linear-gradient(135deg,#111118_0%,#18181f_55%,#0a0a0f_100%)] p-10 lg:flex lg:flex-col lg:justify-between">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-[linear-gradient(135deg,#4f8ef7_0%,#7c5ef4_100%)]"><Sparkles className="h-5 w-5" /></span>
          StartupLens AI
        </Link>
        <div>
          <h1 className="max-w-lg text-4xl font-semibold tracking-tight">Validate with more evidence and less founder fog.</h1>
          <p className="mt-4 max-w-md text-[var(--text-secondary)]">Return to your reports, compare signals, and keep your next build decision grounded.</p>
        </div>
      </section>
      <section className="grid place-items-center px-4 py-12">
        <Card className="w-full max-w-md p-6">
          <h2 className="text-2xl font-semibold">Welcome back</h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">Sign in to continue validating startup ideas.</p>
          {error ? <p className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-200">{error}</p> : null}
          <form onSubmit={submit} className="mt-6 space-y-4">
            <div>
              <FieldLabel label="Email" />
              <Input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
            </div>
            <div>
              <div className="flex items-center justify-between">
                <FieldLabel label="Password" />
                <Link href="/forgot-password" className="mb-2 text-xs font-medium text-[var(--accent-blue)]">Forgot password?</Link>
              </div>
              <Input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
            </div>
            <Button className="w-full" disabled={loading}>{loading ? <Spinner /> : null} Sign in</Button>
          </form>
          <Button variant="secondary" className="mt-3 w-full" onClick={google}><Chrome className="h-4 w-4" /> Sign in with Google</Button>
          <p className="mt-5 text-center text-sm text-[var(--text-secondary)]">
            Don&apos;t have an account? <Link href="/signup" className="font-medium text-[var(--accent-blue)]">Sign up</Link>
          </p>
        </Card>
      </section>
    </main>
  );
}
