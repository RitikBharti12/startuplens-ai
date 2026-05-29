import { FileSearch } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export function EmptyReports() {
  return (
    <Card className="grid place-items-center px-6 py-16 text-center">
      <div className="grid h-16 w-16 place-items-center rounded-2xl bg-white/[0.05] text-[var(--accent-blue)]">
        <FileSearch className="h-8 w-8" />
      </div>
      <h2 className="mt-5 text-xl font-semibold">No reports yet</h2>
      <p className="mt-2 max-w-md text-[var(--text-secondary)]">Validate your first startup idea and build with sharper market evidence.</p>
      <ButtonLink href="/validate" className="mt-6">
        Validate your first startup idea
      </ButtonLink>
    </Card>
  );
}
