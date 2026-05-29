import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const supabase = createServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { data, error } = await supabase
      .from('validation_reports')
      .select('*, startup:startup_ideas(*)')
      .eq('id', params.id)
      .eq('user_id', user.id)
      .eq('is_saved', true)
      .single();

    if (error || !data) return NextResponse.json({ error: 'Report not found' }, { status: 404 });
    return NextResponse.json({ report: data });
  } catch (error) {
    console.error('[report] Error:', error);
    return NextResponse.json({ error: 'Report could not be fetched.' }, { status: 500 });
  }
}
