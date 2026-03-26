import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  Activity, 
  Clipboard, 
  Clock, 
  CheckCircle2, 
  ArrowRight, 
  Phone, 
  Shield, 
  AlertCircle,
  Send
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';
import { ExamStatus } from '../types';

const PatientPortal: React.FC = () => {
  const [examId, setExamId] = useState('');
  const [examResult, setExamResult] = useState<any>(null);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearching(true);
    // Simulate API call
    setTimeout(() => {
      setExamResult({
        id: examId || 'EX-2026-001',
        patient: 'João Manuel',
        clinic: 'Clínica Central de Luanda',
        type: 'Hemograma Completo',
        status: 'in-progress',
        updatedAt: Date.now()
      });
      setIsSearching(false);
    }, 1500);
  };

  const getStatusStep = (status: ExamStatus) => {
    const steps = ['pending', 'in-progress', 'finished', 'sent-to-doctor'];
    return steps.indexOf(status);
  };

  const steps = [
    { id: 'pending', label: 'Pendente', icon: <Clock className="w-5 h-5" /> },
    { id: 'in-progress', label: 'Em Processamento', icon: <Activity className="w-5 h-5" /> },
    { id: 'finished', label: 'Concluído', icon: <CheckCircle2 className="w-5 h-5" /> },
    { id: 'sent-to-doctor', label: 'Enviado ao Médico', icon: <Send className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-100 py-6">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
              <Activity className="w-5 h-5" />
            </div>
            <span className="text-xl font-display font-extrabold text-primary tracking-tight">KwikMed</span>
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm font-bold text-ink-muted">Portal do Paciente</span>
            <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center text-primary">
              <Shield className="w-5 h-5" />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-display font-extrabold text-ink mb-4">Rastrear o Seu Exame</h1>
          <p className="text-ink-muted">Introduza o ID do exame fornecido pela sua clínica para ver o estado em tempo real.</p>
        </div>

        <div className="glass-card p-8 rounded-3xl mb-12">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted w-5 h-5" />
              <input 
                type="text" 
                placeholder="Ex: EX-2026-001" 
                className="input-field w-full pl-12"
                value={examId}
                onChange={(e) => setExamId(e.target.value)}
              />
            </div>
            <button 
              type="submit" 
              disabled={isSearching}
              className="btn-primary flex items-center justify-center gap-2 min-w-[160px]"
            >
              {isSearching ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>Procurar <ArrowRight className="w-5 h-5" /></>
              )}
            </button>
          </form>
        </div>

        {examResult && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="glass-card p-8 rounded-3xl border-l-8 border-primary">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <p className="text-xs font-bold text-primary uppercase tracking-widest mb-1">ID do Exame: {examResult.id}</p>
                  <h2 className="text-3xl font-display font-extrabold text-ink">{examResult.type}</h2>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-ink">{examResult.clinic}</p>
                  <p className="text-xs text-ink-muted">Luanda, Angola</p>
                </div>
              </div>

              {/* Progress Steps */}
              <div className="relative pt-8 pb-12">
                <div className="absolute top-[52px] left-0 right-0 h-1 bg-slate-100 z-0" />
                <div 
                  className="absolute top-[52px] left-0 h-1 bg-primary z-10 transition-all duration-1000"
                  style={{ width: `${(getStatusStep(examResult.status) / (steps.length - 1)) * 100}%` }}
                />
                
                <div className="relative z-20 flex justify-between">
                  {steps.map((step, idx) => {
                    const isCompleted = idx <= getStatusStep(examResult.status);
                    const isCurrent = idx === getStatusStep(examResult.status);
                    
                    return (
                      <div key={step.id} className="flex flex-col items-center gap-4">
                        <div className={cn(
                          "w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500",
                          isCompleted ? "bg-primary text-white scale-110 shadow-lg shadow-primary/30" : "bg-white text-slate-300 border-2 border-slate-100"
                        )}>
                          {isCompleted ? <CheckCircle2 className="w-6 h-6" /> : step.icon}
                        </div>
                        <span className={cn(
                          "text-[10px] font-bold uppercase tracking-wider text-center max-w-[80px]",
                          isCurrent ? "text-primary" : isCompleted ? "text-ink" : "text-slate-400"
                        )}>
                          {step.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-slate-50 p-6 rounded-2xl flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-primary shadow-sm">
                    <Activity className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-ink">Estado: {steps[getStatusStep(examResult.status)].label}</p>
                    <p className="text-xs text-ink-muted">Última atualização: {new Date(examResult.updatedAt).toLocaleTimeString('pt-AO')}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-primary font-bold text-sm">
                  <Phone className="w-4 h-4" /> Contactar Clínica
                </div>
              </div>
            </div>

            <div className="p-6 bg-blue-50 rounded-2xl flex gap-4 text-blue-700 border border-blue-100">
              <AlertCircle className="w-6 h-6 shrink-0" />
              <p className="text-sm leading-relaxed">
                <strong>Nota:</strong> Receberá um SMS automático assim que o exame for concluído e enviado ao seu médico assistente.
              </p>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
};

export default PatientPortal;
