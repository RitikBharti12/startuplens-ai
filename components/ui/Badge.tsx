import { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils/formatters';

export function Badge({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-[var(--border)] bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)]',
        className,
      )}
      {...props}
    />
  );
}
