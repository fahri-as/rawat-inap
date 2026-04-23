'use client';

import { Bell } from 'lucide-react';

export default function Topbar() {
  return (
    <div className="absolute top-4 right-4 sm:top-6 sm:right-8 z-50 flex items-center gap-2 sm:gap-4 pointer-events-auto">
      {/* Notification Bell */}
      <button className="relative w-11 h-11 rounded-full bg-white shadow-[0_4px_12px_rgba(0,188,212,0.15)] border border-slate-100 flex items-center justify-center text-[#00BCD4] hover:bg-[#E0F7FA] transition-colors focus:outline-none">
        <Bell className="w-5 h-5 fill-current" />
        <span className="absolute top-2.5 right-3 w-2 h-2 rounded-full bg-[#FFC107] border-2 border-white" />
      </button>

      {/* User Avatar */}
      <div className="w-11 h-11 rounded-full bg-[#00BCD4] flex items-center justify-center shadow-[0_4px_12px_rgba(0,188,212,0.25)] cursor-pointer hover:opacity-90 transition-opacity">
        <span className="text-white font-bold text-lg">F</span>
      </div>
    </div>
  );
}
