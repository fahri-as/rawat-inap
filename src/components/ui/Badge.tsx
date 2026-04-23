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
  default: 'bg-slate-700/60 text-slate-300 border-slate-600/40',
  blue: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
  green: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  yellow: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  red: 'bg-red-500/15 text-red-300 border-red-500/30',
  purple: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
  cyan: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
  orange: 'bg-orange-500/15 text-orange-300 border-orange-500/30',
};

const dotColors: Record<BadgeVariant, string> = {
  default: 'bg-slate-400',
  blue: 'bg-blue-400',
  green: 'bg-emerald-400',
  yellow: 'bg-amber-400',
  red: 'bg-red-400',
  purple: 'bg-purple-400',
  cyan: 'bg-cyan-400',
  orange: 'bg-orange-400',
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
