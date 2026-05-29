import { FieldError, FieldLabel, Input, Textarea } from '@/components/ui/Input';
import { StartupIdea } from '@/types';

interface Props {
  idea: StartupIdea;
  errors: Partial<Record<keyof StartupIdea, string>>;
  update: (field: keyof StartupIdea, value: string) => void;
}

export function IdeaFormStep1({ idea, errors, update }: Props) {
  return (
    <div className="space-y-5">
      <div>
        <FieldLabel label="Startup Name" />
        <Input value={idea.name} onChange={(event) => update('name', event.target.value)} placeholder="StartupLens AI" />
        <FieldError message={errors.name} />
      </div>
      <div>
        <FieldLabel label="Tagline" hint={`${idea.tagline.length}/80`} />
        <Input maxLength={80} value={idea.tagline} onChange={(event) => update('tagline', event.target.value)} placeholder="AI validation before you build" />
      </div>
      <div>
        <FieldLabel label="Description" hint={`${idea.description.length}/500`} />
        <Textarea
          maxLength={500}
          value={idea.description}
          onChange={(event) => update('description', event.target.value)}
          placeholder="Describe what the product does, who it serves, and why it matters."
        />
        <FieldError message={errors.description} />
      </div>
    </div>
  );
}
