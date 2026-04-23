'use client';

import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
}

export function Card({ children, className, hover = false, glow = false }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-slate-700/60 bg-slate-800/50 backdrop-blur-sm',
        'shadow-xl shadow-black/20',
        hover && 'transition-all duration-300 hover:border-slate-600/80 hover:shadow-black/40 hover:-translate-y-0.5',
        glow && 'hover:shadow-blue-500/5',
        className
      )}
    >
      {children}
    </div>
  );
}

interface CardHeaderProps {
  children: React.ReactNode;
  className?: string;
}

export function CardHeader({ children, className }: CardHeaderProps) {
  return (
    <div className={cn('px-6 py-5 border-b border-slate-700/60', className)}>
      {children}
    </div>
  );
}

export function CardBody({ children, className }: CardHeaderProps) {
  return (
    <div className={cn('px-6 py-5', className)}>
      {children}
    </div>
  );
}

export function CardFooter({ children, className }: CardHeaderProps) {
  return (
    <div className={cn('px-6 py-4 border-t border-slate-700/60', className)}>
      {children}
    </div>
  );
}
