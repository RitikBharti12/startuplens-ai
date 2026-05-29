'use client';

import { FileText, Lightbulb, Plus, TrendingUp } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Spinner';
import { MetricCard } from '@/components/dashboard/MetricCard';
import { StartupBarChart } from '@/components/charts/BarChart';
import { useReports } from '@/hooks/useReports';

export default function DashboardPage() {
  const { reports, loading, error, setupRequired } = useReports();
  const latest = reports[0];
  const averageSuccess = reports.length
    ? Math.round(reports.reduce((sum, report) => sum + report.success_probability, 0) / reports.length)
    : 0;

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-36" />
        <div className="grid gap-4 md:grid-cols-3"><Skeleton className="h-28" /><Skeleton className="h-28" /><Skeleton className="h-28" /></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Card className="overflow-hidden p-6">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-blue)]">Founder Intelligence</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">Validate the next idea with clearer evidence.</h2>
            <p className="mt-2 max-w-2xl text-[var(--text-secondary)]">Track validation history, compare startup signals, and export investor-ready reports.</p>
          </div>
          <ButtonLink href="/validate"><Plus className="h-4 w-4" /> New Validation</ButtonLink>
        </div>
      </Card>

      {error ? <Card className="border-red-500/30 bg-red-500/10 p-4 text-red-200">{error}</Card> : null}
      {setupRequired ? (
        <Card className="border-amber-500/30 bg-amber-500/10 p-4 text-amber-100">
          Supabase tables are not created yet. Run <span className="font-mono">supabase/migrations/20260529000000_startuplens_schema.sql</span> in the Supabase SQL editor.
        </Card>
      ) : null}

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="p-5">
          <Lightbulb className="h-5 w-5 text-[var(--accent-blue)]" />
          <p className="mt-4 text-2xl font-semibold">{reports.length}</p>
          <p className="text-sm text-[var(--text-secondary)]">Saved reports</p>
        </Card>
        <Card className="p-5">
          <TrendingUp className="h-5 w-5 text-emerald-400" />
          <p className="mt-4 text-2xl font-semibold">{averageSuccess}%</p>
          <p className="text-sm text-[var(--text-secondary)]">Average success probability</p>
        </Card>
        <Card className="p-5">
          <FileText className="h-5 w-5 text-purple-300" />
          <p className="mt-4 text-2xl font-semibold">{latest?.startup?.name ?? 'No idea yet'}</p>
          <p className="text-sm text-[var(--text-secondary)]">Latest validation</p>
        </Card>
      </div>

      {latest ? (
        <>
          <div className="grid gap-4 lg:grid-cols-2">
            <MetricCard label="Market Score" score={latest.market_score} />
            <MetricCard label="Success Probability" score={latest.success_probability} />
          </div>
          <Card className="p-5">
            <h3 className="font-semibold">Latest Score Breakdown</h3>
            <StartupBarChart report={latest} />
          </Card>
        </>
      ) : (
        <Card className="p-8 text-center">
          <h3 className="text-xl font-semibold">Your validation workspace is ready.</h3>
          <p className="mt-2 text-[var(--text-secondary)]">Run your first analysis to populate metrics and report history.</p>
          <ButtonLink href="/validate" className="mt-5">Start first validation</ButtonLink>
        </Card>
      )}
    </div>
  );
}
