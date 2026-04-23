'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Activity, ClipboardList, UserPlus, Heart, Bell } from 'lucide-react';
import { cn } from '@/lib/utils';

const navLinks = [
  {
    href: '/patients',
    label: 'Daftar Pasien',
    icon: ClipboardList,
    description: 'Pasien Aktif',
  },
  {
    href: '/admission',
    label: 'Pasien Masuk',
    icon: UserPlus,
    description: 'Formulir Rawat Inap',
  },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-700/60 bg-slate-900/80 backdrop-blur-xl shadow-xl shadow-black/20">
      {/* Top gradient line */}
      <div className="h-0.5 w-full bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/patients" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/30 group-hover:shadow-blue-500/50 transition-all duration-300">
                <Heart className="w-4.5 h-4.5 text-white fill-white" size={18} />
              </div>
              <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-slate-900 animate-pulse" />
            </div>
            <div className="hidden sm:block">
              <div className="text-sm font-bold text-slate-100 leading-tight">
                SIMRS <span className="text-blue-400">Rawat Inap</span>
              </div>
              <div className="text-[10px] text-slate-500 leading-tight tracking-wider">
                SISTEM INFORMASI MANAJEMEN RUMAH SAKIT
              </div>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-1" aria-label="Main navigation">
            {navLinks.map(({ href, label, icon: Icon }) => {
              const isActive = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    'flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200',
                    isActive
                      ? 'bg-blue-600/20 text-blue-300 border border-blue-500/30 shadow-sm shadow-blue-500/10'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  )}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span className="hidden sm:inline">{label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right section */}
          <div className="flex items-center gap-3">
            <button
              className="relative w-9 h-9 rounded-xl bg-slate-800/60 border border-slate-700/60 hover:border-slate-600/80 flex items-center justify-center text-slate-400 hover:text-slate-200 transition-all duration-200"
              aria-label="Notifikasi"
              id="btn-notifikasi"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 border border-slate-900" />
            </button>

            <div className="hidden sm:flex items-center gap-2.5 pl-3 border-l border-slate-700/60">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-600 to-purple-500 flex items-center justify-center shadow-md">
                <span className="text-xs font-bold text-white">F</span>
              </div>
              <div>
                <div className="text-xs font-semibold text-slate-200 leading-tight">Fahri</div>
                <div className="text-[10px] text-slate-500 leading-tight flex items-center gap-1">
                  <Activity className="w-2.5 h-2.5 text-emerald-400" />
                  Admin SIMRS
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
