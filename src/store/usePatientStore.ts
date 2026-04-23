import { create } from 'zustand';
import { Patient, SortConfig, SortField, SortOrder } from '@/types/patient';
import { fetchMockPatients } from '@/lib/mockData';

interface PatientState {
  patients: Patient[];
  filteredPatients: Patient[];
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  sortConfig: SortConfig;
  currentPage: number;
  pageSize: number;

  // Actions
  loadPatients: () => Promise<void>;
  addPatient: (patient: Patient) => void;
  setSearchQuery: (query: string) => void;
  setSortConfig: (field: SortField) => void;
  setCurrentPage: (page: number) => void;
  applyFilters: () => void;
}

const applySort = (patients: Patient[], sort: SortConfig): Patient[] => {
  return [...patients].sort((a, b) => {
    let comparison = 0;
    if (sort.field === 'name') {
      comparison = a.name.localeCompare(b.name, 'id', { sensitivity: 'base' });
    } else if (sort.field === 'admissionDate') {
      comparison = new Date(a.admissionDate).getTime() - new Date(b.admissionDate).getTime();
    }
    return sort.order === 'asc' ? comparison : -comparison;
  });
};

const applySearch = (patients: Patient[], query: string): Patient[] => {
  if (!query.trim()) return patients;
  const lq = query.toLowerCase().trim();
  return patients.filter(
    (p) =>
      p.name.toLowerCase().includes(lq) ||
      p.nik.includes(lq)
  );
};

export const usePatientStore = create<PatientState>((set, get) => ({
  patients: [],
  filteredPatients: [],
  isLoading: false,
  error: null,
  searchQuery: '',
  sortConfig: { field: 'admissionDate', order: 'desc' },
  currentPage: 1,
  pageSize: 8,

  loadPatients: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await fetchMockPatients();
      const sorted = applySort(data, get().sortConfig);
      set({ patients: data, filteredPatients: sorted, isLoading: false });
    } catch {
      set({ error: 'Gagal memuat data pasien', isLoading: false });
    }
  },

  addPatient: (patient: Patient) => {
    const { patients, sortConfig, searchQuery } = get();
    const updated = [patient, ...patients];
    const searched = applySearch(updated, searchQuery);
    const sorted = applySort(searched, sortConfig);
    set({ patients: updated, filteredPatients: sorted, currentPage: 1 });
  },

  setSearchQuery: (query: string) => {
    const { patients, sortConfig } = get();
    const searched = applySearch(patients, query);
    const sorted = applySort(searched, sortConfig);
    set({ searchQuery: query, filteredPatients: sorted, currentPage: 1 });
  },

  setSortConfig: (field: SortField) => {
    const { sortConfig, filteredPatients } = get();
    const newOrder: SortOrder =
      sortConfig.field === field && sortConfig.order === 'asc' ? 'desc' : 'asc';
    const newSort: SortConfig = { field, order: newOrder };
    const sorted = applySort(filteredPatients, newSort);
    set({ sortConfig: newSort, filteredPatients: sorted });
  },

  setCurrentPage: (page: number) => {
    set({ currentPage: page });
  },

  applyFilters: () => {
    const { patients, searchQuery, sortConfig } = get();
    const searched = applySearch(patients, searchQuery);
    const sorted = applySort(searched, sortConfig);
    set({ filteredPatients: sorted });
  },
}));
