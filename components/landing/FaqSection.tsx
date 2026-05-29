'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/utils/formatters';

const faqs = [
  ['How accurate is the AI analysis?', 'It is designed as a decision-support tool. Treat the output as a strong starting point, then validate critical assumptions with real customers.'],
  ['Is my idea private?', 'Your reports are scoped to your account through Supabase row-level security. Production teams should also configure secure environment variables and auth URLs.'],
  ['Can I download reports?', 'Yes. Pro and Startup plans include polished PDF export for sharing with co-founders, advisors, and investors.'],
  ['Does it use real market data?', 'The AI combines your inputs with broad business knowledge. Roadmap integrations can add live trend, community, and search data.'],
  ['What happens without a Gemini key?', 'The app uses realistic demo fallback data, so the interface remains testable end to end.'],
  ['Can teams use StartupLens AI?', 'The Startup plan is designed for accelerators, studios, and small teams validating multiple ideas.'],
];

export function FaqSection() {
  const [open, setOpen] = useState(0);
  return (
    <section className="mx-auto max-w-3xl px-4 py-24 sm:px-6 lg:px-8">
      <h2 className="text-center text-3xl font-semibold tracking-tight sm:text-4xl">Questions founders ask before trusting AI</h2>
      <div className="mt-10 space-y-3">
        {faqs.map(([question, answer], index) => (
          <Card key={question} className="overflow-hidden">
            <button className="flex w-full items-center justify-between gap-4 p-5 text-left font-medium" onClick={() => setOpen(open === index ? -1 : index)}>
              {question}
              <ChevronDown className={cn('h-4 w-4 shrink-0 transition', open === index && 'rotate-180')} />
            </button>
            {open === index ? <p className="border-t border-[var(--border-subtle)] px-5 py-4 text-sm text-[var(--text-secondary)]">{answer}</p> : null}
          </Card>
        ))}
      </div>
    </section>
  );
}
