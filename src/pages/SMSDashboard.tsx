import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Bell, 
  Send, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Phone, 
  Smartphone, 
  Search,
  Filter,
  ArrowRight,
  Activity
} from 'lucide-react';
import { DashboardLayout } from './Dashboard';
import { storageService } from '../services/storageService';
import { SMSLog } from '../types';
import { cn } from '../lib/utils';

const SMSDashboard: React.FC = () => {
  const [logs, setLogs] = useState<SMSLog[]>(storageService.getSMSLogs());

  const [selectedLog, setSelectedLog] = useState<SMSLog | null>(logs[0] || null);

  const getIcon = (type: string) => {
    switch (type) {
      case 'exam': return <CheckCircle2 className="w-5 h-5 text-blue-500" />;
      case 'prescription': return <Send className="w-5 h-5 text-primary" />;
      case 'reminder': return <Clock className="w-5 h-5 text-secondary" />;
      default: return <Bell className="w-5 h-5 text-slate-400" />;
    }
  };

  const refreshLogs = () => {
    const updated = storageService.getSMSLogs();
    setLogs(updated);
    if (!selectedLog && updated.length > 0) setSelectedLog(updated[0]);
  };

  // Effect to refresh logs periodically or on focus
  React.useEffect(() => {
    refreshLogs();
    const interval = setInterval(refreshLogs, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <DashboardLayout>
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-display font-extrabold text-ink mb-2">Simulador de Notificações SMS</h1>
          <p className="text-ink-muted">Acompanhe em tempo real as mensagens enviadas aos pacientes.</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Logs List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted w-5 h-5" />
              <input type="text" placeholder="Procurar por número ou mensagem..." className="input-field w-full pl-12" />
            </div>
            <button className="btn-secondary flex items-center gap-2">
              <Filter className="w-5 h-5" /> Filtrar
            </button>
          </div>

          <div className="glass-card rounded-3xl overflow-hidden">
            <div className="divide-y divide-slate-100">
              {logs.map((log) => (
                <button 
                  key={log.id}
                  onClick={() => setSelectedLog(log)}
                  className={cn(
                    "w-full p-6 flex items-start gap-4 text-left transition-all duration-200",
                    selectedLog?.id === log.id ? "bg-primary/5 border-l-4 border-primary" : "hover:bg-slate-50"
                  )}
                >
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm shrink-0">
                    {getIcon(log.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center mb-1">
                      <p className="font-bold text-ink">{log.phone}</p>
                      <p className="text-xs text-ink-muted">{new Date(log.timestamp).toLocaleTimeString('pt-AO', { hour: '2-digit', minute: '2-digit' })}</p>
                    </div>
                    <p className="text-sm text-ink-muted truncate">{log.message}</p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-300 shrink-0 self-center" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Phone Preview */}
        <div className="lg:col-span-1">
          <div className="sticky top-8">
            <div className="relative mx-auto w-[320px] h-[640px] bg-ink rounded-[3rem] border-[8px] border-slate-800 shadow-2xl overflow-hidden">
              {/* Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-2xl z-20" />
              
              {/* Screen Content */}
              <div className="h-full bg-slate-100 flex flex-col">
                {/* Status Bar */}
                <div className="h-12 px-8 flex justify-between items-end pb-2">
                  <span className="text-xs font-bold text-ink">09:41</span>
                  <div className="flex gap-1">
                    <div className="w-4 h-2 bg-ink rounded-sm" />
                    <div className="w-4 h-2 bg-ink rounded-sm" />
                  </div>
                </div>

                {/* Messages Header */}
                <div className="p-4 bg-white border-b border-slate-200 flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white">
                    <Activity className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-ink">KwikMed Angola</p>
                    <p className="text-[10px] text-green-500 font-bold uppercase">Online</p>
                  </div>
                </div>

                {/* Chat Area */}
                <div className="flex-1 p-4 space-y-4 overflow-y-auto">
                  <div className="text-center mb-4">
                    <span className="text-[10px] font-bold text-ink-muted bg-slate-200 px-2 py-1 rounded-full uppercase">Hoje</span>
                  </div>
                  
                  {selectedLog && (
                    <motion.div 
                      key={selectedLog.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm border border-slate-200 max-w-[85%]"
                    >
                      <p className="text-sm text-ink leading-relaxed">{selectedLog.message}</p>
                      <p className="text-[10px] text-ink-muted text-right mt-1">
                        {new Date(selectedLog.timestamp).toLocaleTimeString('pt-AO', { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </motion.div>
                  )}

                  <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm border border-slate-200 max-w-[85%] opacity-50">
                    <p className="text-sm text-ink leading-relaxed">KwikMed: Bem-vindo ao sistema de saúde digital.</p>
                    <p className="text-[10px] text-ink-muted text-right mt-1">08:30</p>
                  </div>
                </div>

                {/* Input Area */}
                <div className="p-4 bg-white border-t border-slate-200">
                  <div className="flex gap-2">
                    <div className="flex-1 h-10 bg-slate-100 rounded-full px-4 flex items-center text-slate-400 text-xs">
                      Mensagem de texto...
                    </div>
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white">
                      <Send className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <p className="text-center mt-6 text-sm text-ink-muted font-medium">
              <Smartphone className="w-4 h-4 inline mr-1" /> Pré-visualização do Dispositivo
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default SMSDashboard;
