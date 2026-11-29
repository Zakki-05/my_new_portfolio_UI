interface SkeletonProps {
  className?: string;
  width?: string | number;
  height?: string | number;
  rounded?: 'sm' | 'md' | 'lg' | 'full';
  count?: number;
  gap?: string;
}

const roundedClasses = {
  sm: 'rounded',
  md: 'rounded-md',
  lg: 'rounded-xl',
  full: 'rounded-full',
};

export function Skeleton({
  className = '',
  width,
  height = '1rem',
  rounded = 'md',
  count = 1,
  gap = 'gap-2',
}: SkeletonProps) {
  const style: React.CSSProperties = {
    width: typeof width === 'number' ? `${width}px` : width,
    height: typeof height === 'number' ? `${height}px` : height,
  };

  if (count === 1) {
    return (
      <div
        className={`animate-pulse bg-white/10 ${roundedClasses[rounded]} ${className}`}
        style={style}
        aria-hidden="true"
        role="presentation"
      />
    );
  }

  return (
    <div className={`flex flex-col ${gap}`} aria-hidden="true" role="presentation">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={`animate-pulse bg-white/10 ${roundedClasses[rounded]} ${className}`}
          style={{
            ...style,
            // Vary last item width to feel natural
            width:
              i === count - 1
                ? typeof width === 'number'
                  ? `${width * 0.75}px`
                  : '75%'
                : style.width,
          }}
        />
      ))}
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div
      className="rounded-xl bg-bg-surface border border-white/5 p-6 space-y-4 animate-pulse"
      aria-hidden="true"
      role="presentation"
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-white/10" />
        <div className="flex-1 space-y-1.5">
          <div className="h-4 bg-white/10 rounded w-3/4" />
          <div className="h-3 bg-white/10 rounded w-1/2" />
        </div>
      </div>
      <div className="space-y-2">
        <div className="h-3 bg-white/10 rounded" />
        <div className="h-3 bg-white/10 rounded" />
        <div className="h-3 bg-white/10 rounded w-5/6" />
      </div>
      <div className="flex gap-2">
        <div className="h-5 w-16 bg-white/10 rounded-md" />
        <div className="h-5 w-16 bg-white/10 rounded-md" />
        <div className="h-5 w-12 bg-white/10 rounded-md" />
      </div>
    </div>
  );
}
