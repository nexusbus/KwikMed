import React from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Clipboard, 
  Activity, 
  Bell, 
  Settings, 
  LogOut, 
  Plus, 
  Search,
  TrendingUp,
  Users,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { storageService } from '../services/storageService';
import { cn } from '../lib/utils';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const location = useLocation();

  const menuItems = [
    { icon: <LayoutDashboard className="w-5 h-5" />, label: 'Visão Geral', path: '/dashboard' },
    { icon: <Clipboard className="w-5 h-5" />, label: 'Exames', path: '/exams' },
    { icon: <Activity className="w-5 h-5" />, label: 'Receitas', path: '/prescriptions' },
    { icon: <Bell className="w-5 h-5" />, label: 'Notificações SMS', path: '/sms-logs' },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-slate-200 flex flex-col fixed h-full z-30">
        <div className="p-8 flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
            <Activity className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-display font-extrabold text-primary tracking-tight">KwikMed</span>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200",
                location.pathname === item.path 
                  ? "bg-primary text-white shadow-lg shadow-primary/20" 
                  : "text-ink-muted hover:bg-slate-100 hover:text-primary"
              )}
            >
              {item.icon}
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="p-6 border-t border-slate-100 space-y-2">
          <button className="flex items-center gap-3 px-4 py-3 w-full rounded-xl font-medium text-ink-muted hover:bg-slate-100 hover:text-primary transition-all duration-200">
            <Settings className="w-5 h-5" />
            Definições
          </button>
          <Link to="/" className="flex items-center gap-3 px-4 py-3 w-full rounded-xl font-medium text-red-500 hover:bg-red-50 transition-all duration-200">
            <LogOut className="w-5 h-5" />
            Sair
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-72 p-8 lg:p-12">
        {children}
      </main>
    </div>
  );
};

const Dashboard: React.FC = () => {
  const exams = storageService.getExams();
  const patients = storageService.getPatients();
  const smsLogs = storageService.getSMSLogs();
  
  const stats = [
    { label: 'Exames Hoje', value: exams.length.toString(), icon: <Clipboard className="text-primary" />, trend: '+12%' },
    { label: 'Pacientes Ativos', value: patients.length.toString(), icon: <Users className="text-secondary" />, trend: '+5%' },
    { label: 'SMS Enviados', value: smsLogs.length.toString(), icon: <Bell className="text-accent" />, trend: '+18%' },
    { label: 'Taxa de Sucesso', value: '99.2%', icon: <CheckCircle2 className="text-green-500" />, trend: '+0.4%' },
  ];

  const recentExams = exams.slice(0, 4).map(e => ({
    id: e.id,
    patient: patients.find(p => p.id === e.patientId)?.name || 'Desconhecido',
    type: e.type,
    status: e.status,
    time: new Date(e.updatedAt).toLocaleTimeString('pt-AO', { hour: '2-digit', minute: '2-digit' })
  }));

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending': return <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold uppercase">Pendente</span>;
      case 'in-progress': return <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-600 text-xs font-bold uppercase">Em Curso</span>;
      case 'finished': return <span className="px-3 py-1 rounded-full bg-green-100 text-green-600 text-xs font-bold uppercase">Concluído</span>;
      case 'sent-to-doctor': return <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase">Enviado Médico</span>;
      default: return null;
    }
  };

  return (
    <DashboardLayout>
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-display font-extrabold text-ink mb-2">Olá, Dr. Francisco</h1>
          <p className="text-ink-muted">Bem-vindo à Clínica Central de Luanda. Aqui está o resumo de hoje.</p>
        </div>
        <div className="flex gap-4">
          <button className="btn-secondary flex items-center gap-2">
            <Search className="w-5 h-5" /> Procurar
          </button>
          <button className="btn-primary flex items-center gap-2">
            <Plus className="w-5 h-5" /> Novo Exame
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {stats.map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="glass-card p-6 rounded-3xl"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-2xl">
                {stat.icon}
              </div>
              <div className="flex items-center gap-1 text-green-500 text-sm font-bold">
                <TrendingUp className="w-4 h-4" /> {stat.trend}
              </div>
            </div>
            <h3 className="text-ink-muted font-semibold text-sm mb-1">{stat.label}</h3>
            <p className="text-3xl font-display font-extrabold text-ink">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Recent Exams Table */}
        <div className="lg:col-span-2 glass-card rounded-3xl overflow-hidden">
          <div className="p-8 border-b border-slate-100 flex justify-between items-center">
            <h2 className="text-2xl font-display font-extrabold text-ink">Exames Recentes</h2>
            <Link to="/exams" className="text-primary font-bold text-sm hover:underline">Ver Todos</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="px-8 py-4 text-xs font-bold text-ink-muted uppercase tracking-wider">ID</th>
                  <th className="px-8 py-4 text-xs font-bold text-ink-muted uppercase tracking-wider">Paciente</th>
                  <th className="px-8 py-4 text-xs font-bold text-ink-muted uppercase tracking-wider">Tipo</th>
                  <th className="px-8 py-4 text-xs font-bold text-ink-muted uppercase tracking-wider">Estado</th>
                  <th className="px-8 py-4 text-xs font-bold text-ink-muted uppercase tracking-wider">Hora</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentExams.map((exam) => (
                  <tr key={exam.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-8 py-5 font-mono text-sm text-primary font-bold">{exam.id}</td>
                    <td className="px-8 py-5 font-semibold text-ink">{exam.patient}</td>
                    <td className="px-8 py-5 text-ink-muted">{exam.type}</td>
                    <td className="px-8 py-5">{getStatusBadge(exam.status)}</td>
                    <td className="px-8 py-5 text-ink-muted text-sm flex items-center gap-2">
                      <Clock className="w-4 h-4" /> {exam.time}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions / Notifications */}
        <div className="space-y-6">
          <div className="glass-card p-8 rounded-3xl">
            <h2 className="text-2xl font-display font-extrabold text-ink mb-6">Ações Rápidas</h2>
            <div className="space-y-4">
              <button className="w-full flex items-center gap-4 p-4 rounded-2xl bg-primary/5 text-primary hover:bg-primary/10 transition-colors text-left group">
                <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                  <Plus className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold">Nova Receita</p>
                  <p className="text-xs text-ink-muted">Criar prescrição digital</p>
                </div>
              </button>
              <button className="w-full flex items-center gap-4 p-4 rounded-2xl bg-secondary/5 text-secondary hover:bg-secondary/10 transition-colors text-left group">
                <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold">Registar Paciente</p>
                  <p className="text-xs text-ink-muted">Adicionar novo utente</p>
                </div>
              </button>
            </div>
          </div>

          <div className="glass-card p-8 rounded-3xl">
            <h2 className="text-2xl font-display font-extrabold text-ink mb-6">Alertas SMS</h2>
            <div className="space-y-6">
              {[
                { msg: 'Lembrete enviado para João M.', time: '2 min atrás', type: 'medication' },
                { msg: 'Exame EX-001 concluído.', time: '15 min atrás', type: 'exam' },
                { msg: 'Receita enviada para Maria A.', time: '1h atrás', type: 'prescription' },
              ].map((alert, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-ink">{alert.msg}</p>
                    <p className="text-xs text-ink-muted">{alert.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/sms-logs" className="block text-center mt-8 text-primary font-bold text-sm hover:underline">Ver Histórico Completo</Link>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
export { DashboardLayout };
