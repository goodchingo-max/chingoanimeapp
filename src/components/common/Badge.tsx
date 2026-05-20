import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  variant?: 'purple' | 'blue' | 'crimson' | 'glass';
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'purple', className, ...props }) => {
  const variants = {
    purple: 'bg-neon-purple/20 text-neon-purple border-neon-purple/50 shadow-neon-purple',
    blue: 'bg-neon-blue/20 text-neon-blue border-neon-blue/50 shadow-neon-blue',
    crimson: 'bg-neon-crimson/20 text-neon-crimson border-neon-crimson/50 shadow-neon-crimson',
    glass: 'bg-glass text-white border-glass-border',
  };

  return (
    <span
      className={cn(
        'px-2 py-0.5 text-xs font-bold uppercase tracking-wider border rounded backdrop-blur-sm transition-all',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};
