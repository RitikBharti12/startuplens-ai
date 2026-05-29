'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { IdeaFormStep1 } from '@/components/forms/IdeaFormStep1';
import { IdeaFormStep2 } from '@/components/forms/IdeaFormStep2';
import { IdeaFormStep3 } from '@/components/forms/IdeaFormStep3';
import { IdeaFormStep4 } from '@/components/forms/IdeaFormStep4';
import { StepIndicator } from '@/components/forms/StepIndicator';
import { StartupIdea, ValidationReport } from '@/types';
import { emptyIdea, validateIdea } from '@/lib/utils/validators';

const steps = [
  { step: 1, title: 'Basic', description: 'Name and story' },
  { step: 2, title: 'Business', description: 'Market and value' },
  { step: 3, title: 'Audience', description: 'Customer and money' },
  { step: 4, title: 'Submit', description: 'Final review' },
];

const loadingMessages = [
  'Scanning market demand signals...',
  'Researching your competitors...',
  'Building your SWOT analysis...',
  'Analyzing revenue potential...',
  'Assessing startup risk factors...',
  'Generating customer personas...',
  'Calculating success probability...',
  'Preparing your intelligence report...',
];

export default function ValidatePage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [idea, setIdea] = useState<StartupIdea>(emptyIdea);
  const [errors, setErrors] = useState<Partial<Record<keyof StartupIdea, string>>>({});
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(8);
  const [messageIndex, setMessageIndex] = useState(0);
  const [status, setStatus] = useState('Draft ready');
  const currentMessage = loadingMessages[messageIndex % loadingMessages.length];

  const canGoNext = useMemo(() => step < 4, [step]);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setStatus('Draft synced for this session');
    }, 700);
    return () => window.clearTimeout(timeout);
  }, [idea, step]);

  useEffect(() => {
    if (!loading) return;
    const messageTimer = window.setInterval(() => setMessageIndex((value) => value + 1), 3000);
    const progressTimer = window.setInterval(() => setProgress((value) => Math.min(96, value + 7)), 900);
    return () => {
      window.clearInterval(messageTimer);
      window.clearInterval(progressTimer);
    };
  }, [loading]);

  function update(field: keyof StartupIdea, value: string) {
    setIdea((current) => ({ ...current, [field]: value }));
  }

  function next() {
    const nextErrors = validateIdea(idea);
    setErrors(nextErrors);
    if (step === 1 && (nextErrors.name || nextErrors.description)) return;
    if (step === 2 && nextErrors.industry) return;
    setStep((value) => Math.min(4, value + 1));
  }

  async function submit() {
    const nextErrors = validateIdea(idea);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setStep(nextErrors.name || nextErrors.description ? 1 : 2);
      return;
    }

    setLoading(true);
    setProgress(12);
    try {
      const analyzeResponse = await fetch('/api/analyze-startup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(idea),
      });
      const analyzeJson = (await analyzeResponse.json()) as {
        analysis?: Omit<ValidationReport, 'id' | 'startup_id' | 'user_id' | 'created_at' | 'startup'>;
        error?: string;
      };
      if (!analyzeResponse.ok || !analyzeJson.analysis) throw new Error(analyzeJson.error ?? 'Analysis failed.');

      const saveResponse = await fetch('/api/save-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idea, analysis: analyzeJson.analysis }),
      });
      const saveJson = (await saveResponse.json()) as { report_id?: string; error?: string };
      if (!saveResponse.ok || !saveJson.report_id) throw new Error(saveJson.error ?? 'Report save failed.');

      setProgress(100);
      router.push(`/analysis/${saveJson.report_id}`);
    } catch (error) {
      console.error(error);
      setLoading(false);
      setStatus(error instanceof Error ? error.message : 'Analysis failed. Please try again.');
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-blue)]">New Validation</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight">Tell StartupLens what you are building.</h2>
        <p className="mt-2 text-[var(--text-secondary)]">The stronger the context, the sharper the market and revenue analysis.</p>
      </div>
      <StepIndicator steps={steps} current={step} />
      <Card className="p-5 md:p-6">
        {loading ? (
          <div className="grid min-h-[420px] place-items-center text-center">
            <div className="w-full max-w-xl">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[linear-gradient(135deg,#4f8ef7_0%,#7c5ef4_100%)]">
                <Sparkles className="h-6 w-6 animate-pulse" />
              </div>
              <h3 className="mt-6 text-2xl font-semibold">Building your intelligence report</h3>
              <p className="mt-2 text-[var(--text-secondary)]">{currentMessage}</p>
              <ProgressBar value={progress} className="mt-8" />
            </div>
          </div>
        ) : (
          <>
            {step === 1 ? <IdeaFormStep1 idea={idea} errors={errors} update={update} /> : null}
            {step === 2 ? <IdeaFormStep2 idea={idea} errors={errors} update={update} /> : null}
            {step === 3 ? <IdeaFormStep3 idea={idea} update={update} /> : null}
            {step === 4 ? <IdeaFormStep4 idea={idea} update={update} /> : null}
            <div className="mt-8 flex flex-col gap-3 border-t border-[var(--border-subtle)] pt-5 sm:flex-row sm:items-center">
              <p className="mr-auto text-sm text-[var(--text-muted)]">{status}</p>
              <Button variant="ghost" disabled={step === 1} onClick={() => setStep((value) => Math.max(1, value - 1))}>
                <ArrowLeft className="h-4 w-4" /> Back
              </Button>
              {canGoNext ? (
                <Button onClick={next}>Next <ArrowRight className="h-4 w-4" /></Button>
              ) : (
                <Button onClick={submit} className="sm:min-w-52">Analyze My Startup</Button>
              )}
            </div>
          </>
        )}
      </Card>
    </div>
  );
}
