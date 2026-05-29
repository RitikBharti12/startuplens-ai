import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs';
import { NextRequest, NextResponse } from 'next/server';

const protectedRoutes = ['/dashboard', '/validate', '/analysis', '/reports'];
const authRoutes = ['/login', '/signup'];

function supabaseMiddlewareConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const validUrl = url?.startsWith('http://') || url?.startsWith('https://');
  return {
    supabaseUrl: validUrl && url ? url : 'http://localhost:54321',
    supabaseKey: key && key !== 'your_supabase_anon_key' ? key : 'demo-anon-key',
  };
}

export async function middleware(req: NextRequest) {
  const res = NextResponse.next();
  const supabase = createMiddlewareClient({ req, res }, supabaseMiddlewareConfig());
  const {
    data: { session },
  } = await supabase.auth.getSession();

  const isProtected = protectedRoutes.some((route) => req.nextUrl.pathname.startsWith(route));
  const isAuthRoute = authRoutes.some((route) => req.nextUrl.pathname.startsWith(route));

  if (isProtected && !session) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  if (isAuthRoute && session) {
    return NextResponse.redirect(new URL('/dashboard', req.url));
  }

  return res;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|api).*)'],
};
