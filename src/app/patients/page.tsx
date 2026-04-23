'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Users,
  UserPlus,
  BedDouble,
  Activity,
  AlertTriangle,
  TrendingUp,
  RefreshCw,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { usePatientStore } from '@/store/usePatientStore';
import { useDebounce } from '@/hooks/useDebounce';

import PatientTable from '@/components/patients/PatientTable';
import PatientSearch from '@/components/patients/PatientSearch';
import Pagination from '@/components/patients/Pagination';
import Button from '@/components/ui/Button';
import { Card, CardBody } from '@/components/ui/Card';
import { SortField, RoomType } from '@/types/patient';
import { ROOMS } from '@/lib/mockData';

interface StatCardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  color: 'blue' | 'emerald' | 'amber' | 'red';
  description?: string;
  index: number;
}

const colorMap = {
  blue: {
    bg: 'bg-gradient-to-br from-[#29B6C5] to-[#4DD0E1] border-transparent text-white',
    icon: 'bg-white/20 text-white border-transparent',
    value: 'text-white',
    glow: 'shadow-[0_8px_20px_rgba(41,182,197,0.3)]',
    textMuted: 'text-white/80',
  },
  emerald: {
    bg: 'bg-white border-slate-100',
    icon: 'bg-emerald-50 text-emerald-500 border-emerald-100',
    value: 'text-slate-800',
    glow: 'shadow-[0_4px_20px_rgba(0,0,0,0.03)]',
    textMuted: 'text-slate-500',
  },
  amber: {
    bg: 'bg-white border-slate-100',
    icon: 'bg-amber-50 text-amber-500 border-amber-100',
    value: 'text-slate-800',
    glow: 'shadow-[0_4px_20px_rgba(0,0,0,0.03)]',
    textMuted: 'text-slate-500',
  },
  red: {
    bg: 'bg-white border-slate-100',
    icon: 'bg-red-50 text-red-500 border-red-100',
    value: 'text-slate-800',
    glow: 'shadow-[0_4px_20px_rgba(0,0,0,0.03)]',
    textMuted: 'text-slate-500',
  },
};

function StatCard({ label, value, icon, color, description, index }: StatCardProps) {
  const c = colorMap[color];
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
    >
      <div className={`rounded-[20px] border p-6 ${c.bg} ${c.glow} hover:-translate-y-0.5 transition-all duration-300`}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className={`text-xs font-semibold tracking-wider uppercase mb-1 ${c.textMuted || 'text-slate-500'}`}>{label}</p>
            <p className={`text-3xl font-bold tracking-tight ${c.value}`}>{value}</p>
            {description && (
              <p className={`text-xs mt-1.5 ${c.textMuted || 'text-slate-400'}`}>{description}</p>
            )}
          </div>
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm ${c.icon}`}>
            {icon}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function PatientsPage() {
  const {
    filteredPatients,
    isLoading,
    error,
    sortConfig,
    currentPage,
    pageSize,
    patients,
    loadPatients,
    setSearchQuery,
    setSortConfig,
    setCurrentPage,
  } = usePatientStore();

  // State lokal untuk input — terpisah dari store agar debounce bekerja dengan benar
  const [inputValue, setInputValue] = useState('');
  const debouncedSearch = useDebounce(inputValue, 300);

  useEffect(() => {
    if (patients.length === 0) {
      loadPatients();
    }
  }, [loadPatients, patients.length]);

  // Kirim ke store hanya setelah debounce selesai
  useEffect(() => {
    setSearchQuery(debouncedSearch);
    setCurrentPage(1);
  }, [debouncedSearch, setSearchQuery, setCurrentPage]);

  const paginatedPatients = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredPatients.slice(start, start + pageSize);
  }, [filteredPatients, currentPage, pageSize]);

  const totalPages = Math.ceil(filteredPatients.length / pageSize);

  // Stats
  const stats = useMemo(() => {
    const icuCount = patients.filter((p) => p.room === 'ICU' || p.room === 'NICU').length;
    const todayCount = patients.filter((p) => {
      const today = new Date().toISOString().split('T')[0];
      return p.admissionDate === today;
    }).length;
    const roomCounts = ROOMS.reduce<Record<RoomType, number>>(
      (acc, r) => {
        acc[r.value] = patients.filter((p) => p.room === r.value).length;
        return acc;
      },
      {} as Record<RoomType, number>
    );
    const mostOccupied = Object.entries(roomCounts).sort((a, b) => b[1] - a[1])[0];

    return { icuCount, todayCount, mostOccupied };
  }, [patients]);

  const handleSortChange = (field: SortField) => {
    setSortConfig(field);
    setCurrentPage(1);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-1.5 h-6 rounded-full bg-[#00BCD4]" />
            <span className="text-xs font-bold tracking-widest uppercase text-[#00BCD4]">
              Rawat Inap
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">
            Daftar Pasien Aktif
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Total <span className="text-slate-700 font-medium">{patients.length}</span> pasien
            terdaftar dalam sistem
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => loadPatients()}
            leftIcon={<RefreshCw className="w-4 h-4" />}
            id="btn-refresh-patients"
            aria-label="Refresh data pasien"
          >
            Refresh
          </Button>
          <Link href="/admission">
            <Button
              leftIcon={<UserPlus className="w-4 h-4" />}
              id="btn-tambah-pasien"
              size="md"
            >
              Pasien Masuk
            </Button>
          </Link>
        </div>
      </motion.div>

      {/* Stats Grid */}
      {!isLoading && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            index={0}
            label="Total Pasien"
            value={patients.length}
            icon={<Users className="w-5 h-5" />}
            color="blue"
            description="Sedang dirawat"
          />
          <StatCard
            index={1}
            label="Masuk Hari Ini"
            value={stats.todayCount}
            icon={<TrendingUp className="w-5 h-5" />}
            color="emerald"
            description={new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short' })}
          />
          <StatCard
            index={2}
            label="ICU / NICU"
            value={stats.icuCount}
            icon={<AlertTriangle className="w-5 h-5" />}
            color="red"
            description="Perawatan intensif"
          />
          <StatCard
            index={3}
            label="Ruang Terpadat"
            value={stats.mostOccupied ? stats.mostOccupied[0] : '-'}
            icon={<BedDouble className="w-5 h-5" />}
            color="amber"
            description={stats.mostOccupied ? `${stats.mostOccupied[1]} pasien` : undefined}
          />
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-red-300">{error}</p>
            <button
              onClick={() => loadPatients()}
              className="text-xs text-red-400 hover:text-red-300 underline mt-0.5"
            >
              Coba lagi
            </button>
          </div>
        </div>
      )}

      {/* Main Table Card */}
      <Card>
        <CardBody className="space-y-4 !py-5">
          {/* Search and filter row */}
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
            <div className="w-full sm:max-w-sm">
              <PatientSearch
                value={inputValue}
                onChange={(q) => setInputValue(q)}
                resultCount={filteredPatients.length}
              />
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              <span>
                {isLoading ? 'Memuat...' : `${filteredPatients.length} pasien`}
              </span>
            </div>
          </div>

          {/* Table */}
          <PatientTable
            patients={paginatedPatients}
            isLoading={isLoading}
            sortConfig={sortConfig}
            onSortChange={handleSortChange}
          />

          {/* Pagination */}
          {!isLoading && filteredPatients.length > 0 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={filteredPatients.length}
              pageSize={pageSize}
              onPageChange={setCurrentPage}
            />
          )}
        </CardBody>
      </Card>
    </div>
  );
}
