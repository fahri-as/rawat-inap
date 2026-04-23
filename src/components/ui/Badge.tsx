'use client';

import { cn } from '@/lib/utils';
import { RoomType, PatientStatus } from '@/types/patient';

type BadgeVariant = 'default' | 'blue' | 'green' | 'yellow' | 'red' | 'purple' | 'cyan' | 'orange';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: 'sm' | 'md';
  dot?: boolean;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: 'bg-slate-100 text-slate-600 border-slate-200',
  blue: 'bg-blue-50 text-blue-600 border-blue-100',
  green: 'bg-emerald-50 text-emerald-600 border-emerald-100',
  yellow: 'bg-amber-50 text-amber-600 border-amber-100',
  red: 'bg-red-50 text-red-600 border-red-100',
  purple: 'bg-purple-50 text-purple-600 border-purple-100',
  cyan: 'bg-cyan-50 text-cyan-600 border-cyan-100',
  orange: 'bg-orange-50 text-orange-600 border-orange-100',
};

const dotColors: Record<BadgeVariant, string> = {
  default: 'bg-slate-400',
  blue: 'bg-blue-500',
  green: 'bg-emerald-500',
  yellow: 'bg-amber-500',
  red: 'bg-red-500',
  purple: 'bg-purple-500',
  cyan: 'bg-cyan-500',
  orange: 'bg-orange-500',
};

export function Badge({ children, variant = 'default', size = 'sm', dot = false, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border font-medium tracking-wide',
        size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-sm',
        variantStyles[variant],
        className
      )}
    >
      {dot && (
        <span className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', dotColors[variant])} />
      )}
      {children}
    </span>
  );
}

export function getRoomBadgeVariant(room: RoomType): BadgeVariant {
  const map: Record<RoomType, BadgeVariant> = {
    VIP: 'purple',
    'Kelas I': 'blue',
    'Kelas II': 'cyan',
    'Kelas III': 'default',
    ICU: 'red',
    NICU: 'orange',
  };
  return map[room];
}

export function getStatusBadgeVariant(status: PatientStatus): BadgeVariant {
  const map: Record<PatientStatus, BadgeVariant> = {
    Aktif: 'green',
    Dipulangkan: 'default',
    Dirujuk: 'yellow',
  };
  return map[status];
}
