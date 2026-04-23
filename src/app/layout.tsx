import type { Metadata } from 'next';
import './globals.css';
import Sidebar from '@/components/layout/Sidebar';
import Topbar from '@/components/layout/Topbar';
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
      <body className="bg-[#F7FAFC] text-slate-800 antialiased overflow-hidden">
        <div className="flex h-screen w-full">
          {/* Left Sidebar */}
          <Sidebar />

          {/* Main Content Area */}
          <div className="flex-1 flex flex-col h-screen overflow-hidden bg-[#F7FAFC]">
            {/* Topbar */}
            <Topbar />

            {/* Scrollable Page Content */}
            <main className="flex-1 overflow-x-hidden overflow-y-auto bg-transparent relative z-0">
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
        </div>
      </body>
    </html>
  );
}
