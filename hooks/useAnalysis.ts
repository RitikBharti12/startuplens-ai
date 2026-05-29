'use client';

import { useCallback, useEffect, useState } from 'react';
import { ValidationReport } from '@/types';

export function useAnalysis(id: string) {
  const [report, setReport] = useState<ValidationReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/report/${id}`);
      if (!response.ok) throw new Error('Report not found.');
      const json = (await response.json()) as { report: ValidationReport };
      setReport(json.report);
    } catch (err) {
      console.error(err);
      setError('This report could not be loaded.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  return { report, loading, error, reload: load };
}
