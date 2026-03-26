import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, MapPin, Phone, Mail, FileText, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

import { storageService } from '../services/storageService';
import { Clinic } from '../types';

const ClinicRegistration: React.FC = () => {
  const navigate = useNavigate();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    province: 'Luanda',
    municipality: '',
    license: '',
    phone: '',
    email: '',
    address: ''
  });

  const provinces = [
    'Bengo', 'Benguela', 'Bié', 'Cabinda', 'Cuando Cubango', 'Cuanza Norte',
    'Cuanza Sul', 'Cunene', 'Huambo', 'Huíla', 'Luanda', 'Lunda Norte',
    'Lunda Sul', 'Malanje', 'Moxico', 'Namibe', 'Uíge', 'Zaire'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newClinic: Clinic = {
      id: `C-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      ...formData
    };
    
    storageService.saveClinic(newClinic);
    
    setIsSubmitted(true);
    setTimeout(() => {
      navigate('/dashboard');
    }, 2000);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card p-12 rounded-3xl text-center max-w-md w-full"
        >
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mx-auto mb-6">
            <CheckCircle2 className="w-12 h-12" />
          </div>
          <h2 className="text-3xl font-display font-extrabold text-ink mb-4">Clínica Registada!</h2>
          <p className="text-ink-muted mb-8">O perfil da sua clínica foi criado com sucesso. Redirecionando para o painel...</p>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 2 }}
              className="h-full bg-primary"
            />
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-ink-muted hover:text-primary font-medium mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Voltar ao Início
        </Link>

        <div className="glass-card p-8 sm:p-12 rounded-3xl">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-white">
              <Building2 className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl font-display font-extrabold text-ink">Registar Clínica</h1>
              <p className="text-ink-muted">Crie o perfil da sua clínica para começar a gerir exames e receitas.</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-ink flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-primary" /> Nome da Clínica
                </label>
                <input
                  required
                  type="text"
                  placeholder="Ex: Clínica Central de Luanda"
                  className="input-field w-full"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-ink flex items-center gap-2">
                  <FileText className="w-4 h-4 text-primary" /> Licença Sanitária (MINSA)
                </label>
                <input
                  required
                  type="text"
                  placeholder="Ex: LS-2026-001"
                  className="input-field w-full"
                  value={formData.license}
                  onChange={(e) => setFormData({ ...formData, license: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-ink flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" /> Província
                </label>
                <select
                  className="input-field w-full appearance-none"
                  value={formData.province}
                  onChange={(e) => setFormData({ ...formData, province: e.target.value })}
                >
                  {provinces.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-ink flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" /> Município
                </label>
                <input
                  required
                  type="text"
                  placeholder="Ex: Talatona"
                  className="input-field w-full"
                  value={formData.municipality}
                  onChange={(e) => setFormData({ ...formData, municipality: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-ink flex items-center gap-2">
                  <Phone className="w-4 h-4 text-primary" /> Telefone de Contacto
                </label>
                <input
                  required
                  type="tel"
                  placeholder="Ex: +244 923 000 000"
                  className="input-field w-full"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-ink flex items-center gap-2">
                  <Mail className="w-4 h-4 text-primary" /> Email Profissional
                </label>
                <input
                  required
                  type="email"
                  placeholder="Ex: contacto@clinica.ao"
                  className="input-field w-full"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-ink flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" /> Endereço Completo
              </label>
              <textarea
                required
                rows={3}
                placeholder="Ex: Rua Direita de Talatona, Edifício Saúde, Luanda"
                className="input-field w-full resize-none"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              />
            </div>

            <div className="pt-6">
              <button type="submit" className="btn-primary w-full text-lg">
                Finalizar Registo da Clínica
              </button>
              <p className="text-center text-ink-muted text-sm mt-4">
                Ao registar, concorda com os nossos Termos de Serviço e Política de Privacidade.
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ClinicRegistration;
