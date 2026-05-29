'use client';

import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import { SupabaseClient } from '@supabase/supabase-js';

let browserClient: SupabaseClient | null = null;

function supabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const validUrl = url?.startsWith('http://') || url?.startsWith('https://');

  const finalUrl = validUrl && url ? url : 'http://localhost:54321';
  const finalKey = key && key !== 'your_supabase_anon_key' ? key : 'demo-anon-key';

  return {
    url: finalUrl,
    key: finalKey,
  };
}

export function isSupabaseConfigured() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const validUrl = url?.startsWith('http://') || url?.startsWith('https://');
  return Boolean(validUrl && key && key !== 'your_supabase_anon_key');
}

export function createBrowserClient() {
  if (!browserClient) {
    const config = supabaseConfig();
    browserClient = createClientComponentClient({
      supabaseUrl: config.url,
      supabaseKey: config.key,
    });
  }
  return browserClient;
}
