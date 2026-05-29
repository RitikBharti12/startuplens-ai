'use client';

import { useMemo, useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input, Select } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { Skeleton } from '@/components/ui/Spinner';
import { ReportCard } from '@/components/reports/ReportCard';
import { EmptyReports } from '@/components/reports/EmptyReports';
import { useReports } from '@/hooks/useReports';
import { RecommendationType, ValidationReport } from '@/types';

async function downloadPdf(report: ValidationReport) {
  const response = await fetch('/api/generate-pdf', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(report),
  });
  if (!response.ok) return;
  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${report.startup?.name ?? 'startup'}-validation-report.pdf`;
  link.click();
  URL.revokeObjectURL(url);
}

export default function ReportsPage() {
  const { reports, setReports, loading, error, setupRequired } = useReports();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | RecommendationType>('all');
  const [sort, setSort] = useState('date');
  const [pendingDelete, setPendingDelete] = useState<ValidationReport | null>(null);

  const filtered = useMemo(() => {
    return reports
      .filter((report) => {
        const matchesQuery = (report.startup?.name ?? '').toLowerCase().includes(query.toLowerCase());
        const matchesFilter = filter === 'all' || report.recommendation === filter;
        return matchesQuery && matchesFilter;
      })
      .sort((a, b) => (sort === 'score' ? b.success_probability - a.success_probability : new Date(b.created_at ?? '').getTime() - new Date(a.created_at ?? '').getTime()));
  }, [reports, query, filter, sort]);

  async function confirmDelete() {
    if (!pendingDelete?.id) return;
    const response = await fetch(`/api/delete-report/${pendingDelete.id}`, { method: 'DELETE' });
    if (response.ok) setReports((current) => current.filter((report) => report.id !== pendingDelete.id));
    setPendingDelete(null);
  }

  if (loading) return <div className="grid gap-4 md:grid-cols-2"><Skeleton className="h-56" /><Skeleton className="h-56" /></div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-blue)]">Reports</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight">My Reports ({reports.length})</h2>
        </div>
        <ButtonLink href="/validate"><Plus className="h-4 w-4" /> New Analysis</ButtonLink>
      </div>
      {error ? <Card className="border-red-500/30 bg-red-500/10 p-4 text-red-200">{error}</Card> : null}
      {setupRequired ? (
        <Card className="border-amber-500/30 bg-amber-500/10 p-4 text-amber-100">
          Supabase tables are not created yet. Run <span className="font-mono">supabase/migrations/20260529000000_startuplens_schema.sql</span> in the Supabase SQL editor.
        </Card>
      ) : null}
      <Card className="grid gap-3 p-4 md:grid-cols-[1fr_220px_180px]">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-[var(--text-muted)]" />
          <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by startup name" className="pl-9" />
        </div>
        <Select value={filter} onChange={(event) => setFilter(event.target.value as 'all' | RecommendationType)}>
          <option value="all">All recommendations</option>
          <option value="build_now">Build Now</option>
          <option value="improve_first">Improve First</option>
          <option value="not_recommended">Not Recommended</option>
        </Select>
        <Select value={sort} onChange={(event) => setSort(event.target.value)}>
          <option value="date">Newest first</option>
          <option value="score">Highest score</option>
        </Select>
      </Card>
      {filtered.length ? (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((report, index) => (
            <ReportCard key={report.id} report={report} index={index} onDelete={setPendingDelete} onDownload={downloadPdf} />
          ))}
        </div>
      ) : (
        <EmptyReports />
      )}
      <Modal open={Boolean(pendingDelete)} title="Delete report?" onClose={() => setPendingDelete(null)}>
        <p className="text-[var(--text-secondary)]">This removes the report from your saved list. The action is intentionally confirmed before any deletion.</p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="ghost" onClick={() => setPendingDelete(null)}>Cancel</Button>
          <Button variant="danger" onClick={confirmDelete}>Delete report</Button>
        </div>
      </Modal>
    </div>
  );
}
