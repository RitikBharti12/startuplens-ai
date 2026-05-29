import { cn } from '@/lib/utils/formatters';

export function Spinner({ className }: { className?: string }) {
  return <span className={cn('h-4 w-4 animate-spin rounded-full border-2 border-white/25 border-t-white', className)} />;
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn('animate-pulse rounded-lg bg-white/[0.06]', className)} />;
}
