'use client';

import { useState } from 'react';
import { Copy, Download, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Spinner';
import { MetricCard } from '@/components/dashboard/MetricCard';
import { RecommendationCard } from '@/components/dashboard/RecommendationCard';
import { SwotGrid } from '@/components/dashboard/SwotGrid';
import { CompetitorTable } from '@/components/dashboard/CompetitorTable';
import { PersonaCard } from '@/components/dashboard/PersonaCard';
import { RevenueInsights } from '@/components/dashboard/RevenueInsights';
import { StartupRadarChart } from '@/components/charts/RadarChart';
import { StartupBarChart } from '@/components/charts/BarChart';
import { RiskPieChart } from '@/components/charts/PieChart';
import { GrowthLineChart } from '@/components/charts/LineChart';
import { useAnalysis } from '@/hooks/useAnalysis';
import { formatDate, recommendationLabel, recommendationTone } from '@/lib/utils/formatters';
import { ImprovementSuggestions, RiskAnalysis, ValidationReport } from '@/types';

const suggestionTabs: Array<[keyof ImprovementSuggestions, string]> = [
  ['feature_suggestions', 'Features'],
  ['audience_targeting', 'Targeting'],
  ['positioning', 'Positioning'],
  ['pricing_improvements', 'Pricing'],
  ['market_expansion', 'Expansion'],
];

type RiskListKey = Exclude<keyof RiskAnalysis, 'risk_score'>;

const riskSections: Array<[RiskListKey, string]> = [
  ['technical_risks', 'Technical Risks'],
  ['market_risks', 'Market Risks'],
  ['financial_risks', 'Financial Risks'],
  ['scaling_risks', 'Scaling Risks'],
  ['operational_risks', 'Operational Risks'],
];

async function downloadPdf(report: ValidationReport) {
  const response = await fetch('/api/generate-pdf', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(report),
  });
  if (!response.ok) return;
  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${report.startup?.name ?? 'startup'}-validation-report.pdf`;
  link.click();
  URL.revokeObjectURL(url);
}

export default function AnalysisPage({ params }: { params: { id: string } }) {
  const { report, loading, error, reload } = useAnalysis(params.id);
  const [tab, setTab] = useState<keyof ImprovementSuggestions>('feature_suggestions');
  const [openRisk, setOpenRisk] = useState<RiskListKey>('technical_risks');

  if (loading) {
    return <div className="space-y-5"><Skeleton className="h-28" /><Skeleton className="h-32" /><Skeleton className="h-80" /></div>;
  }

  if (error || !report) {
    return (
      <Card className="border-red-500/30 bg-red-500/10 p-6">
        <h2 className="text-xl font-semibold text-red-100">No data available</h2>
        <p className="mt-2 text-red-200">{error ?? 'Please run a new analysis.'}</p>
        <Button className="mt-5" onClick={reload}>Try again</Button>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card className="p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <div className="mr-auto">
            <h2 className="text-3xl font-semibold tracking-tight">{report.startup?.name ?? 'Startup Analysis'}</h2>
            <p className="mt-1 text-[var(--text-secondary)]">{report.startup?.tagline ?? report.startup?.description}</p>
            <p className="mt-2 text-sm text-[var(--text-muted)]">Created {formatDate(report.created_at)}</p>
          </div>
          <Badge className={recommendationTone(report.recommendation)}>{recommendationLabel(report.recommendation)}</Badge>
          <Button variant="secondary" onClick={() => downloadPdf(report)}><Download className="h-4 w-4" /> Download PDF</Button>
          <Button variant="ghost" onClick={reload}><RefreshCw className="h-4 w-4" /> Re-run Analysis</Button>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-5">
        <MetricCard label="Market" score={report.market_score} />
        <MetricCard label="Competition" score={report.competition_score} />
        <MetricCard label="Risk" score={report.risk_score} hint="Lower is safer" />
        <MetricCard label="Revenue" score={report.revenue_score} />
        <MetricCard label="Success" score={report.success_probability} />
      </div>

      <RecommendationCard report={report} />

      <div className="grid gap-4 xl:grid-cols-2">
        <Card className="p-5"><h3 className="mb-3 font-semibold">Validation Radar</h3><StartupRadarChart report={report} /></Card>
        <Card className="p-5"><h3 className="mb-3 font-semibold">Score Breakdown</h3><StartupBarChart report={report} /></Card>
        <Card className="p-5"><h3 className="mb-3 font-semibold">Risk Distribution</h3><RiskPieChart risk={report.risk_analysis} /></Card>
        <Card className="p-5"><h3 className="mb-3 font-semibold">Growth Confidence</h3><GrowthLineChart report={report} /></Card>
      </div>

      <section><h3 className="mb-4 text-xl font-semibold">SWOT Analysis</h3><SwotGrid swot={report.swot_analysis} /></section>
      <section><h3 className="mb-4 text-xl font-semibold">Competitor Intelligence</h3><CompetitorTable competitors={report.competitors} /></section>
      <section>
        <h3 className="mb-4 text-xl font-semibold">Customer Personas</h3>
        <div className="flex gap-4 overflow-x-auto pb-2">{report.personas.map((persona) => <PersonaCard key={persona.name} persona={persona} />)}</div>
      </section>
      <section><h3 className="mb-4 text-xl font-semibold">Revenue Insights</h3><RevenueInsights revenue={report.revenue_analysis} /></section>

      <section className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <h3 className="text-xl font-semibold">Risk Analysis</h3>
          <div className="mt-4"><ProgressMeter value={report.risk_analysis.risk_score} /></div>
          <div className="mt-5 space-y-2">
            {riskSections.map(([key, title]) => (
              <div key={key as string} className="rounded-lg border border-[var(--border-subtle)]">
                <button className="flex w-full items-center justify-between p-3 text-left text-sm font-medium" onClick={() => setOpenRisk(key)}>
                  {title}<span>{report.risk_analysis[key].length}</span>
                </button>
                {openRisk === key ? (
                  <ul className="space-y-2 border-t border-[var(--border-subtle)] p-3 text-sm text-[var(--text-secondary)]">
                    {report.risk_analysis[key].map((risk) => <li key={risk}>- {risk}</li>)}
                  </ul>
                ) : null}
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-5">
          <h3 className="text-xl font-semibold">Improvement Suggestions</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {suggestionTabs.map(([key, label]) => (
              <button key={key} onClick={() => setTab(key)} className={`rounded-lg px-3 py-2 text-sm ${tab === key ? 'bg-[var(--accent-blue)] text-white' : 'bg-white/[0.05] text-[var(--text-secondary)]'}`}>
                {label}
              </button>
            ))}
          </div>
          <ul className="mt-5 space-y-3">
            {report.improvement_suggestions[tab].map((suggestion) => (
              <li key={suggestion} className="flex items-start justify-between gap-3 rounded-lg border border-[var(--border-subtle)] bg-white/[0.03] p-3 text-sm text-[var(--text-secondary)]">
                <span>{suggestion}</span>
                <button aria-label="Copy suggestion" onClick={() => navigator.clipboard.writeText(suggestion)} className="text-[var(--accent-blue)]"><Copy className="h-4 w-4" /></button>
              </li>
            ))}
          </ul>
        </Card>
      </section>
    </div>
  );
}

function ProgressMeter({ value }: { value: number }) {
  return (
    <div>
      <div className="mb-2 flex justify-between text-sm"><span className="text-[var(--text-secondary)]">Risk score</span><span className="font-semibold">{value}/100</span></div>
      <div className="h-3 overflow-hidden rounded-full bg-white/[0.06]"><div className="h-full rounded-full bg-[linear-gradient(135deg,#22c55e_0%,#f59e0b_55%,#ef4444_100%)]" style={{ width: `${value}%` }} /></div>
    </div>
  );
}
