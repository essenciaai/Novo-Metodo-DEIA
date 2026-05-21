import React, { useState, useEffect } from 'react';
import { 
  MessageSquare, 
  Calendar, 
  UserCheck, 
  RefreshCw, 
  Bot, 
  CheckCheck, 
  TrendingUp, 
  AlertCircle, 
  ArrowRight, 
  Sparkles, 
  PhoneCall, 
  Layers, 
  Users, 
  ClipboardCheck, 
  ChevronRight, 
  Check, 
  X, 
  ShieldCheck, 
  Activity, 
  Database, 
  Briefcase, 
  Smartphone, 
  MessageCircle, 
  Clock, 
  Laptop
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { LandingHeader } from './components/LandingHeader';
import { LeadFlowSimulator } from './components/LeadFlowSimulator';
import { AntesDepoisWidget } from './components/AntesDepoisWidget';
import { DiagnosticForm } from './components/DiagnosticForm';

export default function App() {
  const [showFloatingCta, setShowFloatingCta] = useState(false);

  // Detect scroll to show floating bottom CTA on mobile
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowFloatingCta(true);
      } else {
        setShowFloatingCta(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToForm = () => {
    const el = document.getElementById('diagnostic-form-wrapper');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-slate-50/70 text-slate-800 antialiased selection:bg-blue-900 selection:text-white">
      {/* Premium Header */}
      <LandingHeader />

      {/* -----------------------------------
      SEÇÃO 1 — HERO
      ----------------------------------- */}
      <section id="hero" className="relative pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden bg-gradient-to-b from-white via-slate-50 to-slate-100">
        {/* Subtle grid pattern background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-35 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Left Info */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 border border-blue-100 rounded-full text-blue-900 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-blue-800 animate-pulse" />
                <span>Exclusivo para Clínicas Ativas</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display text-slate-900 tracking-tight leading-[1.1]">
                Método DEIA™ <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-900 via-indigo-950 to-blue-950">
                  para Clínicas
                </span>
              </h1>

              <h2 className="text-lg sm:text-xl font-medium font-sans text-slate-700 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Estruture um atendimento mais inteligente, organizado e previsível para sua clínica
              </h2>

              <p className="text-slate-500 text-sm md:text-base leading-relaxed max-w-2xl mx-auto lg:mx-0 font-light">
                Com o Método DEIA™, diagnosticamos o fluxo atual de atendimento da sua clínica e implantamos uma solução personalizada com IA, automações e processos inteligentes — de acordo com a realidade da sua operação.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-3">
                <button
                  onClick={handleScrollToForm}
                  id="btn-hero-cta"
                  className="w-full sm:w-auto px-8 py-4 bg-blue-900 hover:bg-slate-900 text-white font-bold rounded-xl text-xs tracking-wider uppercase transition-all duration-300 shadow-md shadow-blue-950/15 cursor-pointer block text-center"
                >
                  Solicitar diagnóstico do atendimento
                </button>
                <div className="flex flex-col items-center sm:items-start text-xs text-slate-400 font-mono">
                  <span className="text-slate-600 font-semibold flex items-center gap-1.5 justify-center sm:justify-start">
                    <CheckCheck className="w-4 h-4 text-emerald-600" /> Diagnóstico Estratégico 1v1
                  </span>
                  <span>Para clínicas com operação ativa e recorrência.</span>
                </div>
              </div>
            </div>

            {/* Hero Right Visual Diagram */}
            <div className="lg:col-span-5 relative mt-8 lg:mt-0">
              <div className="absolute inset-0 bg-blue-100/40 rounded-3xl blur-2xl -z-10 transform rotate-1 scale-105 pointer-events-none"></div>
              
              {/* Composition of the requested visual diagram: Cell, CRM cards, Workflow */}
              <div className="bg-white rounded-3xl p-5 md:p-6 border border-slate-200/80 shadow-2xl relative">
                <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
                    <span className="text-[10px] font-mono font-bold text-slate-400 tracking-wider">MÉTODO DEIA™ WORKFLOW</span>
                  </div>
                  <span className="text-[10px] text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">Ativo</span>
                </div>

                {/* Flow steps: Lead -> Atendimento -> Qualificação -> Agendamento -> Acompanhamento */}
                <div className="space-y-3 font-sans">
                  
                  {/* Lead Step */}
                  <div className="flex items-center justify-between p-2.5 bg-slate-50 border border-slate-100 rounded-xl">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-7 h-7 rounded-lg bg-blue-100 border border-blue-250 flex items-center justify-center text-blue-900 shrink-0">
                        <MessageSquare className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide leading-none block">Etapa 1</span>
                        <h4 className="text-xs font-bold text-slate-700 truncate leading-snug">Lead Chega</h4>
                      </div>
                    </div>
                    <span className="text-[9px] text-slate-500 font-medium bg-white px-2 py-0.5 rounded border border-slate-200">WhatsApp / Direct</span>
                  </div>

                  {/* Connect arrow line */}
                  <div className="flex justify-center ml-6 my-[-4px]">
                    <div className="h-4 w-[2px] bg-indigo-100"></div>
                  </div>

                  {/* Triagem Step */}
                  <div className="flex items-center justify-between p-2.5 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-xl relative">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-white shrink-0">
                        <Bot className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-wide leading-none block">Etapa 2</span>
                        <h4 className="text-xs font-bold text-slate-800 truncate leading-snug">Atendimento Inicial</h4>
                      </div>
                    </div>
                    <span className="text-[9px] text-indigo-700 font-bold bg-indigo-100/60 px-2 py-0.5 rounded">Acolhimento com IA</span>
                  </div>

                  {/* Connect arrow line */}
                  <div className="flex justify-center ml-6 my-[-4px]">
                    <div className="h-4 w-[2px] bg-indigo-100"></div>
                  </div>

                  {/* Qualificação Step */}
                  <div className="flex items-center justify-between p-2.5 bg-slate-50 border border-slate-100 rounded-xl">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-7 h-7 rounded-lg bg-indigo-150 flex items-center justify-center text-indigo-900 shrink-0">
                        <UserCheck className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide leading-none block">Etapa 3</span>
                        <h4 className="text-xs font-bold text-slate-700 truncate leading-snug">Qualificação do Paciente</h4>
                      </div>
                    </div>
                    <span className="text-[9px] text-slate-500 font-medium bg-white px-2 py-0.5 rounded border border-slate-200">Filtro de Convênio</span>
                  </div>

                  {/* Connect arrow line */}
                  <div className="flex justify-center ml-6 my-[-4px]">
                    <div className="h-4 w-[2px] bg-indigo-100"></div>
                  </div>

                  {/* Agendamento Step */}
                  <div className="flex items-center justify-between p-2.5 bg-gradient-to-r from-blue-900 to-indigo-950 text-white rounded-xl">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-7 h-7 rounded-lg bg-cyan-400 flex items-center justify-center text-slate-900 shrink-0">
                        <Calendar className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[10px] text-cyan-300 uppercase font-mono tracking-widest block leading-none">Etapa 4</span>
                        <h4 className="text-xs font-bold text-white truncate leading-snug">Agendamento & Sinc</h4>
                      </div>
                    </div>
                    <span className="text-[9px] text-cyan-950 font-bold bg-cyan-400 px-2 py-0.5 rounded">Com CRM / Agenda</span>
                  </div>

                  {/* Connect arrow line */}
                  <div className="flex justify-center ml-6 my-[-4px]">
                    <div className="h-4 w-[2px] bg-indigo-105"></div>
                  </div>

                  {/* Acompanhamento Step */}
                  <div className="flex items-center justify-between p-2.5 bg-slate-50 border border-slate-100 rounded-xl">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-7 h-7 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-900 shrink-0">
                        <RefreshCw className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide leading-none block">Etapa 5</span>
                        <h4 className="text-xs font-bold text-slate-700 truncate leading-snug">Acompanhamento Ativo</h4>
                      </div>
                    </div>
                    <span className="text-[9px] text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">Roteiro Lembretes</span>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* -----------------------------------
      SEÇÃO 2 — PROBLEMA
      ----------------------------------- */}
      <section id="problema" className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-rose-600 bg-rose-50 px-3 py-1 rounded-full border border-rose-100">
              Sintomas Comuns no Atendimento
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold font-display text-slate-900 mt-3 leading-snug">
              Sua clínica pode estar perdendo oportunidades por falta de estrutura no atendimento
            </h2>
            <div className="w-12 h-1 bg-rose-600 mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-sans">
            
            {/* WhatsApp e Instagram */}
            <div className="p-6 rounded-2xl bg-white border border-slate-150 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 flex items-center justify-center">
                  <Smartphone className="w-5 h-5 text-indigo-600" />
                </div>
                <h3 className="text-base font-bold text-slate-800">Canais Desconectados</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Mensagens chegam simultaneamente por diferentes canais como WhatsApp, Instagram e site sem controle central de histórico.
                </p>
              </div>
            </div>

            {/* Mensagens sem retorno */}
            <div className="p-6 rounded-2xl bg-white border border-slate-150 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-indigo-600" />
                </div>
                <h3 className="text-base font-bold text-slate-800">Falta de Retorno Oportuno</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Sem automação básica, contatos qualificáveis esfriam rapidamente e ficam sem resposta devido à lentidão manual da recepção.
                </p>
              </div>
            </div>

            {/* Agenda desorganizada */}
            <div className="p-6 rounded-2xl bg-white border border-slate-150 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-indigo-600" />
                </div>
                <h3 className="text-base font-bold text-slate-800">Conflitos de Grade e Agenda</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Agendamentos feitos sem sincronia geram janelas ociosas, duplicidade ou esquecimento de horários pelos próprios pacientes.
                </p>
              </div>
            </div>

            {/* Equipe sobrecarregada */}
            <div className="p-6 rounded-2xl bg-white border border-slate-150 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 flex items-center justify-center">
                  <Users className="w-5 h-5 text-indigo-600" />
                </div>
                <h3 className="text-base font-bold text-slate-800">Sobrecarga de Tarefas Manuais</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Sua equipe gasta valioso tempo digitando as mesmas informações de preço, exames e endereço centenas de vezes todos os dias.
                </p>
              </div>
            </div>

            {/* Falta de acompanhamento (Follow-up) */}
            <div className="p-6 rounded-2xl bg-white border border-slate-150 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 flex items-center justify-center">
                  <RefreshCw className="w-5 h-5 text-indigo-600" />
                </div>
                <h3 className="text-base font-bold text-slate-800">Orçamentos Caídos no Esquecimento</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Pacientes em potencial pedem informações, mas após receberem as opções de horários ou valores, caem no esquecimento por falta de reengajamento estratégico.
                </p>
              </div>
            </div>

            {/* Informações espalhadas */}
            <div className="p-6 rounded-xl bg-slate-900 border border-slate-850 shadow-sm text-white flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-slate-805 text-cyan-400 flex items-center justify-center border border-slate-800">
                  <Database className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-cyan-400">Opacidade e Descontrole Gerencial</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Donos de clínicas e gestores não conseguem visualizar métricas de conversão comercial ou a qualidade individual das interações humanas na recepção.
                </p>
              </div>
            </div>

          </div>

          <div className="mt-12 p-6 bg-slate-50 rounded-3xl border border-slate-150 max-w-4xl mx-auto flex items-start gap-4">
            <span className="w-10 h-10 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center font-bold text-lg shrink-0">!</span>
            <div>
              <p className="text-sm md:text-base text-slate-700 font-medium">
                O problema real não está apenas no volume de novos pacientes gerados por publicidade externa.
              </p>
              <p className="text-xs md:text-sm text-slate-500 mt-1 leading-relaxed">
                Está na ausência de uma modelagem bem desenhada de processos que classifique, trie e acompanhe estrategicamente cada lead para converter conversas em agendamentos presenciais.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* -----------------------------------
      SEÇÃO 3 — VIRADA DE POSICIONAMENTO
      ----------------------------------- */}
      <section id="posicionamento" className="py-20 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950 to-indigo-950 pointer-events-none opacity-40"></div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
          
          <div className="max-w-xl mx-auto">
            <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-400 font-mono">Mudança de Paradigma</span>
            <h2 className="text-3xl md:text-4xl font-bold font-display mt-3 leading-snug">
              O problema não é falta de atendimento. É falta de estrutura.
            </h2>
            <div className="w-12 h-1 bg-cyan-400 mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="max-w-3xl mx-auto space-y-4 text-slate-300 text-sm md:text-base leading-relaxed font-light">
            <p>
              A maioria das clínicas tenta resolver falhas no atendimento contratando mais pessoas ou adicionando novas ferramentas.
            </p>
            <p className="font-semibold text-white">
              Mas, sem um processo claro, cada nova ferramenta pode gerar mais complexidade.
            </p>
            <p>
              Por isso, o Método DEIA™ começa antes da automação: primeiro analisamos o fluxo, organizamos as etapas e entendemos onde a tecnologia realmente pode gerar eficiência. Só depois implantamos IA, automações e integrações.
            </p>
          </div>

          <div className="pt-4">
            <div className="inline-block px-6 py-4 bg-slate-950/70 border border-slate-800 rounded-2xl">
              <span className="text-xs text-slate-400 block uppercase font-mono tracking-wider">Premissa do Método</span>
              <strong className="text-lg md:text-xl text-cyan-300 font-display block mt-1">
                “Antes de automatizar, é preciso estruturar.”
              </strong>
            </div>
          </div>

        </div>
      </section>

      {/* -----------------------------------
      SEÇÃO 4 — MÉTODO DEIA™
      ----------------------------------- */}
      <section id="metodo" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              A Fundação Estrutural
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold font-display text-slate-900 mt-3 leading-snug">
              Conheça o Método DEIA™
            </h2>
            <p className="text-sm text-slate-500 mt-2 font-light">
              Quatro etapas para transformar um atendimento desorganizado em uma operação mais previsível, inteligente e escalável.
            </p>
            <div className="w-12 h-1 bg-blue-900 mx-auto mt-4 rounded-full"></div>
          </div>

          {/* Cards model D-E-I-A */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 font-sans">
            
            {/* CARD D */}
            <div className="bg-slate-50 rounded-3xl p-6 border border-slate-150 flex flex-col justify-between glow-interactive relative overflow-hidden group">
              <div className="absolute top-0 right-0 text-slate-100 text-9xl font-extrabold select-none pointer-events-none group-hover:text-slate-200/80 transition-colors font-display z-0 -mr-4 -mt-8">
                D
              </div>
              <div className="space-y-6 relative z-10">
                <span className="w-11 h-11 rounded-2xl bg-blue-900 text-white font-black text-lg flex items-center justify-center font-display shadow-sm">
                  D
                </span>
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-slate-900 font-display">Diagnóstico</h3>
                  <div className="flex items-center gap-1.5 text-xs text-blue-800 font-semibold mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                    <span>Análise Operacional</span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed block">
                    Identificamos onde sua clínica perde oportunidades, tempo e eficiência ao longo do processo de atendimento.
                  </p>
                </div>
              </div>
            </div>

            {/* CARD E */}
            <div className="bg-slate-50 rounded-3xl p-6 border border-slate-150 flex flex-col justify-between glow-interactive relative overflow-hidden group">
              <div className="absolute top-0 right-0 text-slate-100 text-9xl font-extrabold select-none pointer-events-none group-hover:text-slate-200/80 transition-colors font-display z-0 -mr-4 -mt-8">
                E
              </div>
              <div className="space-y-6 relative z-10">
                <span className="w-11 h-11 rounded-2xl bg-blue-900 text-white font-black text-lg flex items-center justify-center font-display shadow-sm">
                  E
                </span>
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-slate-900 font-display">Engajamento</h3>
                  <div className="flex items-center gap-1.5 text-xs text-blue-800 font-semibold mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                    <span>Conexão e Triagem</span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed block">
                    Estruturamos o fluxo para que os leads sejam atendidos, qualificados e direcionados corretamente.
                  </p>
                </div>
              </div>
            </div>

            {/* CARD I */}
            <div className="bg-slate-50 rounded-3xl p-6 border border-slate-150 flex flex-col justify-between glow-interactive relative overflow-hidden group">
              <div className="absolute top-0 right-0 text-slate-100 text-9xl font-extrabold select-none pointer-events-none group-hover:text-slate-200/80 transition-colors font-display z-0 -mr-4 -mt-8">
                I
              </div>
              <div className="space-y-6 relative z-10">
                <span className="w-11 h-11 rounded-2xl bg-blue-900 text-white font-black text-lg flex items-center justify-center font-display shadow-sm">
                  I
                </span>
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-slate-900 font-display">Inteligência</h3>
                  <div className="flex items-center gap-1.5 text-xs text-blue-800 font-semibold mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                    <span>IA e Decisão</span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed block">
                    Transformamos dados, conversas e interações em informações úteis para melhorar decisões, acompanhamento e performance.
                  </p>
                </div>
              </div>
            </div>

            {/* CARD A */}
            <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800 text-white flex flex-col justify-between glow-interactive relative overflow-hidden group">
              <div className="absolute top-0 right-0 text-slate-800/50 text-9xl font-extrabold select-none pointer-events-none group-hover:text-slate-750/80 transition-colors font-display z-0 -mr-4 -mt-8">
                A
              </div>
              <div className="space-y-6 relative z-10">
                <span className="w-11 h-11 rounded-2xl bg-cyan-400 text-slate-950 font-black text-lg flex items-center justify-center font-display shadow-sm">
                  A
                </span>
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-white font-display">Autonomia</h3>
                  <div className="flex items-center gap-1.5 text-xs text-cyan-405 font-semibold mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-405"></span>
                    <span>Libertação do Operacional</span>
                  </div>
                  <p className="text-xs text-slate-350 leading-relaxed block">
                    Criamos uma operação que acompanha, organiza e recupera oportunidades continuamente, reduzindo tarefas manuais.
                  </p>
                </div>
              </div>
            </div>

          </div>

          <div className="pt-16 max-w-4xl mx-auto text-center">
            <p className="text-slate-500 text-xs font-mono uppercase tracking-widest">Abaixo veja a simulação interativa deste ecossistema em ação</p>
            <div className="mt-4">
              {/* Dynamic Live Lead Flow Simulator */}
              <LeadFlowSimulator />
            </div>
          </div>

        </div>
      </section>

      {/* -----------------------------------
      SEÇÃO 5 — DIFERENCIAÇÃO
      ----------------------------------- */}
      <section id="diferenciacao" className="py-20 bg-slate-50 border-y border-slate-150">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                Abordagem Sob Medida
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold font-display text-slate-900 tracking-tight leading-snug">
                O DEIA™ não é um chatbot pronto. É um método para construir a solução certa.
              </h2>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed font-light">
                Cada clínica tem uma rotina diferente, canais diferentes, equipe diferente e etapas diferentes até o agendamento.
              </p>
              
              <div className="space-y-3.5 pt-2">
                <div className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-blue-50 border border-blue-150 flex items-center justify-center font-bold text-xs text-blue-900 shrink-0 mt-0.5">1</span>
                  <p className="text-xs text-slate-650 leading-relaxed">
                    <strong>Nós nunca começamos pela ferramenta:</strong> O software de automação isolado é inútil sem direcionamento de fluxo. Começamos sempre diagnosticando a realidade da secretária e dos canais.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-blue-50 border border-blue-150 flex items-center justify-center font-bold text-xs text-blue-900 shrink-0 mt-0.5">2</span>
                  <p className="text-xs text-slate-650 leading-relaxed">
                    <strong>Desenhamos seu fluxo de conversão ideal:</strong> Alinhamos os gatilhos de IA para direcionar o convênio adequado para o médico correto, de acordo com as preferências do corpo clínico.
                  </p>
                </div>
              </div>

              <div className="pt-4">
                <div className="inline-flex items-center gap-3 p-3 bg-white border border-slate-200 rounded-xl shadow-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-600 shrink-0"></span>
                  <span className="text-xs font-bold font-display text-slate-800 uppercase tracking-widest">
                    O MÉTODO ORIENTA A ESTRATÉGIA. A TECNOLOGIA EXECUTA O PROCESSO.
                  </span>
                </div>
              </div>
            </div>

            {/* Right Interactive Comparison Switcher */}
            <div className="lg:col-span-6">
              <AntesDepoisWidget />
            </div>

          </div>
        </div>
      </section>

      {/* -----------------------------------
      SEÇÃO 6 — O QUE PODE SER IMPLANTADO
      ----------------------------------- */}
      <section id="tecnologia" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Recursos de Próxima Geração
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold font-display text-slate-900 mt-3 leading-snug">
              A tecnologia é implantada a partir do método
            </h2>
            <p className="text-sm text-slate-500 mt-2 font-light">
              Depois do diagnóstico, a solução de atendimento inteligente pode incluir os recursos mais adequados para a realidade da sua clínica.
            </p>
            <div className="w-12 h-1 bg-blue-900 mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Grid of cards of what can be deployed (use the "pode incluir" phrasing as requested) */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans">
              
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-150 space-y-1.5 flex flex-col justify-between">
                <h4 className="text-xs font-bold text-slate-800 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
                  Atendimento Inicial com IA
                </h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Pode incluir resposta automatizada e empática em menos de 15 segundos no WhatsApp e Direct, 24 horas por dia.
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-150 space-y-1.5 flex flex-col justify-between">
                <h4 className="text-xs font-bold text-slate-800 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
                  Qualificação Automática de Leads
                </h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Pode incluir triagem inteligente de plano de saúde, sintomas preliminares e região antes de acionar a equipe médica.
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-150 space-y-1.5 flex flex-col justify-between">
                <h4 className="text-xs font-bold text-slate-800 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
                  Respostas Padronizadas de IA
                </h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Pode incluir geração automática de respostas idênticas às regras e diretrizes científicas da sua clínica.
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-150 space-y-1.5 flex flex-col justify-between">
                <h4 className="text-xs font-bold text-slate-800 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
                  Coleta de Dados Estruturados
                </h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Pode incluir coleta estruturada de registros (RG, Nome, Telefone, CPF) para preenchimento de cadastro clínico prévio.
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-150 space-y-1.5 flex flex-col justify-between">
                <h4 className="text-xs font-bold text-slate-800 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
                  CRM e Funil Comercial
                </h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Pode incluir organização sistemática de todos os pacientes em painéis de negociação de fácil visualização gerencial.
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-150 space-y-1.5 flex flex-col justify-between">
                <h4 className="text-xs font-bold text-slate-800 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
                  Agendamento Automatizado
                </h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Pode incluir envio inteligente de links de livre-agendamento ou reservas integradas com a agenda médica.
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-150 space-y-1.5 flex flex-col justify-between">
                <h4 className="text-xs font-bold text-slate-800 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
                  Follow-up de Oportunidades
                </h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Pode incluir sequência configurada de lembretes pós consulta, resgates ativos de orçamentos e mensagens em datas festivas.
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-150 space-y-1.5 flex flex-col justify-between">
                <h4 className="text-xs font-bold text-slate-800 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
                  Dashboard e Métricas Comerciais
                </h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Pode incluir visualização real de quantos leads agendaram e o rendimento global por cada especialista.
                </p>
              </div>

            </div>

            {/* Simulado Dashboard UI right aligned */}
            <div className="lg:col-span-5 bg-slate-900 text-white rounded-3xl p-6 border border-slate-800 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none"></div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-rose-100/10">
                  <span className="text-[10px] uppercase tracking-widest text-[#a5f3fc]">Simulação do Dashboard Gerencial</span>
                  <span className="text-[10px] text-slate-400">Tempo Real</span>
                </div>

                <div className="space-y-3">
                  <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">TAXA DE CONVERSÃO EXCLUSIVA</span>
                    <div className="text-xl font-bold font-display text-[#a5f3fc] mt-1">42.8%</div>
                    <span className="text-[8px] text-emerald-400 font-semibold block mt-0.5">▲ +12% vs. canais manuais anteriores</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800">
                      <span className="text-[9px] text-slate-400 block">Leads Atendidos</span>
                      <strong className="text-sm text-white font-display block mt-0.5">854</strong>
                    </div>
                    <div className="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800">
                      <span className="text-[9px] text-slate-400 block">Agendados Ativamente</span>
                      <strong className="text-sm text-[#34d399] font-display block mt-0.5">365</strong>
                    </div>
                  </div>

                  <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800 space-y-2">
                    <span className="text-[10px] text-slate-400 uppercase font-mono block">Monitoramento de Alocação de Médicos</span>
                    <div className="space-y-1.5 text-[10px]">
                      <div className="flex justify-between items-center text-slate-300">
                        <span>Cardio Clin</span>
                        <span className="font-bold">120 agendados</span>
                      </div>
                      <div className="flex justify-between items-center text-slate-300">
                        <span>Dermato Clin</span>
                        <span className="font-bold">189 agendados</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-6 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                <span>Integração de prontuários</span>
                <span className="text-[#a5f3fc] font-bold">100% Personalizado</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* -----------------------------------
      SEÇÃO 7 — COMO FUNCIONA A IMPLANTAÇÃO
      ----------------------------------- */}
      <section id="processo" className="py-20 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Passo a Passo Estruturado
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold font-display text-slate-900 mt-3 leading-snug">
              Como funciona o processo de implantação
            </h2>
            <div className="w-12 h-1 bg-blue-900 mx-auto mt-4 rounded-full"></div>
          </div>

          {/* Timeline - horizontal on desktop, vertical on mobile */}
          <div className="relative font-sans pt-4 max-w-5xl mx-auto">
            {/* Desktop central connector line */}
            <div className="hidden lg:block absolute left-0 right-0 top-1/2 h-[2px] bg-slate-200 -translate-y-4"></div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 relative z-10">
              
              {/* Etapa 1 */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 relative flex flex-col justify-between hover:border-blue-400 transition-colors">
                <div className="space-y-3">
                  <div className="w-8 h-8 rounded-full bg-blue-900 text-white font-bold flex items-center justify-center text-xs">
                    1
                  </div>
                  <h4 className="text-sm font-bold text-slate-800 uppercase tracking-tight">1. Diagnóstico</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Analisamos como os contatos chegam, como são respondidos pelo time e onde exatamente existem gargalos operacionais.
                  </p>
                </div>
              </div>

              {/* Etapa 2 */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 relative flex flex-col justify-between hover:border-blue-400 transition-colors">
                <div className="space-y-3">
                  <div className="w-8 h-8 rounded-full bg-blue-900 text-white font-bold flex items-center justify-center text-xs">
                    2
                  </div>
                  <h4 className="text-sm font-bold text-slate-800 uppercase tracking-tight">2. Mapeamento</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Identificamos as principais etapas manuais fáceis de perder, falhas graves de acompanhamento e oportunidades seguras de automação.
                  </p>
                </div>
              </div>

              {/* Etapa 3 */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 relative flex flex-col justify-between hover:border-blue-400 transition-colors">
                <div className="space-y-3">
                  <div className="w-8 h-8 rounded-full bg-blue-900 text-white font-bold flex items-center justify-center text-xs">
                    3
                  </div>
                  <h4 className="text-sm font-bold text-slate-800 uppercase tracking-tight">3. Desenho</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Criamos um fluxo personalizado e específico de atendimento com a cara operacional e médica da sua clínica.
                  </p>
                </div>
              </div>

              {/* Etapa 4 */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 relative flex flex-col justify-between hover:border-blue-400 transition-colors">
                <div className="space-y-3">
                  <div className="w-8 h-8 rounded-full bg-blue-900 text-white font-bold flex items-center justify-center text-xs">
                    4
                  </div>
                  <h4 className="text-sm font-bold text-slate-800 uppercase tracking-tight">4. Implantação</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Configuramos de forma pontual a IA, as automações comerciais, o CRM, as integrações de agenda e outras rotinas necessárias.
                  </p>
                </div>
              </div>

              {/* Etapa 5 */}
              <div className="bg-slate-900 text-white p-5 rounded-2xl border border-slate-800 relative flex flex-col justify-between hover:border-cyan-405 transition-colors">
                <div className="space-y-3">
                  <div className="w-8 h-8 rounded-full bg-cyan-400 text-slate-950 font-bold flex items-center justify-center text-xs">
                    5
                  </div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-tight">5. Evolução</h4>
                  <p className="text-xs text-slate-350 leading-relaxed">
                    Acompanhamos o funcionamento das primeiras semanas, coletamos feedbacks e ajustamos o fluxo para melhorar a conversão continuamente.
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* -----------------------------------
      SEÇÕES 8 & 9 — PARA QUEM É vs. PARA QUEM NÃO É
      ----------------------------------- */}
      <section id="para-quem" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Critérios de Parceria
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold font-display text-slate-900 mt-3 leading-snug">
              O Método DEIA™ é para a sua clínica?
            </h2>
            <p className="text-sm text-slate-500 mt-2 font-light">
              Nossa abordagem exige uma mínima estrutura operacional para gerar resultados excelentes.
            </p>
            <div className="w-12 h-1 bg-blue-900 mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start max-w-5xl mx-auto font-sans">
            
            {/* PARA QUEM É CARD */}
            <div className="bg-slate-50 rounded-3xl p-6 md:p-8 border border-slate-200">
              <h3 className="text-lg font-bold text-slate-900 font-display flex items-center gap-2 mb-6 pb-4 border-b border-slate-200/60">
                <span className="w-6 h-6 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center font-black">✓</span>
                Este método É O IDEAL para clínicas que:
              </h3>

              <ul className="space-y-4 text-xs text-slate-650">
                <li className="flex gap-2.5 items-start">
                  <CheckCheck className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span>Recebem leads qualificados pelo WhatsApp, Instagram, fono, indicação ou site de forma recorrente.</span>
                </li>
                <li className="flex gap-2.5 items-start">
                  <CheckCheck className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span>Têm um volume recorrente de novas mensagens ou tentativas de agendamento por dia.</span>
                </li>
                <li className="flex gap-2.5 items-start">
                  <CheckCheck className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span>Possuem equipe de recepção ativa ou administrativa interessada em otimizar tempo de atendimento físico.</span>
                </li>
                <li className="flex gap-2.5 items-start">
                  <CheckCheck className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span>Sentem constante dificuldade em acompanhar todos os contatos que expressam interesse de primeira.</span>
                </li>
                <li className="flex gap-2.5 items-start">
                  <CheckCheck className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span>Desejam reduzir o desperdício de tempo manual com tarefas burocráticas repetitivas de atendimento.</span>
                </li>
                <li className="flex gap-2.5 items-start">
                  <CheckCheck className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span>Buscam de forma proeminente mais controle, previsibilidade e segurança sobre os agendamentos e retornos.</span>
                </li>
                <li className="flex gap-2.5 items-start">
                  <CheckCheck className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span>Desejam implantar IA e automações de forma focada e personalizada à sua exata realidade.</span>
                </li>
              </ul>

              <div className="mt-8 p-3.5 bg-indigo-50 border border-indigo-100/60 rounded-xl">
                <p className="text-[11px] text-indigo-900 leading-normal">
                  💡 <strong>Recomendado:</strong> Indicado estritamente para clínicas de medicina, odontologia, estética e multidisciplinares com operação comercial ativa e demanda diária.
                </p>
              </div>
            </div>

            {/* PARA QUEM NÃO É CARD */}
            <div className="bg-slate-50/50 rounded-3xl p-6 md:p-8 border border-slate-205">
              <h3 className="text-lg font-bold text-slate-800 font-display flex items-center gap-2 mb-6 pb-4 border-b border-slate-200/40">
                <span className="w-6 h-6 rounded-lg bg-rose-50 text-rose-700 flex items-center justify-center font-bold">✕</span>
                Este método PODE NÃO SER o ideal para clínicas que:
              </h3>

              <ul className="space-y-4 text-xs text-slate-500">
                <li className="flex gap-2.5 items-start">
                  <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>Estão no início absoluto da operação e possuem pouco ou nenhum tráfego qualificado de pacientes.</span>
                </li>
                <li className="flex gap-2.5 items-start">
                  <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>Recebem pouquíssimos contatos diários por mensagem (comunicação orgânica de baixíssima demanda).</span>
                </li>
                <li className="flex gap-2.5 items-start">
                  <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>Buscam apenas uma ferramenta de bot pré-configurada baratíssima ou simples gerador de link.</span>
                </li>
                <li className="flex gap-2.5 items-start">
                  <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>Não contam com nenhuma estrutura de atendimento mínima e pretendem terceirizar 100% à tecnologia sem supervisão.</span>
                </li>
                <li className="flex gap-2.5 items-start">
                  <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>Não desejam revisar ou alterar as etapas físicas atuais do seu atendimento antes de usar novos softwares.</span>
                </li>
              </ul>

              <div className="mt-14 p-3.5 bg-slate-100 rounded-xl text-[11px] text-slate-500 leading-relaxed">
                O Método DEIA™ foi criado exclusivamente para quem entende que a tecnologia serve para amplificar e potencializar processos bem definidos.
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* -----------------------------------
      SEÇÃO 10 — O QUE MUDA NA PRÁTICA
      ----------------------------------- */}
      <section id="beneficios" className="py-20 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Qualidade de Entrega
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold font-display text-slate-900 mt-3 leading-snug">
              O que muda na prática clínica
            </h2>
            <p className="text-sm text-slate-500 mt-2 font-light">
              Com um atendimento mais estruturado, sua clínica ganha clareza, controle absoluto e previsibilidade real na operação.
            </p>
            <div className="w-12 h-1 bg-blue-900 mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch max-w-5xl mx-auto font-sans">
            
            {/* Antes situation listing */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 flex flex-col justify-between">
              <div className="space-y-4">
                <span className="text-xs font-bold text-rose-600 uppercase tracking-wider bg-rose-50 px-2.5 py-1 rounded">SITUAÇÃO COMUM (DESORGANIZADA)</span>
                <ul className="space-y-3.5 text-xs text-slate-600">
                  <li className="flex gap-2 items-start">
                    <span className="text-rose-600 font-bold shrink-0">✕</span>
                    <span>Pacientes ficam minutos ou horas sem resposta inicial qualificável, esfriando e buscando consultórios concorrentes.</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <span className="text-rose-600 font-bold shrink-0">✕</span>
                    <span>A recepção está constantemente exausta com dúvidas de localização, preços e plano, irritando-se e deixando de fazer ligações de valor.</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <span className="text-rose-600 font-bold shrink-0">✕</span>
                    <span>Pacientes que receberam proposta de horário, mas não responderam, são totalmente esquecidos do funil comercial da recepção.</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <span className="text-rose-600 font-bold shrink-0">✕</span>
                    <span>Falta de centralização de métricas: nenhuma gerência consegue apurar os números de faturamento reais das campanhas de tráfego.</span>
                  </li>
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 text-xs text-slate-400">
                Retorno Operacional e financeiro instável.
              </div>
            </div>

            {/* Depois with DEIA */}
            <div className="bg-gradient-to-br from-blue-900 to-indigo-950 text-white rounded-3xl p-6 flex flex-col justify-between shadow-xl">
              <div className="space-y-4">
                <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider bg-slate-950/60 px-2.5 py-1 rounded inline-block">MÉTODO DEIA™ (PREVISÍVEL)</span>
                <ul className="space-y-3.5 text-xs text-slate-200">
                  <li className="flex gap-2 items-start">
                    <span className="text-cyan-400 font-bold shrink-0">✓</span>
                    <span>Atendimento acolhedor e ágil em menos de 15s. O lead sente-se cuidado e direcionado imediatamente pela marca.</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <span className="text-cyan-400 font-bold shrink-0">✓</span>
                    <span>Respostas padronizadas de IA lidam perfeitamente com 80% das dúvidas comuns de preparos de exames, endereços e convênios.</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <span className="text-cyan-400 font-bold shrink-0">✓</span>
                    <span>Fluxo automático de reengajamento ativo contata amigavelmente o lead pós-orçamento em 24h para aumentar conversões.</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <span className="text-cyan-400 font-bold shrink-0">✓</span>
                    <span>Fácil visualização em dashboards de CRM: saiba exatamente quais mídias dão maior agendamento em cada consultório.</span>
                  </li>
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-indigo-900 text-xs text-slate-350">
                Operação gerencial sob controle e crescimento constante.
              </div>
            </div>

          </div>

          {/* Warning regarding no magic results */}
          <p className="text-center text-xs text-slate-400 mt-8 max-w-xl mx-auto">
            *Nós não prometemos milagres como "faturamento garantido" ou "agenda lotada indestrutível". Nossos benefícios são focados na otimização operacional, eficiência comercial e melhor controle corporativo da sua clínica.
          </p>

        </div>
      </section>

      {/* -----------------------------------
      SEÇÃO 11 — PROVA DE VALOR / AUTORIDADE
      ----------------------------------- */}
      <section id="autoridade" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900 rounded-3xl p-6 md:p-12 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-950 to-slate-900 pointer-events-none opacity-45"></div>
            
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-8 space-y-4">
                <span className="text-xs uppercase font-mono tracking-widest text-cyan-400 font-bold">Visão de Engenharia Operacional</span>
                <h2 className="text-3xl md:text-4xl font-bold font-display leading-snug">
                  Não é só automação. É método.
                </h2>
                <div className="h-0.5 w-16 bg-cyan-400"></div>
                <p className="text-sm md:text-base text-slate-300 leading-relaxed font-light">
                  Diferente de soluções que apenas instalam ferramentas e softwares de chatbot complexos, o Método DEIA™ começa entendendo e estruturando a operação física de atendimento do seu consultório ou clínica de saúde.
                </p>
                <p className="text-sm md:text-base text-slate-300 leading-relaxed font-light">
                  A tecnologia entra puramente para dar suporte a um processo bem desenhado — não para acelerar um fluxo desorganizado. É isso que permite criar uma operação saudável, altamente inteligente, previsível e escalável para apoiar seus médicos.
                </p>
              </div>

              <div className="lg:col-span-4 bg-slate-950/60 p-6 rounded-2xl border border-slate-800 flex flex-col justify-center text-center space-y-4">
                <blockquote className="italic text-xs text-slate-300 leading-loose">
                  "Automação de atendimento implantada sem processo claro apenas acelera de forma catastrófica a desorganização interna da sua recepção."
                </blockquote>
                <div className="pt-2">
                  <span className="font-bold text-cyan-400 block text-xs">EssencIA Automações</span>
                  <span className="text-[10px] text-slate-400 uppercase">Consultoria Estratégica em Clínicas</span>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* -----------------------------------
      SEÇÃO 12 — CTA FINAL & FORMULÁRIO DE DIAGNÓSTICO
      ----------------------------------- */}
      <section id="diagnostico-form-section" className="py-20 bg-slate-100 border-t border-slate-205">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Interactive Form Component containing instant diagnosis simulation feedback */}
          <DiagnosticForm />

        </div>
      </section>

      {/* -----------------------------------
      RODAPÉ
      ----------------------------------- */}
      <footer className="bg-slate-950 text-slate-400 font-sans py-12 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center border-b border-slate-900 pb-8 mb-8">
            
            {/* Left */}
            <div className="md:col-span-6 space-y-2 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-900 flex items-center justify-center font-bold text-white text-xs">
                  DE
                </div>
                <span className="text-white font-bold tracking-tight">Método DEIA™</span>
              </div>
              <p className="text-xs text-slate-500 max-w-sm mx-auto md:mx-0">
                Metodologia particular de diagnóstico, estruturação e implantação de atendimento inteligente para consultórios e clínicas de alta demanda.
              </p>
            </div>

            {/* Right link and policy */}
            <div className="md:col-span-6 flex flex-col items-center md:items-end space-y-3">
              <div className="flex gap-4 text-xs">
                <span className="text-yellow-650/80 font-bold border border-yellow-800/10 px-2 py-0.5 rounded bg-yellow-950/20 text-[9.5px]">EssencIA Automações Inteligentes</span>
              </div>
              <div className="flex flex-wrap justify-center gap-4 text-xs text-slate-500">
                <a href="#hero" className="hover:text-white transition-colors">Voltar ao topo</a>
                <span>|</span>
                <span className="cursor-not-allowed">Política de Privacidade</span>
                <span>|</span>
                <span className="cursor-not-allowed">Termos de Uso</span>
              </div>
            </div>

          </div>

          <div className="flex flex-col md:flex-row items-center justify-between text-[11px] text-slate-600 gap-4">
            <p>
              © 2026 EssencIA Automações Inteligentes. Todos os direitos reservados.
            </p>
            <p className="font-mono text-[9px] uppercase tracking-wider">
              Diagnóstico estratégico conduzido sem obrigação de compra de softwares específicos.
            </p>
          </div>
        </div>
      </footer>

      {/* -----------------------------------
      MOBILE FLOATING BOTOM ACTION BAR (REQUIRED IN SPEC)
      ----------------------------------- */}
      <AnimatePresence>
        {showFloatingCta && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            className="md:hidden fixed bottom-4 left-4 right-4 z-40 bg-white rounded-2xl shadow-xl border border-slate-205/90 p-3 h-16 flex items-center justify-between font-sans"
          >
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-900 flex items-center justify-center text-white text-xs font-bold shrink-0">
                D
              </div>
              <div>
                <span className="text-[11px] font-bold text-slate-800 block leading-3">Método DEIA™</span>
                <span className="text-[9px] text-slate-450 block leading-3 shrink-0">Diagnóstico Estratégico</span>
              </div>
            </div>

            <button
              onClick={handleScrollToForm}
              id="btn-floating-mobile-cta"
              className="bg-blue-900 hover:bg-slate-900 text-white text-[11px] font-extrabold uppercase px-4 py-2.5 rounded-lg tracking-wide transition-colors"
            >
              Agendar Diagnóstico
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

