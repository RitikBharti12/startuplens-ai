'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';
import { Chrome, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { FieldLabel, Input } from '@/components/ui/Input';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Spinner } from '@/components/ui/Spinner';
import { createBrowserClient, isSupabaseConfigured } from '@/lib/supabase/client';
import { passwordStrength } from '@/lib/utils/validators';

export default function SignupPage() {
  const router = useRouter();
  const supabase = createBrowserClient();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const strength = passwordStrength(password);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError('');
    if (!isSupabaseConfigured()) {
      setError('Supabase is not configured yet. Add your project URL and anon key to .env.local, then restart the dev server.');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }
    setLoading(true);
    const { error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { name }, emailRedirectTo: `${window.location.origin}/auth/callback?next=/dashboard` },
    });
    setLoading(false);
    if (authError) {
      setError('Signup failed. Try a different email or stronger password.');
      return;
    }
    router.push('/dashboard');
    router.refresh();
  }

  async function google() {
    if (!isSupabaseConfigured()) {
      setError('Google signup needs a real Supabase project. Add Supabase credentials to .env.local, then enable Google in Supabase Auth.');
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
          <h1 className="max-w-lg text-4xl font-semibold tracking-tight">Turn startup instincts into validation intelligence.</h1>
          <p className="mt-4 max-w-md text-[var(--text-secondary)]">Create your workspace and run three free startup validations.</p>
        </div>
      </section>
      <section className="grid place-items-center px-4 py-12">
        <Card className="w-full max-w-md p-6">
          <h2 className="text-2xl font-semibold">Create your account</h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">Start with three free validations. No card required.</p>
          {error ? <p className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-200">{error}</p> : null}
          <form onSubmit={submit} className="mt-6 space-y-4">
            <div><FieldLabel label="Name" /><Input value={name} onChange={(event) => setName(event.target.value)} required /></div>
            <div><FieldLabel label="Email" /><Input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></div>
            <div>
              <FieldLabel label="Password" />
              <Input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
              <ProgressBar value={strength} className="mt-2" />
            </div>
            <div><FieldLabel label="Confirm Password" /><Input type="password" value={confirm} onChange={(event) => setConfirm(event.target.value)} required /></div>
            <Button className="w-full" disabled={loading}>{loading ? <Spinner /> : null} Sign up</Button>
          </form>
          <Button variant="secondary" className="mt-3 w-full" onClick={google}><Chrome className="h-4 w-4" /> Sign up with Google</Button>
          <p className="mt-5 text-center text-sm text-[var(--text-secondary)]">
            Already have an account? <Link href="/login" className="font-medium text-[var(--accent-blue)]">Sign in</Link>
          </p>
        </Card>
      </section>
    </main>
  );
}
