import { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils/formatters';

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)]', className)} {...props} />;
}
