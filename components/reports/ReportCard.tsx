'use client';

import { Download, Eye, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ValidationReport } from '@/types';
import { formatDate, recommendationLabel, recommendationTone } from '@/lib/utils/formatters';

interface Props {
  report: ValidationReport;
  index: number;
  onDelete: (report: ValidationReport) => void;
  onDownload: (report: ValidationReport) => void;
}

export function ReportCard({ report, index, onDelete, onDownload }: Props) {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>
      <Card className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold">{report.startup?.name ?? 'Untitled startup'}</h3>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">{report.startup?.tagline ?? report.startup?.industry ?? 'Startup validation report'}</p>
          </div>
          <Badge className={recommendationTone(report.recommendation)}>{recommendationLabel(report.recommendation)}</Badge>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-3">
          <div>
            <p className="text-xs uppercase tracking-wider text-[var(--text-muted)]">Success</p>
            <p className="text-xl font-semibold">{report.success_probability}%</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-[var(--text-muted)]">Market</p>
            <p className="text-xl font-semibold">{report.market_score}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-[var(--text-muted)]">Date</p>
            <p className="text-sm font-medium">{formatDate(report.created_at)}</p>
          </div>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          <ButtonLink href={`/analysis/${report.id}`} variant="secondary">
            <Eye className="h-4 w-4" /> View
          </ButtonLink>
          <Button variant="ghost" onClick={() => onDownload(report)}>
            <Download className="h-4 w-4" /> PDF
          </Button>
          <Button variant="danger" onClick={() => onDelete(report)}>
            <Trash2 className="h-4 w-4" /> Delete
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}
