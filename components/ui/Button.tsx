import Link from 'next/link';
import { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils/formatters';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';

const variants: Record<Variant, string> = {
  primary: 'bg-[linear-gradient(135deg,#4f8ef7_0%,#7c5ef4_100%)] text-white shadow-glow hover:opacity-95',
  secondary: 'border border-[var(--card-border)] bg-[var(--surface-2)] text-[var(--text-primary)] hover:bg-[#20202a]',
  ghost: 'border border-[var(--border-subtle)] bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/5',
  danger: 'border border-red-500/30 bg-red-500/10 text-red-200 hover:bg-red-500/15',
};

interface BaseProps {
  children: ReactNode;
  variant?: Variant;
  className?: string;
}

type ButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement>;
type LinkProps = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export function Button({ children, variant = 'primary', className, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        'focus-ring inline-flex h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-55',
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function ButtonLink({ children, variant = 'primary', className, href, ...props }: LinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        'focus-ring inline-flex h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium transition',
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </Link>
  );
}
