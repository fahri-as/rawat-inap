'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import {
  User,
  CreditCard,
  Stethoscope,
  Calendar,
  UserCheck,
  BedDouble,
  CheckCircle2,
  ArrowRight,
  AlertCircle,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { patientFormSchema, PatientFormSchema } from '@/lib/validators';
import { DOCTORS, ROOMS } from '@/lib/mockData';
import { usePatientStore } from '@/store/usePatientStore';
import { Patient, RoomType } from '@/types/patient';
import { generateId } from '@/lib/utils';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';

const DOCTOR_OPTIONS = DOCTORS.map((d) => ({
  value: d.id,
  label: d.name,
  description: d.specialization,
}));

const ROOM_OPTIONS = ROOMS.map((r) => ({
  value: r.value,
  label: `${r.label} – ${r.floor}`,
}));

type FormStep = 1 | 2;

interface SuccessNotifProps {
  patientName: string;
  onClose: () => void;
}

function SuccessNotif({ patientName, onClose }: SuccessNotifProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: -20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: -20 }}
      className="fixed top-6 right-6 z-50 max-w-sm w-full"
    >
      <div className="bg-emerald-600/20 backdrop-blur-xl border border-emerald-500/40 rounded-2xl p-4 shadow-2xl shadow-emerald-500/10">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-emerald-200">Pasien berhasil didaftarkan!</p>
            <p className="text-xs text-emerald-400/80 mt-0.5 truncate">{patientName} telah masuk rawat inap</p>
          </div>
          <button onClick={onClose} className="text-emerald-500 hover:text-emerald-300 transition-colors">
            ×
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function AdmissionForm() {
  const router = useRouter();
  const addPatient = usePatientStore((s) => s.addPatient);
  const [step, setStep] = useState<FormStep>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [submittedName, setSubmittedName] = useState('');

  const today = new Date().toISOString().split('T')[0];

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    formState: { errors },
    reset,
  } = useForm<PatientFormSchema>({
    resolver: zodResolver(patientFormSchema),
    mode: 'onChange',
    defaultValues: {
      admissionDate: today,
    },
  });

  const watchedName = watch('name');

  const handleNextStep = async () => {
    const step1Fields: (keyof PatientFormSchema)[] = ['name', 'nik', 'diagnosis'];
    const valid = await trigger(step1Fields);
    if (valid) setStep(2);
  };

  const onSubmit = async (data: PatientFormSchema) => {
    setIsSubmitting(true);
    
    // Simulate API delay
    await new Promise((r) => setTimeout(r, 800));

    const doctor = DOCTORS.find((d) => d.id === data.doctorId)!;
    const roomData = ROOMS.find((r) => r.value === data.room)!;

    const patient: Patient = {
      id: generateId(),
      name: data.name,
      nik: data.nik,
      diagnosis: data.diagnosis,
      admissionDate: data.admissionDate,
      doctor,
      room: data.room as RoomType,
      status: 'Aktif',
      roomNumber: `${roomData.value.charAt(0)}-${Math.floor(Math.random() * 900 + 100)}`,
    };

    addPatient(patient);
    setSubmittedName(data.name);
    setIsSubmitting(false);
    setShowSuccess(true);
    reset();
    setStep(1);

    setTimeout(() => {
      setShowSuccess(false);
      router.push('/patients');
    }, 2500);
  };

  const stepConfig = [
    { number: 1, label: 'Data Pasien', description: 'Informasi dasar' },
    { number: 2, label: 'Detail Rawat Inap', description: 'Penempatan & dokter' },
  ];

  return (
    <>
      <AnimatePresence>
        {showSuccess && (
          <SuccessNotif
            patientName={submittedName}
            onClose={() => setShowSuccess(false)}
          />
        )}
      </AnimatePresence>

      <div className="max-w-2xl mx-auto">
        {/* Step indicator */}
        <div className="flex items-center gap-0 mb-8">
          {stepConfig.map((s, idx) => (
            <div key={s.number} className="flex items-center flex-1">
              <div className="flex items-center gap-3">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                    step >= s.number
                      ? 'bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/30'
                      : 'bg-slate-800 border border-slate-700/60 text-slate-500'
                  }`}
                >
                  {step > s.number ? <CheckCircle2 className="w-5 h-5" /> : s.number}
                </div>
                <div className="hidden sm:block">
                  <div className={`text-sm font-semibold ${step >= s.number ? 'text-slate-200' : 'text-slate-500'}`}>
                    {s.label}
                  </div>
                  <div className="text-xs text-slate-500">{s.description}</div>
                </div>
              </div>
              {idx < stepConfig.length - 1 && (
                <div className="flex-1 mx-4">
                  <div className={`h-0.5 rounded-full transition-all duration-500 ${step > s.number ? 'bg-blue-500' : 'bg-slate-700/60'}`} />
                </div>
              )}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.25 }}
              >
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center">
                        <User className="w-5 h-5 text-blue-400" />
                      </div>
                      <div>
                        <h2 className="text-base font-bold text-slate-100">Data Identitas Pasien</h2>
                        <p className="text-xs text-slate-500 mt-0.5">Lengkapi informasi dasar pasien</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardBody className="space-y-5">
                    <Input
                      id="patient-name"
                      label="Nama Lengkap Pasien"
                      placeholder="Contoh: Ahmad Fauzi"
                      required
                      error={errors.name?.message}
                      leftIcon={<User className="w-4 h-4" />}
                      autoComplete="off"
                      {...register('name')}
                    />

                    <Input
                      id="patient-nik"
                      label="NIK (Nomor Induk Kependudukan)"
                      placeholder="16 digit angka"
                      required
                      maxLength={16}
                      error={errors.nik?.message}
                      leftIcon={<CreditCard className="w-4 h-4" />}
                      hint="NIK terdiri dari 16 digit angka sesuai KTP"
                      inputMode="numeric"
                      autoComplete="off"
                      {...register('nik')}
                    />

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="patient-diagnosis" className="text-sm font-medium text-slate-300 tracking-wide">
                        Diagnosa Masuk <span className="text-red-400 ml-1">*</span>
                      </label>
                      <div className="relative">
                        <Stethoscope className="absolute left-3 top-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
                        <textarea
                          id="patient-diagnosis"
                          rows={3}
                          placeholder="Masukkan diagnosa awal pasien..."
                          className={`w-full pl-10 pr-4 py-3 text-sm text-slate-100 rounded-xl border bg-slate-800/60 backdrop-blur-sm placeholder:text-slate-500 transition-all duration-200 focus:outline-none focus:ring-2 resize-none ${
                            errors.diagnosis
                              ? 'border-red-500/60 focus:ring-red-500/40'
                              : 'border-slate-700/60 hover:border-slate-600/80 focus:ring-blue-500/60 focus:border-blue-500/60'
                          }`}
                          {...register('diagnosis')}
                        />
                      </div>
                      {errors.diagnosis && (
                        <p className="text-xs text-red-400 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                          {errors.diagnosis.message}
                        </p>
                      )}
                    </div>

                    <div className="flex justify-end pt-2">
                      <Button
                        type="button"
                        onClick={handleNextStep}
                        rightIcon={<ArrowRight className="w-4 h-4" />}
                        id="btn-next-step"
                        size="lg"
                      >
                        Lanjutkan
                      </Button>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>
            ) : (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
              >
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center">
                        <BedDouble className="w-5 h-5 text-emerald-400" />
                      </div>
                      <div>
                        <h2 className="text-base font-bold text-slate-100">Detail Rawat Inap</h2>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {watchedName && <span className="text-blue-400">{watchedName}</span>} — Penempatan & dokter
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardBody className="space-y-5">
                    <Input
                      id="admission-date"
                      label="Tanggal Masuk"
                      type="date"
                      required
                      max={today}
                      error={errors.admissionDate?.message}
                      leftIcon={<Calendar className="w-4 h-4" />}
                      {...register('admissionDate')}
                    />

                    <Select
                      id="doctor-select"
                      label="Dokter Penanggung Jawab"
                      placeholder="-- Pilih dokter --"
                      required
                      options={DOCTOR_OPTIONS}
                      error={errors.doctorId?.message}
                      {...register('doctorId')}
                    />

                    <Select
                      id="room-select"
                      label="Ruangan"
                      placeholder="-- Pilih ruangan --"
                      required
                      options={ROOM_OPTIONS}
                      error={errors.room?.message}
                      {...register('room')}
                    />

                    {/* Room info */}
                    <div className="rounded-xl bg-blue-500/5 border border-blue-500/20 p-4">
                      <div className="flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                        <div className="text-xs text-slate-400 leading-relaxed">
                          <span className="text-blue-300 font-medium">Informasi:</span> Nomor kamar akan ditetapkan
                          secara otomatis oleh sistem berdasarkan ketersediaan ruangan yang dipilih.
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-2">
                      <Button
                        type="button"
                        variant="ghost"
                        onClick={() => setStep(1)}
                        id="btn-back-step"
                      >
                        ← Kembali
                      </Button>
                      <Button
                        type="submit"
                        isLoading={isSubmitting}
                        id="btn-submit-admission"
                        size="lg"
                        leftIcon={<UserCheck className="w-4 h-4" />}
                        variant="success"
                      >
                        {isSubmitting ? 'Mendaftarkan...' : 'Daftarkan Pasien'}
                      </Button>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </div>
    </>
  );
}
