'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, AlertTriangle, TrendingUp, ShieldAlert } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { SwotAnalysis } from '@/types';

export function SwotGrid({ swot }: { swot: SwotAnalysis }) {
  const blocks = [
    { title: 'Strengths', items: swot.strengths, icon: CheckCircle2, color: 'border-emerald-500/30 text-emerald-300' },
    { title: 'Weaknesses', items: swot.weaknesses, icon: AlertTriangle, color: 'border-red-500/30 text-red-300' },
    { title: 'Opportunities', items: swot.opportunities, icon: TrendingUp, color: 'border-blue-500/30 text-blue-300' },
    { title: 'Threats', items: swot.threats, icon: ShieldAlert, color: 'border-amber-500/30 text-amber-300' },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {blocks.map((block, index) => {
        const Icon = block.icon;
        return (
          <motion.div
            key={block.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ delay: index * 0.08 }}
          >
            <Card className={`h-full border p-5 ${block.color}`}>
              <div className="mb-4 flex items-center gap-2">
                <Icon className="h-5 w-5" />
                <h3 className="font-semibold text-[var(--text-primary)]">{block.title}</h3>
              </div>
              <ul className="space-y-3 text-sm text-[var(--text-secondary)]">
                {block.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-current" />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}
