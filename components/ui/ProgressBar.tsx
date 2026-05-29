import { cn } from '@/lib/utils/formatters';

export function ProgressBar({ value, className }: { value: number; className?: string }) {
  return (
    <div className={cn('h-2 overflow-hidden rounded-full bg-white/[0.06]', className)}>
      <div
        className="h-full rounded-full bg-[linear-gradient(135deg,#4f8ef7_0%,#7c5ef4_100%)] transition-all duration-500"
        style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
      />
    </div>
  );
}
