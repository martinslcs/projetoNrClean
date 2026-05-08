/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  MessageCircle, 
  Send, 
  CheckCircle2, 
  Instagram, 
  Facebook, 
  Clock,
  Sparkles,
  ShieldCheck,
  House
} from 'lucide-react';

// Brand colors: 
// Deep Blue: #0a2c51
// Light Blue: #00b0f0

export default function App() {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('submitting');
    
    const formData = new FormData(e.currentTarget);
    const name = formData.get('userName');
    const phone = formData.get('userPhone');
    const service = formData.get('service');

    const message = `Olá NR Clean! Gostaria de um orçamento:\n\n*Nome:* ${name}\n*WhatsApp:* ${phone}\n*Serviço:* ${service}\n\nVim pelo Instagram!`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/5511949370488?text=${encodedMessage}`;

    setTimeout(() => {
      setFormStatus('success');
      window.open(whatsappUrl, '_blank');
    }, 1000);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white selection:bg-sky-100 selection:text-sky-900">
      {/* WhatsApp Floating Button (Mobile Priority) */}
      <a 
        href="https://wa.me/5511949370488?text=Ol%C3%A1%20NR%20Clean!%20Vim%20pelo%20Instagram%20e%20gostaria%20de%20solicitar%20um%20or%C3%A7amento%20para%20higieniza%C3%A7%C3%A3o."
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-[100] w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all lg:hidden"
      >
        <MessageCircle className="w-7 h-7" />
      </a>

      {/* Header / Nav */}
      <nav className="h-20 bg-white border-b border-sky-100 flex items-center justify-between px-6 lg:px-12 shrink-0 z-50 sticky top-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#0a2c51] rounded-lg flex items-center justify-center">
             <Sparkles className="text-[#00b0f0] w-6 h-6" />
          </div>
          <span className="text-xl lg:text-2xl font-bold text-[#0a2c51] tracking-tight">
            NR <span className="text-[#00b0f0]">CLEAN</span>
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-sky-700">
          <a href="#" className="hover:text-sky-900 transition-colors">Início</a>
          <a href="#" className="hover:text-sky-900 transition-colors">Sobre</a>
          <a href="#contact" className="text-sky-500 border-b-2 border-sky-500">Contato</a>
        </div>
      </nav>

      {/* Main Content Area - Split Layout (Scrollable on mobile) */}
      <main className="flex-1 lg:grid lg:grid-cols-12 overflow-x-hidden">
        {/* Left Section: Visuals & Info / col-span-7 */}
        <div className="col-span-12 lg:col-span-7 p-8 lg:p-12 flex flex-col justify-between bg-sky-50 overflow-y-visible">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-6xl font-extrabold text-sky-950 leading-[1.1] mb-6">
              Estofados Limpos, <br/>
              <span className="text-sky-600">Saúde Renovada.</span>
            </h1>
            <p className="text-lg text-sky-700 max-w-md mb-8 leading-relaxed">
              Especialistas em higienização profunda de sofás, colchões e estofados a domicílio. Tecnologia NR CLEAN para remover 99.9% de ácaros e bactérias.
            </p>
            
            {/* Services Grid (High Density) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl">
              {[
                { title: 'Sofá & Poltronas', desc: 'Retirada de manchas', icon: '🛋️' },
                { title: 'Colchões & Camas', desc: 'Anti-ácaro profundo', icon: '🛏️' },
                { title: 'Banquetas & Cadeiras', desc: 'Higienização de jantar', icon: '🪑' },
                { title: 'Tapetes & Carpetes', desc: 'Limpeza a seco e profunda', icon: '🧹' },
              ].map((s, i) => (
                <div key={i} className="bg-white p-4 rounded-xl border border-sky-100 shadow-sm flex items-center gap-4 hover:border-sky-300 transition-colors cursor-default">
                  <div className="w-12 h-12 bg-sky-100 rounded-full flex items-center justify-center text-xl shrink-0">
                    {s.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-sky-900">{s.title}</h3>
                    <p className="text-xs text-sky-500">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Quick Info Rail */}
          <div className="mt-12 flex flex-col sm:flex-row gap-8 sm:gap-12 text-sm">
            <div>
              <span className="block font-bold text-sky-900">Atendimento</span>
              <span className="text-sky-600">Seg - Sáb: 08h às 19h</span>
            </div>
            <div>
              <span className="block font-bold text-sky-900">Localização</span>
              <span className="text-sky-600">Guarulhos e demais regiões</span>
            </div>
            <div>
              <span className="block font-bold text-sky-900">Atendimento</span>
              <div className="flex items-center gap-2 text-sky-600">
                <House className="w-4 h-4" />
                Presencial a Domicílio
              </div>
            </div>
          </div>
        </div>

        {/* Right Section: Contact Form & CTA / col-span-5 */}
        <div className="col-span-12 lg:col-span-5 bg-white border-l border-sky-100 p-10 flex flex-col justify-center overflow-y-auto">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-sky-900 mb-2">Peça seu Orçamento</h2>
            <p className="text-sky-500">Resposta rápida em até 15 minutos via WhatsApp.</p>
          </div>

          <AnimatePresence mode="wait">
            {formStatus === 'success' ? (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-sky-900 mb-2">Solicitação Enviada!</h3>
                <p className="text-sky-500">Já estamos analisando seu pedido e entraremos em contato.</p>
                <button 
                  onClick={() => setFormStatus('idle')}
                  className="mt-8 px-6 py-2 text-sm font-bold text-sky-600 hover:underline"
                >
                  Enviar nova solicitação
                </button>
              </motion.div>
            ) : (
              <motion.form 
                key="form"
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                <div>
                  <label className="text-xs font-bold text-sky-900 uppercase tracking-wider block mb-1">Nome Completo</label>
                  <input required name="userName" type="text" placeholder="Ex: João Silva" className="w-full px-4 py-3 bg-sky-50 border border-sky-100 rounded-lg text-sky-900 outline-none focus:border-sky-500 transition-colors" />
                </div>
                <div>
                  <label className="text-xs font-bold text-sky-900 uppercase tracking-wider block mb-1">WhatsApp</label>
                  <input required name="userPhone" type="tel" placeholder="(11) 99999-9999" className="w-full px-4 py-3 bg-sky-50 border border-sky-100 rounded-lg text-sky-900 outline-none focus:border-sky-500 transition-colors" />
                </div>
                <div>
                  <label className="text-xs font-bold text-sky-900 uppercase tracking-wider block mb-1">O que deseja limpar?</label>
                  <select name="service" className="w-full px-4 py-3 bg-sky-50 border border-sky-100 rounded-lg text-sky-900 outline-none focus:border-sky-500">
                    <option value="Sofá">Sofá de 2 ou 3 lugares</option>
                    <option value="Colchão">Colchão Casal/Queen/King</option>
                    <option value="Poltronas/Cadeiras">Poltronas ou Cadeiras</option>
                    <option value="Tapetes/Carpetes">Tapetes ou Carpetes</option>
                  </select>
                </div>
                <button 
                  disabled={formStatus === 'submitting'}
                  type="submit" 
                  className="w-full bg-sky-600 text-white font-bold py-4 rounded-lg shadow-lg shadow-sky-200 hover:bg-sky-700 transition-all disabled:opacity-50"
                >
                  {formStatus === 'submitting' ? 'Enviando...' : 'ENVIAR SOLICITAÇÃO'}
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          {/* Contact Fast Jacks */}
          <div className="mt-8 pt-8 border-t border-sky-50 flex flex-col gap-3">
            <a 
              href="https://wa.me/5511949370488?text=Ol%C3%A1%20NR%20Clean!%20Vim%20pelo%20Instagram%20e%20gostaria%20de%20solicitar%20um%20or%C3%A7amento%20para%20higieniza%C3%A7%C3%A3o." 
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 p-4 rounded-xl bg-green-50 text-green-700 border border-green-100 hover:bg-green-100 transition-colors"
            >
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white p-2">
                <MessageCircle className="w-full h-full" />
              </div>
              <div>
                <span className="block text-[10px] uppercase font-bold opacity-60">WhatsApp Direto</span>
                <span className="font-bold text-sm">(11) 94937-0488</span>
              </div>
            </a>
            <a href="mailto:contato@nrclean.com.br" className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 text-slate-700 border border-slate-100 hover:bg-slate-100 transition-colors">
              <div className="w-10 h-10 bg-sky-900 rounded-full flex items-center justify-center text-white p-2">
                <Mail className="w-full h-full" />
              </div>
              <div>
                <span className="block text-[10px] uppercase font-bold opacity-60">E-mail</span>
                <span className="font-bold text-sm text-sky-900">contato@nrclean.com.br</span>
              </div>
            </a>
          </div>
        </div>
      </main>

      {/* Sub-Footer */}
      <footer className="h-12 bg-sky-950 flex items-center justify-between px-12 shrink-0 z-50">
        <p className="text-sky-300 text-[10px] uppercase tracking-[0.2em]">© 2024 NR CLEAN Higienização • Todos os direitos reservados</p>
        <div className="flex gap-4 items-center">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
          <span className="text-sky-300 text-[10px] uppercase tracking-[0.2em]">Equipes online na sua região</span>
        </div>
      </footer>
    </div>
  );
}

