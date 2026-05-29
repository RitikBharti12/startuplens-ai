'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ShieldCheck, Zap } from 'lucide-react';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { ProgressBar } from '@/components/ui/ProgressBar';

const badges = ['No credit card required', '3 free validations', 'Instant AI analysis'];

export function HeroSection() {
  const [open, setOpen] = useState(false);

  return (
    <section className="relative overflow-hidden border-b border-[var(--border-subtle)] pt-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 pb-16 sm:px-6 lg:grid-cols-[1fr_520px] lg:px-8">
        <div className="pt-10">
          <Badge className="border-[var(--accent-blue)]/30 bg-[var(--accent-blue)]/10 text-blue-200">
            AI startup intelligence for serious builders
          </Badge>
          <h1 className="mt-6 max-w-4xl text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            Validate Your Startup Idea with <span className="gradient-text">AI Intelligence</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-[var(--text-secondary)]">
            Stop building products nobody wants. Get instant market analysis, competitor insights, SWOT analysis, and
            AI-powered recommendations in minutes.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/signup" className="h-12 px-6">Start Validating Free</ButtonLink>
            <Button variant="ghost" className="h-12 px-6" onClick={() => setOpen(true)}>See a Sample Report</Button>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            {badges.map((badge) => (
              <span key={badge} className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                {badge}
              </span>
            ))}
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] p-4 shadow-card">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
              <div>
                <p className="text-sm font-medium">Validation Report</p>
                <p className="text-xs text-[var(--text-muted)]">StartupLens AI demo</p>
              </div>
              <Badge className="border-emerald-500/30 bg-emerald-500/10 text-emerald-300">Build Now</Badge>
            </div>
            <div className="mt-5 grid gap-4">
              {[
                ['Market Demand', 82, Zap],
                ['Revenue Potential', 74, ShieldCheck],
                ['Investor Appeal', 69, CheckCircle2],
              ].map(([label, score, Icon]) => {
                const ChartIcon = Icon as typeof Zap;
                return (
                  <div key={label as string} className="rounded-xl border border-[var(--border-subtle)] bg-white/[0.03] p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="flex items-center gap-2 text-sm font-medium">
                        <ChartIcon className="h-4 w-4 text-[var(--accent-blue)]" />
                        {label as string}
                      </span>
                      <span className="font-semibold">{score as number}%</span>
                    </div>
                    <ProgressBar value={score as number} />
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
      <Modal open={open} title="Sample StartupLens Report" onClose={() => setOpen(false)}>
        <div className="space-y-4 text-sm text-[var(--text-secondary)]">
          <p>
            A sample report includes market demand scoring, competitor positioning, SWOT analysis, customer personas,
            revenue strategy, risk categories, and a clear build/improve/no-go recommendation.
          </p>
          <div className="grid gap-3 sm:grid-cols-3">
            {['Market 82', 'Revenue 74', 'Success 68'].map((item) => (
              <div key={item} className="rounded-lg border border-[var(--border-subtle)] bg-white/[0.03] p-4 text-center font-semibold text-white">
                {item}
              </div>
            ))}
          </div>
        </div>
      </Modal>
    </section>
  );
}
