export type Clinic = {
  id: string;
  name: string;
  province: string;
  municipality: string;
  license: string;
  phone: string;
  email: string;
  address: string;
  logo?: string;
};

export type Patient = {
  id: string;
  name: string;
  phone: string;
  clinicId: string;
  createdAt: number;
};

export type ExamStatus = 'pending' | 'in-progress' | 'finished' | 'sent-to-doctor';

export type Exam = {
  id: string;
  patientId: string;
  clinicId: string;
  type: string;
  status: ExamStatus;
  createdAt: number;
  updatedAt: number;
};

export type Medication = {
  name: string;
  dosage: string;
  frequency: string; // e.g., "8h"
  duration: string; // e.g., "7 dias"
  startDate: number;
};

export type Prescription = {
  id: string;
  patientId: string;
  doctorId: string;
  clinicId: string;
  medications: Medication[];
  notes?: string;
  createdAt: number;
};

export type SMSLog = {
  id: string;
  phone: string;
  message: string;
  type: 'exam' | 'prescription' | 'reminder';
  timestamp: number;
};
