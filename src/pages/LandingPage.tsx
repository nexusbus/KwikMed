import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Clipboard, Bell, Shield, ArrowRight, CheckCircle2, Building2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const LandingPage: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <Activity className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-display font-extrabold text-primary tracking-tight">KwikMed <span className="text-secondary">Angola</span></span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <Link to="/exams" className="text-ink-muted hover:text-primary font-medium transition-colors">Exames</Link>
              <Link to="/prescriptions" className="text-ink-muted hover:text-primary font-medium transition-colors">Receitas</Link>
              <Link to="/sms-logs" className="text-ink-muted hover:text-primary font-medium transition-colors">Simulador SMS</Link>
              <Link to="/register-clinic" className="btn-primary">Registar Clínica</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted text-primary font-semibold text-sm mb-6">
                <Shield className="w-4 h-4" />
                <span>Gestão Clínica de Próxima Geração</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-display font-extrabold text-ink leading-[1.1] mb-6">
                Precisão Clínica para <span className="text-primary">Angola</span>
              </h1>
              <p className="text-xl text-ink-muted leading-relaxed mb-10 max-w-lg">
                Simplifique a gestão da sua clínica com rastreamento de exames em tempo real, receitas digitais inteligentes e notificações SMS automáticas para pacientes.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/register-clinic" className="btn-primary flex items-center justify-center gap-2">
                  Começar Agora <ArrowRight className="w-5 h-5" />
                </Link>
                <Link to="/track-exam" className="btn-secondary flex items-center justify-center gap-2">
                  Rastrear Exame
                </Link>
              </div>
              <div className="mt-12 flex items-center gap-6">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <img
                      key={i}
                      src={`https://picsum.photos/seed/doc${i}/100/100`}
                      alt="Doctor"
                      className="w-12 h-12 rounded-full border-4 border-white object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ))}
                </div>
                <div>
                  <p className="text-ink font-bold">+50 Clínicas em Luanda</p>
                  <p className="text-ink-muted text-sm">Confiado por profissionais de saúde</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
                <img
                  src="https://picsum.photos/seed/clinic/1200/800"
                  alt="Modern Clinic"
                  className="w-full h-auto object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Floating Cards */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 z-20 glass-card p-4 rounded-2xl flex items-center gap-4 max-w-[240px]"
              >
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-ink-muted font-semibold uppercase tracking-wider">Exame Pronto</p>
                  <p className="text-sm font-bold text-ink">SMS enviado ao paciente</p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-6 -left-6 z-20 glass-card p-4 rounded-2xl flex items-center gap-4 max-w-[240px]"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                  <Bell className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-ink-muted font-semibold uppercase tracking-wider">Lembrete de Medicação</p>
                  <p className="text-sm font-bold text-ink">Próxima dose em 15 min</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-display font-extrabold text-ink mb-6">Soluções Integradas para Saúde Digital</h2>
            <p className="text-lg text-ink-muted">Desenvolvemos ferramentas específicas para os desafios do sistema de saúde angolano.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Clipboard className="w-8 h-8" />,
                title: "Gestão de Análises",
                description: "Rastreie cada etapa do exame, desde a colheita até ao envio para o médico, com alertas SMS automáticos."
              },
              {
                icon: <Activity className="w-8 h-8" />,
                title: "Receitas Digitais",
                description: "Prescrições inteligentes que enviam lembretes de horários de medicação diretamente para o telemóvel do paciente."
              },
              {
                icon: <Building2 className="w-8 h-8" />,
                title: "Multi-Clínicas",
                description: "Gestão centralizada para redes de clínicas ou consultórios independentes com perfis personalizados."
              }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className="bg-white p-10 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center text-primary mb-8">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-display font-bold text-ink mb-4">{feature.title}</h3>
                <p className="text-ink-muted leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-ink py-12 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Activity className="text-primary w-6 h-6" />
            <span className="text-2xl font-display font-extrabold tracking-tight">KwikMed <span className="text-secondary">Angola</span></span>
          </div>
          <p className="text-slate-400 max-w-md mx-auto mb-8">
            Transformando a experiência de saúde em Angola através da tecnologia e inovação.
          </p>
          <div className="border-t border-slate-800 pt-8 text-sm text-slate-500">
            © 2026 KwikMed Angola. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
