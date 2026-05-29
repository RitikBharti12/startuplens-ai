import { BarChart3, Grid3X3, Shield, Target, TrendingUp, Users } from 'lucide-react';
import { Card } from '@/components/ui/Card';

const features = [
  ['Market Demand Analysis', 'Quantify demand signals, growth momentum, and market saturation before committing resources.', BarChart3],
  ['AI Competitor Intelligence', 'Map direct and adjacent competitors with pricing, strengths, weaknesses, and positioning.', Target],
  ['SWOT Analysis', 'Turn raw idea context into a focused strengths, weaknesses, opportunities, and threats matrix.', Grid3X3],
  ['Customer Persona Generation', 'Create founder-ready customer profiles with pains, goals, budget, and buying behavior.', Users],
  ['Revenue Strategy', 'Compare monetization paths, subscription opportunities, and realistic early MRR potential.', TrendingUp],
  ['Risk Assessment Score', 'Surface technical, market, financial, scaling, and operational risks early.', Shield],
];

export function FeaturesSection() {
  return (
    <section id="features" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-blue)]">Capabilities</p>
      <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">Everything you need to validate before you build</h2>
      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {features.map(([title, description, Icon]) => {
          const FeatureIcon = Icon as typeof BarChart3;
          return (
            <Card key={title as string} className="p-5">
              <div className="grid h-11 w-11 place-items-center rounded-lg bg-[linear-gradient(135deg,#4f8ef7_0%,#7c5ef4_100%)]">
                <FeatureIcon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-semibold">{title as string}</h3>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">{description as string}</p>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
