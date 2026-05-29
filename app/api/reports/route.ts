import { NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

interface SupabaseLikeError {
  code?: string;
  details?: string | null;
  hint?: string | null;
  message?: string;
}

function isSupabaseLikeError(error: unknown): error is SupabaseLikeError {
  return Boolean(error && typeof error === 'object' && 'message' in error);
}

function logReportsError(stage: string, error: unknown, context?: Record<string, unknown>) {
  const details = isSupabaseLikeError(error)
    ? {
        code: error.code,
        message: error.message,
        details: error.details,
        hint: error.hint,
      }
    : error instanceof Error
      ? { name: error.name, message: error.message, stack: error.stack }
      : { error };

  console.error('[reports] Failure', {
    stage,
    ...details,
    ...context,
  });
}

function isMissingSchemaError(error: SupabaseLikeError) {
  return (
    error.code === 'PGRST205' ||
    Boolean(error.message?.includes("Could not find the table 'public.validation_reports'")) ||
    Boolean(error.message?.includes("Could not find the table 'public.startup_ideas'"))
  );
}

export async function GET() {
  try {
    const supabase = createServerClient();
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError) {
      logReportsError('auth.getUser', userError);
      return NextResponse.json({ error: 'Authentication check failed.' }, { status: 401 });
    }

    if (!user) {
      console.error('[reports] Unauthorized request: no authenticated Supabase user.');
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { data, error } = await supabase
      .from('validation_reports')
      .select('*, startup:startup_ideas(*)')
      .eq('user_id', user.id)
      .eq('is_saved', true)
      .order('created_at', { ascending: false });

    if (error) {
      logReportsError('validation_reports.select', error, { userId: user.id });

      if (isMissingSchemaError(error)) {
        return NextResponse.json({
          reports: [],
          setupRequired: true,
          message: 'Supabase schema is missing. Run supabase/migrations/20260529000000_startuplens_schema.sql.',
        });
      }

      return NextResponse.json({ error: 'Reports could not be fetched from Supabase.' }, { status: 500 });
    }

    return NextResponse.json({ reports: data ?? [] });
  } catch (error) {
    logReportsError('unexpected', error);
    return NextResponse.json({ error: 'Reports could not be fetched.' }, { status: 500 });
  }
}
