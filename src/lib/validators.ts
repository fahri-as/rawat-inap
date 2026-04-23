import { z } from 'zod';
import { ROOMS } from './mockData';

const roomValues = ROOMS.map((r) => r.value) as [string, ...string[]];

export const patientFormSchema = z.object({
  name: z
    .string()
    .min(3, 'Nama minimal 3 karakter')
    .max(100, 'Nama maksimal 100 karakter')
    .regex(/^[a-zA-Z\s.,''-]+$/, 'Nama hanya boleh mengandung huruf dan karakter umum'),

  nik: z
    .string()
    .length(16, 'NIK harus tepat 16 digit')
    .regex(/^\d{16}$/, 'NIK harus berupa 16 angka'),

  diagnosis: z
    .string()
    .min(5, 'Diagnosa minimal 5 karakter')
    .max(300, 'Diagnosa maksimal 300 karakter'),

  admissionDate: z
    .string()
    .min(1, 'Tanggal masuk wajib diisi')
    .refine((val) => {
      const date = new Date(val);
      return !isNaN(date.getTime());
    }, 'Format tanggal tidak valid')
    .refine((val) => {
      const date = new Date(val);
      const today = new Date();
      today.setHours(23, 59, 59, 999);
      return date <= today;
    }, 'Tanggal masuk tidak boleh di masa depan'),

  doctorId: z.string().min(1, 'Dokter penanggung jawab wajib dipilih'),

  room: z.enum(roomValues as [string, ...string[]]).refine(
    (val) => roomValues.includes(val),
    'Ruangan tidak valid'
  ),
});

export type PatientFormSchema = z.infer<typeof patientFormSchema>;
