import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  className,
  align = 'center',
  light = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'max-w-2xl',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      {eyebrow && (
        <p className="text-amber-400 text-xs tracking-[0.3em] uppercase font-semibold mb-4">
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          'font-serif text-4xl md:text-5xl leading-tight mb-4',
          light ? 'text-stone-950' : 'text-stone-900 dark:text-white'
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            'text-base leading-relaxed',
            light ? 'text-stone-600' : 'text-stone-500 dark:text-stone-400'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
