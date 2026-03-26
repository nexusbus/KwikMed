import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Clipboard, 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  Send, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  Phone,
  User,
  Activity
} from 'lucide-react';
import { DashboardLayout } from './Dashboard';
import { storageService } from '../services/storageService';
import { Exam, ExamStatus } from '../types';
import { cn } from '../lib/utils';

const ExamTracker: React.FC = () => {
  const [exams, setExams] = useState<Exam[]>(storageService.getExams());

  const [isAdding, setIsAdding] = useState(false);
  const [newExam, setNewExam] = useState({ patientName: '', phone: '', type: 'Hemograma Completo' });

  const updateStatus = (id: string, newStatus: ExamStatus) => {
    storageService.updateExamStatus(id, newStatus);
    setExams(storageService.getExams());
  };

  const handleCreateExam = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Find or create patient
    const patient = storageService.findOrCreatePatient(newExam.patientName, newExam.phone, 'C-DEFAULT');
    
    const exam: Exam = {
      id: `EX-${Date.now().toString().slice(-6)}`,
      patientId: patient.id,
      clinicId: 'C-DEFAULT',
      type: newExam.type,
      status: 'pending',
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    
    storageService.saveExam(exam);
    setExams(storageService.getExams());
    setIsAdding(false);
    setNewExam({ patientName: '', phone: '', type: 'Hemograma Completo' });
  };

  const getStatusConfig = (status: ExamStatus) => {
    switch (status) {
      case 'pending': return { label: 'Pendente', color: 'bg-slate-100 text-slate-600', icon: <Clock className="w-4 h-4" /> };
      case 'in-progress': return { label: 'Em Curso', color: 'bg-blue-100 text-blue-600', icon: <Activity className="w-4 h-4" /> };
      case 'finished': return { label: 'Concluído', color: 'bg-green-100 text-green-600', icon: <CheckCircle2 className="w-4 h-4" /> };
      case 'sent-to-doctor': return { label: 'Enviado Médico', color: 'bg-primary/10 text-primary', icon: <Send className="w-4 h-4" /> };
    }
  };

  return (
    <DashboardLayout>
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-display font-extrabold text-ink mb-2">Gestão de Exames</h1>
          <p className="text-ink-muted">Acompanhe o progresso das análises e notifique os pacientes automaticamente.</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="w-5 h-5" /> Novo Exame
        </button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted w-5 h-5" />
          <input 
            type="text" 
            placeholder="Procurar por paciente ou ID do exame..." 
            className="input-field w-full pl-12"
          />
        </div>
        <button className="btn-secondary flex items-center gap-2">
          <Filter className="w-5 h-5" /> Filtrar
        </button>
      </div>

      {/* Exams List */}
      <div className="glass-card rounded-3xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-8 py-4 text-xs font-bold text-ink-muted uppercase tracking-wider">ID Exame</th>
                <th className="px-8 py-4 text-xs font-bold text-ink-muted uppercase tracking-wider">Paciente</th>
                <th className="px-8 py-4 text-xs font-bold text-ink-muted uppercase tracking-wider">Tipo de Análise</th>
                <th className="px-8 py-4 text-xs font-bold text-ink-muted uppercase tracking-wider">Estado Atual</th>
                <th className="px-8 py-4 text-xs font-bold text-ink-muted uppercase tracking-wider">Última Atualização</th>
                <th className="px-8 py-4 text-xs font-bold text-ink-muted uppercase tracking-wider">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {exams.map((exam) => {
                const config = getStatusConfig(exam.status);
                return (
                  <tr key={exam.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-8 py-6 font-mono text-sm text-primary font-bold">{exam.id}</td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-ink-muted">
                          <User className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-bold text-ink">Paciente {exam.patientId}</p>
                          <p className="text-xs text-ink-muted flex items-center gap-1">
                            <Phone className="w-3 h-3" /> +244 923 000 000
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6 font-semibold text-ink">{exam.type}</td>
                    <td className="px-8 py-6">
                      <span className={cn(
                        "inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider",
                        config.color
                      )}>
                        {config.icon}
                        {config.label}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-ink-muted text-sm">
                      {new Date(exam.updatedAt).toLocaleTimeString('pt-AO', { hour: '2-digit', minute: '2-digit' })}
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-2">
                        <select 
                          className="text-xs font-bold border border-slate-200 rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-primary/20"
                          value={exam.status}
                          onChange={(e) => updateStatus(exam.id, e.target.value as ExamStatus)}
                        >
                          <option value="pending">Pendente</option>
                          <option value="in-progress">Em Curso</option>
                          <option value="finished">Concluído</option>
                          <option value="sent-to-doctor">Enviado Médico</option>
                        </select>
                        <button className="p-2 text-ink-muted hover:text-primary transition-colors">
                          <MoreVertical className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Exam Modal */}
      {isAdding && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/40 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-8 rounded-3xl max-w-lg w-full"
          >
            <h2 className="text-3xl font-display font-extrabold text-ink mb-6">Novo Exame</h2>
            <form className="space-y-6" onSubmit={handleCreateExam}>
              <div className="space-y-2">
                <label className="text-sm font-bold text-ink">Nome do Paciente</label>
                <input 
                  type="text" 
                  className="input-field w-full" 
                  placeholder="Ex: João Manuel" 
                  required 
                  value={newExam.patientName}
                  onChange={(e) => setNewExam({ ...newExam, patientName: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-ink">Telemóvel para Alertas SMS</label>
                <input 
                  type="tel" 
                  className="input-field w-full" 
                  placeholder="Ex: +244 923 000 000" 
                  required 
                  value={newExam.phone}
                  onChange={(e) => setNewExam({ ...newExam, phone: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-ink">Tipo de Análise</label>
                <select 
                  className="input-field w-full"
                  value={newExam.type}
                  onChange={(e) => setNewExam({ ...newExam, type: e.target.value })}
                >
                  <option value="Hemograma Completo">Hemograma Completo</option>
                  <option value="Glicémia em Jejum">Glicémia em Jejum</option>
                  <option value="Urina II">Urina II</option>
                  <option value="Raio-X Tórax">Raio-X Tórax</option>
                  <option value="Malária (Gota Espessa)">Malária (Gota Espessa)</option>
                </select>
              </div>
              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setIsAdding(false)} className="btn-secondary flex-1">Cancelar</button>
                <button type="submit" className="btn-primary flex-1">Criar Exame</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default ExamTracker;
