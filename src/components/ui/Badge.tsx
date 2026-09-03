import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'violet' | 'zinc' | 'green' | 'amber' | 'red';
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  className,
  variant = 'violet',
  size = 'sm',
  ...props
}) => {
  const base = 'inline-flex items-center font-medium rounded-full tracking-wide transition-colors';

  const variants = {
    violet: 'bg-purple-950/70 text-purple-300 border border-purple-500/30',
    zinc: 'bg-cinema-800 text-gray-300 border border-white/5',
    green: 'bg-emerald-950/70 text-emerald-300 border border-emerald-500/30',
    amber: 'bg-amber-950/70 text-amber-300 border border-amber-500/30',
    red: 'bg-rose-950/70 text-rose-300 border border-rose-500/30'
  };

  const sizes = {
    sm: 'text-[11px] px-2 py-0.5',
    md: 'text-xs px-2.5 py-1'
  };

  return (
    <span
      className={twMerge(clsx(base, variants[variant], sizes[size], className))}
      {...props}
    >
      {children}
    </span>
  );
};
