import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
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
    <html lang="id" className="dark">
      <body className="bg-[#0a0f1e] text-slate-100 antialiased">
        <div className="bg-mesh min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1">
            <PageTransition>
              {children}
            </PageTransition>
          </main>
          <footer className="border-t border-slate-800/60 py-4 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <p className="text-xs text-slate-600 text-center">
                SIMRS Rawat Inap &copy; {new Date().getFullYear()} — Dibuat dengan ❤ oleh{' '}
                <span className="text-slate-500 font-medium">Fahri</span>
              </p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
