import Image from 'next/image';
import { Card } from '@/components/ui/Card';

const testimonials = [
  ['Maya Chen', 'Founder', 'OpsPilot', 'StartupLens helped us stop debating and start validating. The competitor section alone saved a week of research.'],
  ['Arjun Mehta', 'Indie Hacker', 'LaunchGrid', 'I used the report to choose a narrower ICP and avoid building three unnecessary features.'],
  ['Elena Torres', 'Program Lead', 'FounderLab', 'The structured PDF gives early founders a shared language for market, risk, and revenue conversations.'],
];

export function TestimonialsSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="grid gap-4 md:grid-cols-3">
        {testimonials.map(([name, role, company, quote]) => (
          <Card key={name} className="p-5">
            <div className="flex items-center gap-3">
              <Image src={`https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=18181f&color=f0f0f5`} alt="" width={44} height={44} className="rounded-full" />
              <div>
                <p className="font-medium">{name}</p>
                <p className="text-xs text-[var(--text-muted)]">{role}, {company}</p>
              </div>
            </div>
            <p className="mt-5 text-sm text-[var(--text-secondary)]">&quot;{quote}&quot;</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
