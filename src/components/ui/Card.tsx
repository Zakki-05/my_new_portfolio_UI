import { type HTMLAttributes, forwardRef } from 'react';
import { twMerge } from 'tailwind-merge';
import { clsx } from 'clsx';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'glass' | 'bordered' | 'elevated';
  noPadding?: boolean;
  hover?: boolean;
}

const variantClasses = {
  default: 'bg-bg-surface border border-white/5',
  glass:
    'bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-xl shadow-black/20',
  bordered: 'bg-bg-surface border border-electric-blue/20',
  elevated:
    'bg-bg-surface border border-white/5 shadow-2xl shadow-black/40',
};

export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      variant = 'default',
      noPadding = false,
      hover = false,
      className,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={twMerge(
          clsx(
            'rounded-xl overflow-hidden',
            variantClasses[variant],
            !noPadding && 'p-6',
            hover &&
              'transition-all duration-300 hover:border-neon-cyan/30 hover:shadow-neon-cyan/10 hover:shadow-lg cursor-pointer',
            className
          )
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);
Card.displayName = 'Card';

export const CardHeader = ({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) => (
  <div
    className={twMerge('flex flex-col gap-1 pb-4 border-b border-white/5', className)}
    {...props}
  >
    {children}
  </div>
);

export const CardTitle = ({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLHeadingElement>) => (
  <h3
    className={twMerge('text-lg font-semibold text-text-primary', className)}
    {...props}
  >
    {children}
  </h3>
);

export const CardContent = ({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) => (
  <div className={twMerge('pt-4', className)} {...props}>
    {children}
  </div>
);
