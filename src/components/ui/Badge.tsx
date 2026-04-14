import { cn } from '@/lib/utils';

interface BadgeProps {
  label: string;
  variant?: 'amber' | 'stone' | 'green';
  className?: string;
}

export default function Badge({ label, variant = 'stone', className }: BadgeProps) {
  const variants = {
    amber: 'bg-amber-100 dark:bg-amber-500/10 text-amber-400 border border-amber-500/20',
    stone: 'bg-stone-800 text-stone-500 dark:text-stone-400 border border-stone-700',
    green: 'bg-emerald-900/40 text-emerald-400 border border-emerald-700/30',
  };

  return (
    <span
      className={cn(
        'inline-block px-2.5 py-0.5 rounded-full text-xs tracking-wide font-medium',
        variants[variant],
        className
      )}
    >
      {label}
    </span>
  );
}
