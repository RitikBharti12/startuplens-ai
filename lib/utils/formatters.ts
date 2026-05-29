import { RecommendationType } from '@/types';

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}

export function formatDate(value?: string) {
  if (!value) return 'Today';
  return new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(value));
}

export function recommendationLabel(value: RecommendationType) {
  return {
    build_now: 'Build Now',
    improve_first: 'Improve First',
    not_recommended: 'Not Recommended',
  }[value];
}

export function recommendationTone(value: RecommendationType) {
  return {
    build_now: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
    improve_first: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
    not_recommended: 'border-red-500/40 bg-red-500/10 text-red-300',
  }[value];
}

export function initials(name?: string | null) {
  if (!name) return 'SL';
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
}
