import { Clinic, Exam, Prescription, Patient, SMSLog } from '../types';

const STORAGE_KEYS = {
  CLINICS: 'kwikmed_clinics',
  EXAMS: 'kwikmed_exams',
  PRESCRIPTIONS: 'kwikmed_prescriptions',
  PATIENTS: 'kwikmed_patients',
  SMS_LOGS: 'kwikmed_sms_logs',
};

export const storageService = {
  // Clinics
  getClinics: (): Clinic[] => {
    const data = localStorage.getItem(STORAGE_KEYS.CLINICS);
    return data ? JSON.parse(data) : [];
  },
  saveClinic: (clinic: Clinic) => {
    const clinics = storageService.getClinics();
    clinics.push(clinic);
    localStorage.setItem(STORAGE_KEYS.CLINICS, JSON.stringify(clinics));
  },

  // Patients
  getPatients: (): Patient[] => {
    const data = localStorage.getItem(STORAGE_KEYS.PATIENTS);
    return data ? JSON.parse(data) : [];
  },
  savePatient: (patient: Patient) => {
    const patients = storageService.getPatients();
    patients.push(patient);
    localStorage.setItem(STORAGE_KEYS.PATIENTS, JSON.stringify(patients));
    return patient;
  },
  findOrCreatePatient: (name: string, phone: string, clinicId: string): Patient => {
    const patients = storageService.getPatients();
    const existing = patients.find(p => p.phone === phone);
    if (existing) return existing;
    
    const newPatient: Patient = {
      id: `P-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      name,
      phone,
      clinicId,
      createdAt: Date.now(),
    };
    return storageService.savePatient(newPatient);
  },

  // Exams
  getExams: (): Exam[] => {
    const data = localStorage.getItem(STORAGE_KEYS.EXAMS);
    return data ? JSON.parse(data) : [];
  },
  saveExam: (exam: Exam) => {
    const exams = storageService.getExams();
    exams.push(exam);
    localStorage.setItem(STORAGE_KEYS.EXAMS, JSON.stringify(exams));
    
    // Log SMS
    storageService.saveSMSLog({
      id: `SMS-${Math.random().toString(36).substr(2, 5).toUpperCase()}`,
      phone: 'Paciente', // In real app we'd get phone from patientId
      message: `KwikMed: Novo exame ${exam.id} (${exam.type}) registado.`,
      type: 'exam',
      timestamp: Date.now(),
    });
  },
  updateExamStatus: (id: string, status: Exam['status']) => {
    const exams = storageService.getExams();
    const index = exams.findIndex(e => e.id === id);
    if (index !== -1) {
      exams[index].status = status;
      exams[index].updatedAt = Date.now();
      localStorage.setItem(STORAGE_KEYS.EXAMS, JSON.stringify(exams));
      
      // Log SMS
      storageService.saveSMSLog({
        id: `SMS-${Math.random().toString(36).substr(2, 5).toUpperCase()}`,
        phone: 'Paciente',
        message: `KwikMed: O estado do seu exame ${id} foi alterado para: ${status}.`,
        type: 'exam',
        timestamp: Date.now(),
      });
    }
  },

  // Prescriptions
  getPrescriptions: (): Prescription[] => {
    const data = localStorage.getItem(STORAGE_KEYS.PRESCRIPTIONS);
    return data ? JSON.parse(data) : [];
  },
  savePrescription: (prescription: Prescription) => {
    const prescriptions = storageService.getPrescriptions();
    prescriptions.push(prescription);
    localStorage.setItem(STORAGE_KEYS.PRESCRIPTIONS, JSON.stringify(prescriptions));

    // Log SMS
    storageService.saveSMSLog({
      id: `SMS-${Math.random().toString(36).substr(2, 5).toUpperCase()}`,
      phone: 'Paciente',
      message: `KwikMed: Receita digital emitida. Receberá lembretes para a sua medicação.`,
      type: 'prescription',
      timestamp: Date.now(),
    });
  },

  // SMS Logs
  getSMSLogs: (): SMSLog[] => {
    const data = localStorage.getItem(STORAGE_KEYS.SMS_LOGS);
    return data ? JSON.parse(data) : [];
  },
  saveSMSLog: (log: SMSLog) => {
    const logs = storageService.getSMSLogs();
    logs.unshift(log); // Newest first
    localStorage.setItem(STORAGE_KEYS.SMS_LOGS, JSON.stringify(logs.slice(0, 50))); // Keep last 50
  }
};
