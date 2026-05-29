import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { RevenueAnalysis } from '@/types';

export function RevenueInsights({ revenue }: { revenue: RevenueAnalysis }) {
  return (
    <Card className="p-6">
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">Revenue Strategy</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {revenue.suggested_models.map((model) => (
              <Badge key={model}>{model}</Badge>
            ))}
          </div>
          <ol className="mt-5 space-y-3 text-sm text-[var(--text-secondary)]">
            {revenue.strategies.map((strategy, index) => (
              <li key={strategy} className="flex gap-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white/[0.06] text-xs text-[var(--accent-blue)]">
                  {index + 1}
                </span>
                {strategy}
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-xl border border-[var(--border-subtle)] bg-white/[0.03] p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">Year 1 MRR</p>
          <p className="mt-2 text-2xl font-semibold gradient-text">{revenue.monthly_estimate}</p>
          <p className="mt-4 text-sm text-[var(--text-secondary)]">{revenue.profitability_timeline}</p>
        </div>
      </div>
    </Card>
  );
}
