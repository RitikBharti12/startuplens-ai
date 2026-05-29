import { NextRequest, NextResponse } from 'next/server';
import { generateStartupReport } from '@/lib/pdf/generator';
import { ValidationReport } from '@/types';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const report = (await req.json()) as ValidationReport;
    const doc = generateStartupReport(report);
    const buffer = Buffer.from(doc.output('arraybuffer'));
    const filename = `${report.startup?.name ?? 'startup'}-validation-report.pdf`.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    return new NextResponse(buffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${filename}"`,
      },
    });
  } catch (error) {
    console.error('[generate-pdf] Error:', error);
    return NextResponse.json({ error: 'PDF could not be generated.' }, { status: 500 });
  }
}
