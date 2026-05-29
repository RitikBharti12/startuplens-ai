'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { ValidationReport } from '@/types';
import { cn, recommendationLabel } from '@/lib/utils/formatters';

export function RecommendationCard({ report }: { report: ValidationReport }) {
  const [open, setOpen] = useState(false);
  const border = {
    build_now: 'border-l-emerald-400',
    improve_first: 'border-l-amber-400',
    not_recommended: 'border-l-red-400',
  }[report.recommendation];

  return (
    <Card className={cn('border-l-4 p-6', border)}>
      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">AI Recommendation</p>
      <h2 className="mt-2 text-2xl font-semibold">{recommendationLabel(report.recommendation)}</h2>
      <p className="mt-3 max-w-4xl text-[var(--text-secondary)]">{report.recommendation_reason}</p>
      <button
        className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-blue)]"
        onClick={() => setOpen((value) => !value)}
      >
        What this means <ChevronDown className={cn('h-4 w-4 transition', open && 'rotate-180')} />
      </button>
      {open ? (
        <p className="mt-3 rounded-lg border border-[var(--border-subtle)] bg-white/[0.03] p-4 text-sm text-[var(--text-secondary)]">
          Use this as a decision lens, not a verdict. Validate the highest-risk assumptions with customer interviews,
          landing page tests, and willingness-to-pay experiments before committing significant build time.
        </p>
      ) : null}
    </Card>
  );
}
