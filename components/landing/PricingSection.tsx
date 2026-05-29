import { Check } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils/formatters';

const plans = [
  ['Free', '$0', ['3 validations', 'Basic dashboard', 'Limited analysis']],
  ['Pro', '$29/mo', ['Unlimited validations', 'Full analysis', 'PDF export', 'Report history']],
  ['Startup', '$79/mo', ['Everything in Pro', 'Investor readiness', 'Advanced forecasting', 'Priority AI']],
];

export function PricingSection() {
  return (
    <section id="pricing" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-blue)]">Pricing</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Start free, upgrade when validation becomes a habit</h2>
      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {plans.map(([name, price, features]) => {
          const popular = name === 'Pro';
          return (
            <Card key={name as string} className={cn('p-6', popular && 'border-[var(--accent-blue)] shadow-glow')}>
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold">{name as string}</h3>
                {popular ? <Badge className="border-[var(--accent-blue)]/40 bg-[var(--accent-blue)]/10 text-blue-200">Most Popular</Badge> : null}
              </div>
              <p className="mt-5 text-3xl font-semibold">{price as string}</p>
              <ul className="mt-6 space-y-3 text-sm text-[var(--text-secondary)]">
                {(features as string[]).map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-emerald-400" />
                    {feature}
                  </li>
                ))}
              </ul>
              <ButtonLink href="/signup" className="mt-8 w-full">Choose {name as string}</ButtonLink>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
