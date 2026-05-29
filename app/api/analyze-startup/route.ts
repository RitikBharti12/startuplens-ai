import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabase/server';
import { analyzeStartupWithGemini } from '@/lib/gemini/client';
import { StartupIdea } from '@/types';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const supabase = createServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const body = (await req.json()) as StartupIdea;
    if (!body.name || !body.description || !body.industry) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const { data: profile } = await supabase.from('profiles').select('plan, validations_used').eq('id', user.id).single();
    const plan = profile?.plan as string | undefined;
    const used = Number(profile?.validations_used ?? 0);
    const limit = plan === 'free' || !plan ? 3 : Number.POSITIVE_INFINITY;

    if (used >= limit) {
      return NextResponse.json({ error: 'Validation limit reached. Upgrade to Pro for unlimited validations.' }, { status: 429 });
    }

    const analysis = await analyzeStartupWithGemini(body);
    await supabase.from('profiles').update({ validations_used: used + 1 }).eq('id', user.id);

    return NextResponse.json({ success: true, analysis });
  } catch (error) {
    console.error('[analyze-startup] Error:', error);
    return NextResponse.json({ error: 'Analysis failed. Please try again.' }, { status: 500 });
  }
}
