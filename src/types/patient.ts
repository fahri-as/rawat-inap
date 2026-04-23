export type RoomType = 'VIP' | 'Kelas I' | 'Kelas II' | 'Kelas III' | 'ICU' | 'NICU';

export type PatientStatus = 'Aktif' | 'Dipulangkan' | 'Dirujuk';

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
}

export interface Patient {
  id: string;
  name: string;
  nik: string;
  diagnosis: string;
  admissionDate: string; // ISO date string
  doctor: Doctor;
  room: RoomType;
  status: PatientStatus;
  roomNumber: string;
}

export interface PatientFormData {
  name: string;
  nik: string;
  diagnosis: string;
  admissionDate: string;
  doctorId: string;
  room: RoomType;
}

export type SortField = 'name' | 'admissionDate';
export type SortOrder = 'asc' | 'desc';

export interface SortConfig {
  field: SortField;
  order: SortOrder;
}

export interface PaginationConfig {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalItems: number;
}
