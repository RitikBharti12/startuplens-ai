import { InputHTMLAttributes, TextareaHTMLAttributes, SelectHTMLAttributes } from 'react';
import { cn } from '@/lib/utils/formatters';

export function FieldLabel({ label, hint }: { label: string; hint?: string }) {
  return (
    <label className="mb-2 block">
      <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">{label}</span>
      {hint ? <span className="ml-2 text-xs text-[var(--text-muted)]">{hint}</span> : null}
    </label>
  );
}

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        'focus-ring h-11 w-full rounded-lg border border-[var(--border)] bg-[#0d0d13] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-blue)]',
        className,
      )}
      {...props}
    />
  );
}

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        'focus-ring min-h-32 w-full resize-y rounded-lg border border-[var(--border)] bg-[#0d0d13] px-3 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-blue)]',
        className,
      )}
      {...props}
    />
  );
}

export function Select({ className, children, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        'focus-ring h-11 w-full rounded-lg border border-[var(--border)] bg-[#0d0d13] px-3 text-sm text-[var(--text-primary)] focus:border-[var(--accent-blue)]',
        className,
      )}
      {...props}
    >
      {children}
    </select>
  );
}

export function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-2 text-sm text-red-300">{message}</p>;
}
