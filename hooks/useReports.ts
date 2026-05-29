'use client';

import { useCallback, useEffect, useState } from 'react';
import { ValidationReport } from '@/types';

interface ReportsResponse {
  reports?: ValidationReport[];
  error?: string;
  message?: string;
  setupRequired?: boolean;
}

export function useReports() {
  const [reports, setReports] = useState<ValidationReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [setupRequired, setSetupRequired] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    setSetupRequired(false);
    try {
      const response = await fetch('/api/reports');
      const json = (await response.json()) as ReportsResponse;

      if (!response.ok) {
        throw new Error(json.error ?? json.message ?? 'Unable to load reports.');
      }

      setReports(json.reports ?? []);
      setSetupRequired(Boolean(json.setupRequired));
      if (json.setupRequired && json.message) {
        console.warn('[reports] Setup required:', json.message);
      }
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'Reports could not be loaded. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { reports, setReports, loading, error, setupRequired, reload: load };
}
