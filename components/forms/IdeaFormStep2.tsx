import { FieldError, FieldLabel, Input, Select, Textarea } from '@/components/ui/Input';
import { StartupIdea } from '@/types';

interface Props {
  idea: StartupIdea;
  errors: Partial<Record<keyof StartupIdea, string>>;
  update: (field: keyof StartupIdea, value: string) => void;
}

const industries = ['Technology', 'Healthcare', 'Finance', 'Education', 'E-commerce', 'SaaS', 'Consumer', 'Other'];

export function IdeaFormStep2({ idea, errors, update }: Props) {
  return (
    <div className="space-y-5">
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <FieldLabel label="Industry" />
          <Select value={idea.industry} onChange={(event) => update('industry', event.target.value)}>
            <option value="">Select industry</option>
            {industries.map((industry) => (
              <option key={industry} value={industry}>
                {industry}
              </option>
            ))}
          </Select>
          <FieldError message={errors.industry} />
        </div>
        <div>
          <FieldLabel label="Category" />
          <Input value={idea.category} onChange={(event) => update('category', event.target.value)} placeholder="Founder tooling, fintech, care ops" />
        </div>
      </div>
      <div>
        <FieldLabel label="Problem Being Solved" />
        <Textarea value={idea.problem} onChange={(event) => update('problem', event.target.value)} placeholder="What painful workflow or unmet need are you addressing?" />
      </div>
      <div>
        <FieldLabel label="Unique Value Proposition" />
        <Textarea
          value={idea.unique_value_proposition}
          onChange={(event) => update('unique_value_proposition', event.target.value)}
          placeholder="What makes this meaningfully better than existing alternatives?"
        />
      </div>
    </div>
  );
}
