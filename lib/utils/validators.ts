import { StartupIdea } from '@/types';

export const emptyIdea: StartupIdea = {
  name: '',
  tagline: '',
  description: '',
  industry: '',
  category: '',
  problem: '',
  unique_value_proposition: '',
  target_audience: '',
  customer_type: '',
  location: '',
  estimated_budget: '',
  revenue_model: '',
  pricing_strategy: '',
  stage: '',
  competitors: '',
  notes: '',
};

export function validateIdea(idea: StartupIdea) {
  const errors: Partial<Record<keyof StartupIdea, string>> = {};
  if (!idea.name.trim()) errors.name = 'Startup name is required.';
  if (!idea.description.trim()) errors.description = 'Description is required.';
  if (!idea.industry.trim()) errors.industry = 'Industry is required.';
  return errors;
}

export function passwordStrength(password: string) {
  let score = 0;
  if (password.length >= 8) score += 25;
  if (/[A-Z]/.test(password)) score += 25;
  if (/[0-9]/.test(password)) score += 25;
  if (/[^A-Za-z0-9]/.test(password)) score += 25;
  return score;
}
