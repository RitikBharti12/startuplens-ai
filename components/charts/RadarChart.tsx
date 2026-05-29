'use client';

import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart as RechartsRadarChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { ValidationReport } from '@/types';

export function StartupRadarChart({ report }: { report: ValidationReport }) {
  const data = [
    { subject: 'Market', value: report.market_score, fullMark: 100 },
    { subject: 'Competition', value: report.competition_score, fullMark: 100 },
    { subject: 'Revenue', value: report.revenue_score, fullMark: 100 },
    { subject: 'Innovation', value: report.innovation_score, fullMark: 100 },
    { subject: 'Scalability', value: report.scalability_score, fullMark: 100 },
    { subject: 'Investors', value: report.investor_attractiveness, fullMark: 100 },
  ];

  return (
    <ResponsiveContainer width="100%" height={300}>
      <RechartsRadarChart data={data}>
        <PolarGrid stroke="#2a2a35" />
        <PolarAngleAxis dataKey="subject" tick={{ fill: '#8888a0', fontSize: 12 }} />
        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
        <Radar name="Startup Score" dataKey="value" stroke="#4f8ef7" fill="#4f8ef7" fillOpacity={0.25} strokeWidth={2} />
        <Tooltip contentStyle={{ background: '#13131a', border: '1px solid #22222e', borderRadius: 8 }} />
      </RechartsRadarChart>
    </ResponsiveContainer>
  );
}
