import { Competitor } from '@/types';

export function CompetitorTable({ competitors }: { competitors: Competitor[] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-[var(--card-border)]">
      <table className="min-w-[820px] w-full text-left text-sm">
        <thead className="bg-white/[0.04] text-xs uppercase tracking-wider text-[var(--text-muted)]">
          <tr>
            <th className="px-4 py-3">Name</th>
            <th className="px-4 py-3">Strengths</th>
            <th className="px-4 py-3">Weaknesses</th>
            <th className="px-4 py-3">Pricing Model</th>
            <th className="px-4 py-3">Market Share</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--border-subtle)]">
          {competitors.map((competitor, index) => (
            <tr key={competitor.name} className={index % 2 === 0 ? 'bg-[var(--card-bg)]' : 'bg-white/[0.02]'}>
              <td className="px-4 py-4 font-medium">{competitor.name}</td>
              <td className="px-4 py-4 text-[var(--text-secondary)]">{competitor.strengths.join(', ')}</td>
              <td className="px-4 py-4 text-[var(--text-secondary)]">{competitor.weaknesses.join(', ')}</td>
              <td className="px-4 py-4 text-[var(--text-secondary)]">{competitor.pricing_model}</td>
              <td className="px-4 py-4 text-[var(--text-secondary)]">{competitor.market_share}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
