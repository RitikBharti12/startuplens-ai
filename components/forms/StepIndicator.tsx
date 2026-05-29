import { Check } from 'lucide-react';
import { FormStep } from '@/types';
import { cn } from '@/lib/utils/formatters';

export function StepIndicator({ steps, current }: { steps: FormStep[]; current: number }) {
  return (
    <div className="grid gap-3 sm:grid-cols-4">
      {steps.map((step) => {
        const complete = step.step < current;
        const active = step.step === current;
        return (
          <div key={step.step} className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-white/[0.03] p-3">
            <div
              className={cn(
                'grid h-9 w-9 shrink-0 place-items-center rounded-full border text-sm font-semibold',
                active && 'border-[var(--accent-blue)] bg-[var(--accent-blue)]/15 text-white shadow-glow',
                complete && 'border-transparent bg-[linear-gradient(135deg,#4f8ef7_0%,#7c5ef4_100%)] text-white',
                !active && !complete && 'border-[var(--border)] text-[var(--text-muted)]',
              )}
            >
              {complete ? <Check className="h-4 w-4" /> : step.step}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{step.title}</p>
              <p className="truncate text-xs text-[var(--text-muted)]">{step.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
