import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Activity, 
  Plus, 
  Trash2, 
  Send, 
  Clock, 
  Calendar, 
  User, 
  Phone, 
  FileText,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { DashboardLayout } from './Dashboard';
import { storageService } from '../services/storageService';
import { Medication, Prescription } from '../types';
import { cn } from '../lib/utils';

const PrescriptionManager: React.FC = () => {
  const [medications, setMedications] = useState<Medication[]>([
    { name: 'Paracetamol 500mg', dosage: '1 comprimido', frequency: '8h', duration: '5 dias', startDate: Date.now() }
  ]);

  const [patientInfo, setPatientInfo] = useState({ name: '', phone: '' });
  const [notes, setNotes] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const addMedication = () => {
    setMedications([...medications, { name: '', dosage: '', frequency: '8h', duration: '', startDate: Date.now() }]);
  };

  const removeMedication = (index: number) => {
    setMedications(medications.filter((_, i) => i !== index));
  };

  const updateMedication = (index: number, field: keyof Medication, value: string) => {
    const updated = [...medications];
    updated[index] = { ...updated[index], [field]: value };
    setMedications(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Find or create patient
    const patient = storageService.findOrCreatePatient(patientInfo.name, patientInfo.phone, 'C-DEFAULT');
    
    const prescription: Prescription = {
      id: `RX-${Date.now().toString().slice(-6)}`,
      patientId: patient.id,
      doctorId: 'D-001',
      clinicId: 'C-DEFAULT',
      medications,
      notes,
      createdAt: Date.now(),
    };
    
    storageService.savePrescription(prescription);
    
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 3000);
    
    // Reset form
    setPatientInfo({ name: '', phone: '' });
    setMedications([{ name: 'Paracetamol 500mg', dosage: '1 comprimido', frequency: '8h', duration: '5 dias', startDate: Date.now() }]);
    setNotes('');
  };

  return (
    <DashboardLayout>
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-display font-extrabold text-ink mb-2">Receitas Digitais</h1>
          <p className="text-ink-muted">Crie prescrições inteligentes com lembretes SMS automáticos para o paciente.</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Prescription Form */}
        <div className="lg:col-span-2 space-y-8">
          <form onSubmit={handleSubmit} className="glass-card p-8 rounded-3xl space-y-8">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-ink flex items-center gap-2">
                  <User className="w-4 h-4 text-primary" /> Nome do Paciente
                </label>
                <input 
                  required
                  type="text" 
                  className="input-field w-full" 
                  placeholder="Ex: Pedro Manuel"
                  value={patientInfo.name}
                  onChange={(e) => setPatientInfo({ ...patientInfo, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-ink flex items-center gap-2">
                  <Phone className="w-4 h-4 text-primary" /> Telemóvel (SMS)
                </label>
                <input 
                  required
                  type="tel" 
                  className="input-field w-full" 
                  placeholder="Ex: +244 923 000 000"
                  value={patientInfo.phone}
                  onChange={(e) => setPatientInfo({ ...patientInfo, phone: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-display font-extrabold text-ink">Medicação</h3>
                <button 
                  type="button"
                  onClick={addMedication}
                  className="text-primary font-bold text-sm flex items-center gap-2 hover:underline"
                >
                  <Plus className="w-4 h-4" /> Adicionar Medicamento
                </button>
              </div>

              <div className="space-y-4">
                {medications.map((med, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="p-6 bg-slate-50 rounded-2xl border border-slate-100 relative group"
                  >
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-ink-muted uppercase">Medicamento</label>
                        <input 
                          required
                          type="text" 
                          className="input-field w-full py-2 text-sm" 
                          placeholder="Ex: Amoxicilina"
                          value={med.name}
                          onChange={(e) => updateMedication(idx, 'name', e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-ink-muted uppercase">Dosagem</label>
                        <input 
                          required
                          type="text" 
                          className="input-field w-full py-2 text-sm" 
                          placeholder="Ex: 1 comprimido"
                          value={med.dosage}
                          onChange={(e) => updateMedication(idx, 'dosage', e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-ink-muted uppercase">Frequência</label>
                        <select 
                          className="input-field w-full py-2 text-sm appearance-none"
                          value={med.frequency}
                          onChange={(e) => updateMedication(idx, 'frequency', e.target.value)}
                        >
                          <option value="4h">Cada 4h (6x dia)</option>
                          <option value="6h">Cada 6h (4x dia)</option>
                          <option value="8h">Cada 8h (3x dia)</option>
                          <option value="12h">Cada 12h (2x dia)</option>
                          <option value="24h">Cada 24h (1x dia)</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-ink-muted uppercase">Duração</label>
                        <input 
                          required
                          type="text" 
                          className="input-field w-full py-2 text-sm" 
                          placeholder="Ex: 7 dias"
                          value={med.duration}
                          onChange={(e) => updateMedication(idx, 'duration', e.target.value)}
                        />
                      </div>
                    </div>
                    {medications.length > 1 && (
                      <button 
                        type="button"
                        onClick={() => removeMedication(idx)}
                        className="absolute -top-2 -right-2 w-8 h-8 bg-white border border-red-100 text-red-500 rounded-full flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-ink flex items-center gap-2">
                <FileText className="w-4 h-4 text-primary" /> Notas Adicionais
              </label>
              <textarea 
                rows={3} 
                className="input-field w-full resize-none" 
                placeholder="Ex: Tomar após as refeições. Evitar bebidas alcoólicas."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <div className="pt-4">
              <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2 text-lg">
                <Send className="w-5 h-5" /> Emitir Receita e Agendar SMS
              </button>
            </div>
          </form>
        </div>

        {/* Preview / Info */}
        <div className="space-y-6">
          <div className="glass-card p-8 rounded-3xl bg-primary text-white">
            <h3 className="text-xl font-display font-extrabold mb-4">Como funciona?</h3>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold">SMS Inicial</p>
                  <p className="text-sm text-white/80">O paciente recebe a receita completa via SMS assim que é emitida.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold">Lembretes Inteligentes</p>
                  <p className="text-sm text-white/80">O sistema agenda alertas SMS automáticos 15 minutos antes de cada dose.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
                  <Calendar className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold">Acompanhamento</p>
                  <p className="text-sm text-white/80">A clínica pode monitorizar se o paciente está a seguir o tratamento.</p>
                </div>
              </div>
            </div>
          </div>

          {isSuccess && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 bg-green-50 border border-green-100 rounded-3xl flex items-center gap-4 text-green-700"
            >
              <CheckCircle2 className="w-8 h-8 shrink-0" />
              <div>
                <p className="font-bold">Receita Emitida!</p>
                <p className="text-sm">SMS enviado e lembretes agendados.</p>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default PrescriptionManager;
