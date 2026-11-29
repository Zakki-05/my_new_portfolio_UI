import { type HTMLAttributes } from 'react';
import { twMerge } from 'tailwind-merge';
import { clsx } from 'clsx';

type BadgeVariant =
  | 'default'
  | 'blue'
  | 'cyan'
  | 'violet'
  | 'green'
  | 'orange'
  | 'red'
  | 'outline';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: 'sm' | 'md';
  dot?: boolean;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: 'bg-white/10 text-text-secondary',
  blue: 'bg-electric-blue/15 text-blue-300 border border-electric-blue/30',
  cyan: 'bg-neon-cyan/10 text-cyan-300 border border-neon-cyan/30',
  violet: 'bg-violet/10 text-violet-300 border border-violet/30',
  green: 'bg-green-500/10 text-green-400 border border-green-500/30',
  orange: 'bg-orange-500/10 text-orange-400 border border-orange-500/30',
  red: 'bg-red-500/10 text-red-400 border border-red-500/30',
  outline: 'border border-white/20 text-text-secondary bg-transparent',
};

const sizeClasses = {
  sm: 'text-xs px-2 py-0.5 rounded-md',
  md: 'text-sm px-3 py-1 rounded-lg',
};

export function Badge({
  variant = 'default',
  size = 'sm',
  dot = false,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={twMerge(
        clsx(
          'inline-flex items-center gap-1.5 font-medium',
          variantClasses[variant],
          sizeClasses[size],
          className
        )
      )}
      {...props}
    >
      {dot && (
        <span
          className={clsx(
            'w-1.5 h-1.5 rounded-full',
            variant === 'green' && 'bg-green-400',
            variant === 'blue' && 'bg-blue-400',
            variant === 'cyan' && 'bg-cyan-400',
            variant === 'violet' && 'bg-violet-400',
            variant === 'orange' && 'bg-orange-400',
            variant === 'red' && 'bg-red-400',
            (variant === 'default' || variant === 'outline') && 'bg-text-secondary'
          )}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
}
