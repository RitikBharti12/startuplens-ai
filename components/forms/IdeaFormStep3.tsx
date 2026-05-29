import { FieldLabel, Input, Select } from '@/components/ui/Input';
import { StartupIdea } from '@/types';

interface Props {
  idea: StartupIdea;
  update: (field: keyof StartupIdea, value: string) => void;
}

export function IdeaFormStep3({ idea, update }: Props) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <div>
        <FieldLabel label="Target Audience" />
        <Input value={idea.target_audience} onChange={(event) => update('target_audience', event.target.value)} placeholder="Indie founders, clinics, CFO teams" />
      </div>
      <div>
        <FieldLabel label="Customer Type" />
        <Select value={idea.customer_type} onChange={(event) => update('customer_type', event.target.value)}>
          <option value="">Select type</option>
          {['B2B', 'B2C', 'B2B2C', 'Marketplace'].map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </Select>
      </div>
      <div>
        <FieldLabel label="Geographic Location" />
        <Input value={idea.location} onChange={(event) => update('location', event.target.value)} placeholder="United States, India, global remote teams" />
      </div>
      <div>
        <FieldLabel label="Estimated Budget" />
        <Select value={idea.estimated_budget} onChange={(event) => update('estimated_budget', event.target.value)}>
          <option value="">Select budget</option>
          {['< $1k', '$1k-10k', '$10k-50k', '$50k+', 'Bootstrapped'].map((budget) => (
            <option key={budget} value={budget}>
              {budget}
            </option>
          ))}
        </Select>
      </div>
      <div>
        <FieldLabel label="Revenue Model" />
        <Select value={idea.revenue_model} onChange={(event) => update('revenue_model', event.target.value)}>
          <option value="">Select model</option>
          {['SaaS', 'One-time', 'Marketplace', 'Freemium', 'Advertising', 'Other'].map((model) => (
            <option key={model} value={model}>
              {model}
            </option>
          ))}
        </Select>
      </div>
      <div>
        <FieldLabel label="Pricing Strategy" />
        <Input value={idea.pricing_strategy} onChange={(event) => update('pricing_strategy', event.target.value)} placeholder="$29/month, usage credits, take rate" />
      </div>
    </div>
  );
}
