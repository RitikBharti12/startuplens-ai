'use client';

import Link from 'next/link';
import { FormEvent, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { FieldLabel, Input } from '@/components/ui/Input';
import { Spinner } from '@/components/ui/Spinner';
import { createBrowserClient, isSupabaseConfigured } from '@/lib/supabase/client';

export default function ForgotPasswordPage() {
  const supabase = createBrowserClient();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!isSupabaseConfigured()) {
      setError('Supabase is not configured yet. Add your project URL and anon key to .env.local, then restart the dev server.');
      return;
    }
    setLoading(true);
    await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/callback?next=/dashboard`,
    });
    setLoading(false);
    setSent(true);
  }

  return (
    <main className="grid min-h-screen place-items-center px-4 py-12">
      <Card className="w-full max-w-md p-6">
        <h1 className="text-2xl font-semibold">Reset your password</h1>
        {error ? <p className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-200">{error}</p> : null}
        {sent ? (
          <div className="mt-5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-200">
            If an account exists for {email}, a reset link has been sent.
          </div>
        ) : (
          <form onSubmit={submit} className="mt-6 space-y-4">
            <div>
              <FieldLabel label="Email" />
              <Input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
            </div>
            <Button className="w-full" disabled={loading}>{loading ? <Spinner /> : null} Send Reset Link</Button>
          </form>
        )}
        <Link href="/login" className="mt-5 block text-center text-sm font-medium text-[var(--accent-blue)]">Back to login</Link>
      </Card>
    </main>
  );
}
