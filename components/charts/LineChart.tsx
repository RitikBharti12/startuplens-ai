'use client';

import { CartesianGrid, Line, LineChart as RechartsLineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ValidationReport } from '@/types';

export function GrowthLineChart({ report }: { report: ValidationReport }) {
  const base = Math.max(8, Math.round(report.revenue_score / 8));
  const data = Array.from({ length: 6 }, (_, index) => ({
    month: `M${index + 1}`,
    confidence: Math.min(100, base + index * Math.max(6, Math.round(report.scalability_score / 14))),
  }));

  return (
    <ResponsiveContainer width="100%" height={240}>
      <RechartsLineChart data={data}>
        <CartesianGrid stroke="#22222e" vertical={false} />
        <XAxis dataKey="month" tick={{ fill: '#8888a0', fontSize: 12 }} />
        <YAxis domain={[0, 100]} tick={{ fill: '#8888a0', fontSize: 12 }} />
        <Tooltip contentStyle={{ background: '#13131a', border: '1px solid #22222e', borderRadius: 8 }} />
        <Line type="monotone" dataKey="confidence" stroke="#4f8ef7" strokeWidth={2} dot={{ r: 4 }} />
      </RechartsLineChart>
    </ResponsiveContainer>
  );
}
