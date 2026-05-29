import { cookies } from 'next/headers';
import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs';

function supabaseServerConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const validUrl = url?.startsWith('http://') || url?.startsWith('https://');
  return {
    supabaseUrl: validUrl && url ? url : 'http://localhost:54321',
    supabaseKey: key && key !== 'your_supabase_anon_key' ? key : 'demo-anon-key',
  };
}

export function createServerClient() {
  return createRouteHandlerClient({ cookies }, supabaseServerConfig());
}
