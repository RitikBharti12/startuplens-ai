import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabase/server';
import { StartupIdea, ValidationReport } from '@/types';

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

function logSaveReportError(stage: string, error: unknown, context?: Record<string, unknown>) {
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

  console.error('[save-report] Failure', {
    stage,
    ...details,
    ...context,
  });
}

function cleanIdeaForInsert(idea: StartupIdea, userId: string) {
  return {
    user_id: userId,
    name: idea.name,
    tagline: idea.tagline || null,
    description: idea.description,
    industry: idea.industry,
    category: idea.category || null,
    problem: idea.problem || null,
    unique_value_proposition: idea.unique_value_proposition || null,
    target_audience: idea.target_audience || null,
    customer_type: idea.customer_type || null,
    location: idea.location || null,
    estimated_budget: idea.estimated_budget || null,
    revenue_model: idea.revenue_model || null,
    pricing_strategy: idea.pricing_strategy || null,
    stage: idea.stage || null,
    competitors: idea.competitors || null,
    notes: idea.notes || null,
  };
}

function cleanReportForInsert(
  analysis: Omit<ValidationReport, 'id' | 'startup_id' | 'user_id' | 'created_at' | 'startup'>,
  startupId: string,
  userId: string,
) {
  return {
    startup_id: startupId,
    user_id: userId,
    market_score: analysis.market_score,
    competition_score: analysis.competition_score,
    risk_score: analysis.risk_score,
    revenue_score: analysis.revenue_score,
    success_probability: analysis.success_probability,
    scalability_score: analysis.scalability_score,
    investor_attractiveness: analysis.investor_attractiveness,
    innovation_score: analysis.innovation_score,
    execution_complexity: analysis.execution_complexity,
    recommendation: analysis.recommendation,
    recommendation_reason: analysis.recommendation_reason,
    market_analysis: analysis.market_analysis,
    swot_analysis: analysis.swot_analysis,
    competitors: analysis.competitors,
    personas: analysis.personas,
    revenue_analysis: analysis.revenue_analysis,
    risk_analysis: analysis.risk_analysis,
    improvement_suggestions: analysis.improvement_suggestions,
    is_saved: true,
  };
}

export async function POST(req: NextRequest) {
  try {
    const supabase = createServerClient();
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError) {
      logSaveReportError('auth.getUser', userError);
      return NextResponse.json({ error: 'Authentication check failed.' }, { status: 401 });
    }

    if (!user) {
      console.error('[save-report] Unauthorized request: no authenticated Supabase user.');
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = (await req.json()) as {
      idea: StartupIdea;
      analysis: Omit<ValidationReport, 'id' | 'startup_id' | 'user_id' | 'created_at' | 'startup'>;
    };

    if (!body.idea?.name || !body.idea?.description || !body.idea?.industry || !body.analysis) {
      console.error('[save-report] Invalid payload', {
        userId: user.id,
        hasIdea: Boolean(body.idea),
        hasAnalysis: Boolean(body.analysis),
        name: body.idea?.name,
        industry: body.idea?.industry,
      });
      return NextResponse.json({ error: 'Missing idea or analysis payload.' }, { status: 400 });
    }

    const { data: profile, error: profileError } = await supabase.from('profiles').select('id').eq('id', user.id).maybeSingle();

    if (profileError) {
      logSaveReportError('profiles.select', profileError, { userId: user.id });
      return NextResponse.json({ error: 'Supabase profiles table is missing or blocked by policy.' }, { status: 500 });
    }

    if (!profile) {
      const { error: insertProfileError } = await supabase.from('profiles').insert({
        id: user.id,
        email: user.email ?? `${user.id}@unknown.local`,
        name: user.user_metadata?.name ?? user.email?.split('@')[0] ?? 'Founder',
      });

      if (insertProfileError) {
        logSaveReportError('profiles.insert', insertProfileError, { userId: user.id });
        return NextResponse.json({ error: 'User profile could not be created.' }, { status: 500 });
      }
    }

    const { data: idea, error: ideaError } = await supabase
      .from('startup_ideas')
      .insert(cleanIdeaForInsert(body.idea, user.id))
      .select('id')
      .single();

    if (ideaError || !idea) {
      logSaveReportError('startup_ideas.insert', ideaError ?? new Error('Unable to save idea.'), { userId: user.id });

      if (ideaError?.code === 'PGRST205' || ideaError?.message?.includes("Could not find the table 'public.startup_ideas'")) {
        return NextResponse.json(
          { error: 'Database schema is missing. Run supabase/migrations/20260529000000_startuplens_schema.sql in Supabase.' },
          { status: 500 },
        );
      }

      return NextResponse.json({ error: 'Startup idea could not be saved.' }, { status: 500 });
    }

    const { data: report, error: reportError } = await supabase
      .from('validation_reports')
      .insert(cleanReportForInsert(body.analysis, idea.id, user.id))
      .select('id')
      .single();

    if (reportError || !report) {
      logSaveReportError('validation_reports.insert', reportError ?? new Error('Unable to save report.'), {
        userId: user.id,
        startupId: idea.id,
      });
      return NextResponse.json({ error: 'Validation report could not be saved.' }, { status: 500 });
    }

    return NextResponse.json({ report_id: report.id });
  } catch (error) {
    logSaveReportError('unexpected', error);
    return NextResponse.json({ error: 'Report could not be saved.' }, { status: 500 });
  }
}
