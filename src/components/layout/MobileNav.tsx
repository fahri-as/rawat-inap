'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Activity, UserPlus, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';

const mobileLinks = [
  { href: '/patients', label: 'Pasien', icon: Activity },
  { href: '/admission', label: 'Daftar', icon: UserPlus },
];

export default function MobileNav() {
  const pathname = usePathname();

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 p-4 pb-6 pointer-events-none">
      <nav className="flex items-center justify-around bg-white shadow-[0_8px_32px_rgba(0,188,212,0.2)] rounded-3xl py-3 px-6 mx-auto max-w-sm pointer-events-auto border border-slate-100">
        {mobileLinks.map(({ href, label, icon: Icon }) => {
          const isActive = pathname.startsWith(href);

          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex flex-col items-center gap-1 min-w-[64px]',
                isActive ? 'text-[#00BCD4]' : 'text-slate-400 hover:text-slate-600 transition-colors'
              )}
            >
              <div
                className={cn(
                  'flex items-center justify-center w-12 h-10 rounded-2xl transition-all',
                  isActive ? 'bg-[#E0F7FA]' : 'bg-transparent'
                )}
              >
                <Icon className={cn('w-5 h-5', isActive ? 'text-[#00BCD4]' : '')} />
              </div>
              <span className={cn('text-[11px] font-medium', isActive ? 'font-bold' : '')}>{label}</span>
            </Link>
          );
        })}
        
        {/* Keluar Item (No link) */}
        <div className="flex flex-col items-center gap-1 min-w-[64px] text-slate-400 hover:text-slate-600 transition-colors cursor-pointer">
          <div className="flex items-center justify-center w-12 h-10 rounded-2xl bg-transparent">
            <LogOut className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-medium">Keluar</span>
        </div>
      </nav>
    </div>
  );
}
