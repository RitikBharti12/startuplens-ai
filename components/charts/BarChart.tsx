'use client';

import { Bar, BarChart as RechartsBarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ValidationReport } from '@/types';

export function StartupBarChart({ report }: { report: ValidationReport }) {
  const data = [
    { name: 'Market', score: report.market_score },
    { name: 'Competition', score: report.competition_score },
    { name: 'Risk', score: report.risk_score },
    { name: 'Revenue', score: report.revenue_score },
    { name: 'Success', score: report.success_probability },
    { name: 'Scale', score: report.scalability_score },
    { name: 'Investor', score: report.investor_attractiveness },
    { name: 'Innovation', score: report.innovation_score },
  ];

  return (
    <ResponsiveContainer width="100%" height={300}>
      <RechartsBarChart data={data}>
        <CartesianGrid stroke="#22222e" vertical={false} />
        <XAxis dataKey="name" tick={{ fill: '#8888a0', fontSize: 11 }} interval={0} angle={-18} textAnchor="end" height={52} />
        <YAxis domain={[0, 100]} tick={{ fill: '#8888a0', fontSize: 12 }} />
        <Tooltip contentStyle={{ background: '#13131a', border: '1px solid #22222e', borderRadius: 8 }} />
        <Bar dataKey="score" fill="#7c5ef4" radius={[6, 6, 0, 0]} />
      </RechartsBarChart>
    </ResponsiveContainer>
  );
}
