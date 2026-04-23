'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Activity, LogOut, HeartPulse, UserPlus } from 'lucide-react';
import { cn } from '@/lib/utils';

const sidebarLinks = [
  { href: '/patients', label: 'Daftar Pasien', icon: Activity },
  { href: '/admission', label: 'Pasien Masuk', icon: UserPlus },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex w-[220px] min-w-[220px] flex-shrink-0 flex-col h-full bg-gradient-to-b from-[#26C6DA] to-[#00ACC1] text-white rounded-[24px] shadow-[0_8px_32px_rgba(0,150,180,0.3)] z-20 relative transition-all duration-300">
      {/* Logo Area */}
      <div className="h-24 flex items-center px-6 pt-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-md">
            <HeartPulse className="w-6 h-6 text-[#29B6C5]" />
          </div>
          <div className="font-bold text-xl italic tracking-wide leading-tight">
            <span className="text-white">SIM</span>
            <span className="text-[#FFC107]">RS</span>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-6 flex flex-col gap-2 relative z-10 w-full px-4 overflow-hidden">
        {sidebarLinks.map(({ href, label, icon: Icon }) => {
          const isActive = pathname.startsWith(href);

          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'group flex items-center gap-3 py-3 px-4 transition-all duration-300 relative rounded-2xl',
                isActive 
                  ? 'text-[#29B6C5] font-semibold bg-white shadow-md z-20' 
                  : 'text-white/80 hover:text-white hover:bg-white/10 font-medium'
              )}
            >
              <Icon className={cn('w-5 h-5 flex-shrink-0', isActive ? 'text-[#29B6C5]' : 'text-white/80 group-hover:text-white')} />
              <span className="text-[14px]">{label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className="p-4 mb-2">
        {/* Keluar Item */}
        <div 
          className="flex items-center gap-3 py-3 px-4 text-white/80 hover:text-white hover:bg-white/10 rounded-2xl transition-all font-medium cursor-pointer"
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          <span className="text-[14px]">Keluar</span>
        </div>
      </div>
    </aside>
  );
}
