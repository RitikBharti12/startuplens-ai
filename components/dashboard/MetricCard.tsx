import { Card } from '@/components/ui/Card';
import { ScoreRing } from './ScoreRing';

export function MetricCard({ label, score, hint }: { label: string; score: number; hint?: string }) {
  return (
    <Card className="flex items-center justify-between p-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">{label}</p>
        <p className="mt-2 text-2xl font-semibold">{score}/100</p>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">{hint ?? 'AI confidence signal'}</p>
      </div>
      <ScoreRing score={score} />
    </Card>
  );
}
