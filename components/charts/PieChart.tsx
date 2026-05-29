'use client';

import { Cell, Pie, PieChart as RechartsPieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { RiskAnalysis } from '@/types';

const colors = ['#4f8ef7', '#7c5ef4', '#f59e0b', '#ef4444', '#22c55e'];

export function RiskPieChart({ risk }: { risk: RiskAnalysis }) {
  const data = [
    { name: 'Technical', value: risk.technical_risks.length },
    { name: 'Market', value: risk.market_risks.length },
    { name: 'Financial', value: risk.financial_risks.length },
    { name: 'Scaling', value: risk.scaling_risks.length },
    { name: 'Ops', value: risk.operational_risks.length },
  ];

  return (
    <ResponsiveContainer width="100%" height={260}>
      <RechartsPieChart>
        <Pie data={data} dataKey="value" nameKey="name" innerRadius={58} outerRadius={96} paddingAngle={3}>
          {data.map((entry, index) => (
            <Cell key={entry.name} fill={colors[index % colors.length]} />
          ))}
        </Pie>
        <Tooltip contentStyle={{ background: '#13131a', border: '1px solid #22222e', borderRadius: 8 }} />
      </RechartsPieChart>
    </ResponsiveContainer>
  );
}
