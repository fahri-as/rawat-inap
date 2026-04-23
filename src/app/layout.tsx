import type { Metadata } from 'next';
import './globals.css';
import Sidebar from '@/components/layout/Sidebar';
import Topbar from '@/components/layout/Topbar';
import MobileNav from '@/components/layout/MobileNav';
import PageTransition from '@/components/layout/PageTransition';

export const metadata: Metadata = {
  title: {
    default: 'SIMRS Rawat Inap — Sistem Informasi Manajemen Rumah Sakit',
    template: '%s | SIMRS Rawat Inap',
  },
  description:
    'Modul Rawat Inap — Kelola pendaftaran pasien masuk, daftar pasien aktif, dan informasi rawat inap secara efisien.',
  keywords: ['SIMRS', 'rawat inap', 'rumah sakit', 'manajemen pasien'],
  authors: [{ name: 'Fahri', url: 'https://github.com/fahri' }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="bg-[#29B6C5] text-slate-800 antialiased overflow-hidden">
        <div className="flex h-screen w-full bg-gradient-to-br from-[#29B6C5] to-[#4DD0E1] p-2 md:p-4 box-border relative">
          {/* Left Sidebar */}
          <Sidebar />

          {/* Main Content Area */}
          <div className="flex-1 flex flex-col bg-[#F8FFFE] rounded-[20px] md:rounded-[24px] ml-0 md:ml-3 overflow-hidden shadow-sm relative">
            <Topbar />

            {/* Scrollable Page Content */}
            <main className="flex-1 overflow-x-hidden overflow-y-auto bg-transparent relative z-0 pb-24 md:pb-0">
              <PageTransition>
                {children}
              </PageTransition>
              
              <footer className="py-6 mt-auto">
                <div className="max-w-7xl mx-auto px-8">
                  <p className="text-xs text-slate-400 text-center">
                    SIMRS Rawat Inap &copy; {new Date().getFullYear()} — Dibuat dengan ❤ oleh{' '}
                    <span className="text-teal-600 font-medium">Fahri</span>
                  </p>
                </div>
              </footer>
            </main>
          </div>

          <MobileNav />
        </div>
      </body>
    </html>
  );
}
