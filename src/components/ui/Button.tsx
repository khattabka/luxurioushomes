import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'whatsapp';
  size?: 'sm' | 'md' | 'lg';
  asChild?: boolean;
  children: React.ReactNode;
}

export default function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 font-semibold tracking-widest uppercase transition-all duration-300 rounded-sm disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    primary:
      'bg-amber-500 hover:bg-amber-400 text-stone-950 hover:shadow-lg hover:shadow-amber-500/20 hover:-translate-y-0.5',
    secondary:
      'border border-amber-500 text-amber-400 hover:bg-amber-500 hover:text-stone-950 hover:-translate-y-0.5',
    ghost:
      'border border-stone-700 text-stone-600 dark:text-stone-300 hover:border-amber-400 hover:text-amber-300',
    whatsapp:
      'bg-[#25D366] hover:bg-[#1ebe5b] text-stone-900 dark:text-white hover:shadow-lg hover:shadow-[#25D366]/20 hover:-translate-y-0.5',
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-sm',
  };

  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}
