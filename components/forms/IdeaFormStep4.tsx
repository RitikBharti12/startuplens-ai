import { FieldLabel, Input, Select, Textarea } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { StartupIdea } from '@/types';

interface Props {
  idea: StartupIdea;
  update: (field: keyof StartupIdea, value: string) => void;
}

const summaryFields: Array<[keyof StartupIdea, string]> = [
  ['name', 'Name'],
  ['industry', 'Industry'],
  ['target_audience', 'Audience'],
  ['revenue_model', 'Revenue'],
  ['stage', 'Stage'],
];

export function IdeaFormStep4({ idea, update }: Props) {
  return (
    <div className="space-y-5">
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <FieldLabel label="Startup Stage" />
          <Select value={idea.stage} onChange={(event) => update('stage', event.target.value)}>
            <option value="">Select stage</option>
            {['Idea', 'Prototype', 'MVP', 'Early Revenue', 'Scaling'].map((stage) => (
              <option key={stage} value={stage}>
                {stage}
              </option>
            ))}
          </Select>
        </div>
        <div>
          <FieldLabel label="Existing Competitors" />
          <Input value={idea.competitors} onChange={(event) => update('competitors', event.target.value)} placeholder="Competitor A, Competitor B" />
        </div>
      </div>
      <div>
        <FieldLabel label="Additional Notes" />
        <Textarea value={idea.notes} onChange={(event) => update('notes', event.target.value)} placeholder="Traction, launch timing, founder strengths, special constraints." />
      </div>
      <Card className="p-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">Preview Summary</p>
        <dl className="mt-4 grid gap-3 sm:grid-cols-2">
          {summaryFields.map(([field, label]) => (
            <div key={field}>
              <dt className="text-xs text-[var(--text-muted)]">{label}</dt>
              <dd className="truncate text-sm">{idea[field] || 'Not provided yet'}</dd>
            </div>
          ))}
        </dl>
      </Card>
    </div>
  );
}
