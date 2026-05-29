import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { CustomerPersona } from '@/types';
import { initials } from '@/lib/utils/formatters';

export function PersonaCard({ persona }: { persona: CustomerPersona }) {
  return (
    <Card className="min-w-[300px] p-5">
      <div className="flex items-center gap-3">
        <div className="grid h-12 w-12 place-items-center rounded-full bg-[linear-gradient(135deg,#4f8ef7_0%,#7c5ef4_100%)] text-sm font-semibold">
          {initials(persona.name)}
        </div>
        <div>
          <h3 className="font-semibold">{persona.name}</h3>
          <p className="text-sm text-[var(--text-secondary)]">{persona.occupation}</p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <Badge>{persona.age_range}</Badge>
        <Badge>{persona.income_level}</Badge>
      </div>
      <p className="mt-4 text-sm text-[var(--text-secondary)]">{persona.tech_usage}</p>
      <h4 className="mt-5 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">Pain Points</h4>
      <ul className="mt-2 space-y-2 text-sm text-[var(--text-secondary)]">
        {persona.pain_points.map((point) => (
          <li key={point}>- {point}</li>
        ))}
      </ul>
      <h4 className="mt-5 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">Buying Behavior</h4>
      <p className="mt-2 text-sm text-[var(--text-secondary)]">{persona.buying_behavior}</p>
    </Card>
  );
}
