'use client';

import { Search, X } from 'lucide-react';
import Input from '@/components/ui/Input';
import { cn } from '@/lib/utils';

interface PatientSearchProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
  resultCount?: number;
}

export default function PatientSearch({
  value,
  onChange,
  className,
  resultCount,
}: PatientSearchProps) {
  return (
    <div className={cn('flex flex-col gap-1', className)}>
      <div className="relative">
        <Input
          id="search-patients"
          type="text"
          placeholder="Cari berdasarkan nama atau NIK..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          leftIcon={<Search className="w-4 h-4" />}
          rightIcon={
            value ? (
              <button
                onClick={() => onChange('')}
                className="text-slate-400 hover:text-slate-600 transition-colors"
                aria-label="Hapus pencarian"
              >
                <X className="w-4 h-4" />
              </button>
            ) : undefined
          }
          aria-label="Cari pasien"
        />
      </div>
      {value && resultCount !== undefined && (
        <p className="text-xs text-slate-500 pl-1">
          Ditemukan{' '}
          <span className="text-[#00BCD4] font-semibold">{resultCount}</span> hasil
          untuk{' '}
          <span className="text-slate-800 italic font-medium">&quot;{value}&quot;</span>
        </p>
      )}
    </div>
  );
}
