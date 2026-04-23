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
        'rounded-[20px] border border-slate-100 bg-white',
        'shadow-[0_4px_20px_rgba(0,188,212,0.06)]',
        hover && 'transition-all duration-300 hover:border-slate-200 hover:shadow-[0_8px_30px_rgba(0,188,212,0.12)] hover:-translate-y-0.5',
        glow && 'hover:shadow-[0_0_20px_rgba(0,188,212,0.15)]',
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
    <div className={cn('px-6 py-5 border-b border-slate-100', className)}>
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
    <div className={cn('px-6 py-4 border-t border-slate-100', className)}>
      {children}
    </div>
  );
}
