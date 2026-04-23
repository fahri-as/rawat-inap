'use client';

import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  User,
  Calendar,
  Stethoscope,
  BedDouble,
  Hash,
  Clock,
  Eye,
} from 'lucide-react';
import { Patient, SortConfig, SortField } from '@/types/patient';
import { Badge, getRoomBadgeVariant, getStatusBadgeVariant } from '@/components/ui/Badge';
import { formatDateShort, calculateHospitalDays, maskNIK } from '@/lib/utils';
import EmptyState from '@/components/ui/EmptyState';
import Spinner from '@/components/ui/Spinner';
import { cn } from '@/lib/utils';
import { useState } from 'react';

interface PatientTableProps {
  patients: Patient[];
  isLoading: boolean;
  sortConfig: SortConfig;
  onSortChange: (field: SortField) => void;
}

interface SortButtonProps {
  field: SortField;
  label: string;
  icon: React.ReactNode;
  sortConfig: SortConfig;
  onSort: (field: SortField) => void;
}

function SortButton({ field, label, icon, sortConfig, onSort }: SortButtonProps) {
  const isActive = sortConfig.field === field;
  return (
    <button
      onClick={() => onSort(field)}
      className={cn(
        'group flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase transition-all duration-200',
        isActive ? 'text-blue-400' : 'text-slate-500 hover:text-slate-300'
      )}
      aria-label={`Sort by ${label}`}
      id={`sort-by-${field}`}
    >
      {icon}
      {label}
      <span className="ml-0.5">
        {isActive ? (
          sortConfig.order === 'asc' ? (
            <ArrowUp className="w-3.5 h-3.5 text-blue-400" />
          ) : (
            <ArrowDown className="w-3.5 h-3.5 text-blue-400" />
          )
        ) : (
          <ArrowUpDown className="w-3.5 h-3.5 opacity-0 group-hover:opacity-60 transition-opacity" />
        )}
      </span>
    </button>
  );
}

function SkeletonRow() {
  return (
    <tr className="border-b border-slate-700/40">
      {[...Array(7)].map((_, i) => (
        <td key={i} className="px-4 py-4">
          <div className="h-4 bg-slate-700/60 rounded-lg animate-pulse" style={{ width: `${60 + Math.random() * 30}%` }} />
        </td>
      ))}
    </tr>
  );
}

