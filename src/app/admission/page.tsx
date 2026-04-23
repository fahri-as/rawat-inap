import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ClipboardPlus } from 'lucide-react';
import AdmissionForm from '@/components/admission/AdmissionForm';

export const metadata: Metadata = {
  title: 'Formulir Pasien Masuk',
  description: 'Daftarkan pasien baru ke dalam sistem rawat inap',
};

export default function AdmissionPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        {/* <Link
          href="/patients"
          className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800 transition-colors mb-4 group font-medium"
          id="link-back-to-patients"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          Kembali ke Daftar Pasien
        </Link> */}

        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-600/30 to-emerald-500/20 border border-emerald-500/30 flex items-center justify-center shadow-lg shadow-emerald-500/10 flex-shrink-0">
            <ClipboardPlus className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <div className="w-1 h-5 rounded-full bg-gradient-to-b from-emerald-400 to-cyan-400" />
              <span className="text-xs font-semibold tracking-widest uppercase text-emerald-400">
                Rawat Inap
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">
              Formulir Pasien Masuk
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Lengkapi semua data untuk mendaftarkan pasien ke sistem rawat inap
            </p>
          </div>
        </div>
      </div>

      {/* Tips */}
      <div className="max-w-2xl mx-auto mb-6">
        <div className="rounded-xl bg-[#F0FDFA] border border-emerald-100 p-4 shadow-sm">
          <p className="text-xs text-slate-600 leading-relaxed">
            <span className="text-emerald-600 font-semibold">💡 Petunjuk:</span> Isi formulir secara bertahap.
            Langkah pertama mencakup data identitas pasien, langkah kedua mencakup penempatan ruangan dan
            dokter penanggung jawab. Semua field dengan tanda{' '}
            <span className="text-red-500 font-bold">*</span> wajib diisi.
          </p>
        </div>
      </div>

      <AdmissionForm />
    </div>
  );
}
