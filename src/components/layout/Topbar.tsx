'use client';

import { usePathname } from 'next/navigation';
import { Search, Bell } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import Input from '@/components/ui/Input';

const topTabs = [
  { href: '/patients', label: 'Rawat Inap' },
  { href: '/outpatient', label: 'Rawat Jalan' },
  { href: '/igd', label: 'IGD' },
  { href: '/pharmacy', label: 'Apotek' },
];

export default function Topbar() {
  const pathname = usePathname();

  return (
    <header className="h-24 px-8 flex items-center justify-between bg-white/70 backdrop-blur-md sticky top-0 z-40 border-b border-slate-100">
      {/* Tabs Menu */}
      <nav className="flex items-center gap-8 h-full pt-4">
        {topTabs.map((tab) => {
          // Identify if active (we use '/patients' and '/admission' as part of Rawat Inap)
          const isActive = tab.href === '/patients' 
            ? (pathname.startsWith('/patients') || pathname.startsWith('/admission'))
            : pathname.startsWith(tab.href);

          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                'relative h-full flex items-center text-[15px] font-medium transition-colors',
                isActive ? 'text-slate-800' : 'text-slate-400 hover:text-slate-600'
              )}
            >
              {tab.label}
              {isActive && (
                <div className="absolute bottom-0 left-0 w-full h-1 bg-[#00BCD4] rounded-t-full" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Right side interactions */}
      <div className="flex items-center gap-6">
        {/* Rounded Pill Search */}
        <div className="relative w-64 hidden sm:block">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="w-4 h-4 text-[#00BCD4]" />
          </div>
          <input
            type="text"
            placeholder="Cari..."
            className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border-none rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#00BCD4]/30 text-slate-700 placeholder-slate-400 transition-all font-medium"
          />
        </div>

        <div className="flex items-center gap-4">
          {/* Notification Bell */}
          <button className="relative w-11 h-11 rounded-full bg-[#E0F7FA] flex items-center justify-center text-[#00BCD4] hover:bg-[#B2EBF2] transition-colors focus:outline-none">
            <Bell className="w-5 h-5 fill-current" />
            <span className="absolute top-2.5 right-3 w-2 h-2 rounded-full bg-[#FFC107] border-2 border-[#E0F7FA]" />
          </button>

          {/* User Avatar */}
          <div className="w-11 h-11 rounded-full bg-[#00BCD4] flex items-center justify-center shadow-lg shadow-[#00BCD4]/20 cursor-pointer hover:opacity-90 transition-opacity">
            <span className="text-white font-bold text-lg">F</span>
          </div>
        </div>
      </div>
    </header>
  );
}
