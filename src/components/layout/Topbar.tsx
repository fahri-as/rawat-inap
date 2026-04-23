'use client';

import { Bell } from 'lucide-react';

export default function Topbar() {
  return (
    <header className="h-24 px-8 flex items-center justify-between bg-transparent sticky top-0 z-40">
      {/* Empty div for spacing if we don't have tabs on the left */}
      <div className="flex-1"></div>

      {/* Right side interactions */}
        <div className="flex items-center gap-4">
          {/* Notification Bell */}
          <button className="relative w-11 h-11 rounded-full bg-white shadow-sm border border-slate-100 flex items-center justify-center text-[#00BCD4] hover:bg-[#E0F7FA] transition-colors focus:outline-none">
            <Bell className="w-5 h-5 fill-current" />
            <span className="absolute top-2.5 right-3 w-2 h-2 rounded-full bg-[#FFC107] border-2 border-white" />
          </button>

          {/* User Avatar */}
          <div className="w-11 h-11 rounded-full bg-[#00BCD4] flex items-center justify-center shadow-lg shadow-[#00BCD4]/20 cursor-pointer hover:opacity-90 transition-opacity">
            <span className="text-white font-bold text-lg">F</span>
          </div>
        </div>
    </header>
  );
}
