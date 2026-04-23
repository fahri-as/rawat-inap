'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Activity, CalendarDays, LayoutGrid, ShoppingBag, LogOut, HeartPulse } from 'lucide-react';
import { cn } from '@/lib/utils';

const sidebarLinks = [
  { href: '/dashboard', label: 'Beranda', icon: Home },
  { href: '/patients', label: 'Rawat Inap', icon: Activity },
  { href: '/schedule', label: 'Jadwal', icon: CalendarDays },
  { href: '/reports', label: 'Laporan', icon: LayoutGrid },
  { href: '/pharmacy', label: 'Apotek', icon: ShoppingBag },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-[240px] flex-shrink-0 flex flex-col h-full bg-teal-gradient text-white rounded-tr-3xl rounded-br-3xl shadow-[4px_0_24px_rgba(41,182,197,0.3)] z-20 relative transition-all duration-300">
      {/* Logo Area */}
      <div className="h-24 flex items-center px-8">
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
      <nav className="flex-1 py-8 flex flex-col gap-2 relative z-10 w-full pl-6 overflow-hidden">
        {sidebarLinks.map(({ href, label, icon: Icon }) => {
          // For this specific design request, we treat '/patients' and '/admission' as "Rawat Inap" active state
          const isActive = pathname.startsWith(href) || (href === '/patients' && pathname === '/admission');

          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'group flex items-center gap-4 py-3.5 px-5 transition-all duration-300 relative',
                isActive 
                  ? 'text-[#29B6C5] font-semibold bg-white rounded-l-full shadow-[-4px_4px_15px_rgba(0,0,0,0.05)] w-[calc(100%+16px)] z-20' 
                  : 'text-white/80 hover:text-white hover:bg-white/10 rounded-l-full font-medium'
              )}
            >
              <Icon className={cn('w-5 h-5 flex-shrink-0', isActive ? 'text-[#29B6C5]' : 'text-white/80 group-hover:text-white')} />
              <span className="text-[15px]">{label}</span>
              
              {isActive && (
                <>
                  {/* Top curve for the active pill effect */}
                  <div className="absolute -top-4 right-4 w-4 h-4 bg-transparent rounded-br-full shadow-[8px_8px_0_0_#ffffff]" />
                  {/* Bottom curve for the active pill effect */}
                  <div className="absolute -bottom-4 right-4 w-4 h-4 bg-transparent rounded-tr-full shadow-[8px_-8px_0_0_#ffffff]" />
                </>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className="p-6 mb-4">
        <Link 
          href="/logout"
          className="flex items-center gap-4 py-3 px-5 text-white/80 hover:text-white hover:bg-white/10 rounded-xl transition-all font-medium"
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          <span className="text-[15px]">Keluar</span>
        </Link>
      </div>
    </aside>
  );
}