export default function PatientTable({
  patients,
  isLoading,
  sortConfig,
  onSortChange,
}: PatientTableProps) {
  const [expandedRow, setExpandedRow] = useState<string | null>(null);

  if (isLoading) {
    return (
      <div className="w-full">
        <div className="flex items-center justify-center py-6 gap-3 text-slate-400 mb-2">
          <Spinner size="sm" />
          <span className="text-sm">Memuat data pasien...</span>
        </div>
        <div className="overflow-x-auto rounded-xl border border-slate-700/60">
          <table className="w-full min-w-[800px]">
            <thead>
              <tr className="border-b border-slate-700/60 bg-slate-800/60">
                {['No', 'Nama Pasien', 'NIK', 'Diagnosa', 'Tgl Masuk', 'Dokter', 'Ruangan', 'Status'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left">
                    <div className="h-3 bg-slate-700/60 rounded animate-pulse w-16" />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[...Array(5)].map((_, i) => <SkeletonRow key={i} />)}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (patients.length === 0) {
    return (
      <EmptyState
        title="Tidak ada pasien ditemukan"
        description="Belum ada pasien yang terdaftar atau tidak ada yang cocok dengan pencarian Anda. Coba ubah kata kunci atau tambahkan pasien baru."
        icon={<User className="w-9 h-9 text-slate-500" />}
      />
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-700/60 shadow-inner">
      <table className="w-full min-w-[900px]" role="table" aria-label="Tabel daftar pasien aktif">
        <thead>
          <tr className="border-b border-slate-700/60 bg-slate-800/80">
            <th className="px-4 py-3 text-left w-12">
              <span className="text-xs font-semibold tracking-wider uppercase text-slate-500">No</span>
            </th>
            <th className="px-4 py-3 text-left">
              <SortButton
                field="name"
                label="Nama Pasien"
                icon={<User className="w-3.5 h-3.5" />}
                sortConfig={sortConfig}
                onSort={onSortChange}
              />
            </th>
            <th className="px-4 py-3 text-left">
              <span className="flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-slate-500">
                <Hash className="w-3.5 h-3.5" />
                NIK
              </span>
            </th>
            <th className="px-4 py-3 text-left">
              <span className="flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-slate-500">
                <Stethoscope className="w-3.5 h-3.5" />
                Diagnosa
              </span>
            </th>
            <th className="px-4 py-3 text-left">
              <SortButton
                field="admissionDate"
                label="Tgl Masuk"
                icon={<Calendar className="w-3.5 h-3.5" />}
                sortConfig={sortConfig}
                onSort={onSortChange}
              />
            </th>
            <th className="px-4 py-3 text-left">
              <span className="flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-slate-500">
                Dokter
              </span>
            </th>
            <th className="px-4 py-3 text-left">
              <span className="flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-slate-500">
                <BedDouble className="w-3.5 h-3.5" />
                Ruangan
              </span>
            </th>
            <th className="px-4 py-3 text-left">
              <span className="text-xs font-semibold tracking-wider uppercase text-slate-500">Status</span>
            </th>
          </tr>
        </thead>
        <tbody>
          <AnimatePresence initial={false}>
            {patients.map((patient, index) => {
              const isExpanded = expandedRow === patient.id;
              const days = calculateHospitalDays(patient.admissionDate);

              return (
                <motion.tr
                  key={patient.id}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, delay: index * 0.03 }}
                  className={cn(
                    'border-b border-slate-700/30 group cursor-pointer transition-colors duration-150',
                    isExpanded
                      ? 'bg-blue-600/8'
                      : 'hover:bg-slate-700/30'
                  )}
                  onClick={() => setExpandedRow(isExpanded ? null : patient.id)}
                  role="row"
                  aria-expanded={isExpanded}
                >
                  <td className="px-4 py-3.5 text-sm text-slate-500 tabular-nums">{index + 1}</td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-600/30 to-cyan-600/30 border border-blue-500/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-bold text-blue-300">
                          {patient.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-slate-100 group-hover:text-blue-300 transition-colors">
                          {patient.name}
                        </div>
                        <div className="flex items-center gap-1 text-xs text-slate-500 mt-0.5">
                          <Clock className="w-3 h-3" />
                          {days} hari
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <code className="text-xs font-mono text-slate-400 bg-slate-800/60 px-2 py-0.5 rounded-lg">
                      {maskNIK(patient.nik)}
                    </code>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="text-sm text-slate-300 max-w-[200px] truncate" title={patient.diagnosis}>
                      {patient.diagnosis}
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="text-sm text-slate-300">{formatDateShort(patient.admissionDate)}</div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="text-sm text-slate-300 max-w-[160px] truncate" title={patient.doctor.name}>
                      {patient.doctor.name}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">{patient.doctor.specialization}</div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex flex-col gap-1">
                      <Badge variant={getRoomBadgeVariant(patient.room)} dot>
                        {patient.room}
                      </Badge>
                      <span className="text-xs text-slate-500 pl-1">{patient.roomNumber}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      <Badge variant={getStatusBadgeVariant(patient.status)} dot>
                        {patient.status}
                      </Badge>
                      <Eye className="w-3.5 h-3.5 text-slate-600 group-hover:text-slate-400 transition-colors flex-shrink-0" />
                    </div>
                  </td>
                </motion.tr>
              );
            })}
          </AnimatePresence>
        </tbody>
      </table>
    </div>
  );
}
