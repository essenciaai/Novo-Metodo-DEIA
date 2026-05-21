import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, UserCheck, Calendar, RefreshCw, Bot, Check, CheckSquare, Send, Award, Phone } from 'lucide-react';

interface FlowStep {
  id: string;
  label: string;
  icon: React.ElementType;
  title: string;
  description: string;
  badge: string;
  color: string;
}

const steps: FlowStep[] = [
  {
    id: 'lead',
    label: '1. Lead chega',
    icon: MessageSquare,
    title: 'Ponto de Contato Inicial',
    description: 'O paciente entra em contato motivado por anúncios, redes sociais ou indicação. A conversa chega centralizada e imediata.',
    badge: 'Canal Único',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 'atendimento',
    label: '2. Triagem e Acolhimento',
    icon: Bot,
    title: 'Primeira Resposta Inteligente',
    description: 'Baseado nas diretrizes do Método DEIA™, uma IA sintonizada com o tom da sua clínica acolhe o paciente em segundos, sem robótica genérica.',
    badge: 'Tempo de Resposta: < 15s',
    color: 'from-blue-600 to-indigo-600',
  },
  {
    id: 'qualificacao',
    label: '3. Qualificação Clínica',
    icon: UserCheck,
    title: 'Identificação de Necessidades',
    description: 'Sondagem estratégica de sintomas, planos de saúde ou particular, e preferência de horários de forma humanizada.',
    badge: 'Dados Estruturados',
    color: 'from-indigo-600 to-violet-600',
  },
  {
    id: 'agendamento',
    label: '4. Agendamento Automático',
    icon: Calendar,
    title: 'Sincronização com o Sistema',
    description: 'Conversão da consulta ativa integrando diretamente com a agenda do corpo médico, sem fricção ou ligações excessivas.',
    badge: 'Confirmação Direta',
    color: 'from-violet-600 to-purple-600',
  },
  {
    id: 'acompanhamento',
    label: '5. Follow-up e Lembrete',
    icon: RefreshCw,
    title: 'Cuidado Contínuo',
    description: 'Lembretes profissionais de consulta, orientações de preparo de exames e resgate ativo de pacientes ausentes.',
    badge: 'Engajamento Ativo',
    color: 'from-emerald-600 to-teal-600',
  }
];

export function LeadFlowSimulator() {
  const [activeStepId, setActiveStepId] = useState<string>('lead');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  // Auto alternation
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setActiveStepId((prev) => {
        const currentIndex = steps.findIndex((s) => s.id === prev);
        const nextIndex = (currentIndex + 1) % steps.length;
        return steps[nextIndex].id;
      });
    }, 4500);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const activeStep = steps.find((s) => s.id === activeStepId) || steps[0];

  // Render mock content inside a high-fidelity phone and CRM card split
  const renderPhonePreview = () => {
    switch (activeStepId) {
      case 'lead':
        return (
          <div className="flex flex-col h-full bg-slate-900 text-white font-sans rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-700/50">
            {/* Header */}
            <div className="bg-slate-800 p-3 flex items-center justify-between border-b border-slate-700">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-[10px] font-bold">ME</div>
                <div>
                  <h4 className="text-xs font-semibold leading-3">Dra. Amanda Costa</h4>
                  <span className="text-[9px] text-emerald-400">● Online</span>
                </div>
              </div>
              <Phone className="w-4 h-4 text-slate-400" />
            </div>
            {/* Chat Body */}
            <div className="flex-1 p-3 space-y-3 overflow-y-auto text-xs bg-slate-950/95 flex flex-col justify-end">
              <span className="text-center text-[9px] text-slate-500 my-1 block">HOJE</span>
              <motion.div 
                initial={{ opacity: 0, y: 10 }} 
                animate={{ opacity: 1, y: 0 }}
                className="bg-slate-800 text-slate-100 p-2.5 rounded-2xl rounded-tl-none max-w-[85%] self-start"
              >
                Olá! Gostaria de saber se vocês têm horário de consulta com a ginecologista para esta semana ainda? Meu nome é Julia.
                <span className="text-[8px] text-slate-400 block text-right mt-1">14:32</span>
              </motion.div>
            </div>
            {/* Footer Input */}
            <div className="p-2.5 bg-slate-900 border-t border-slate-800 flex items-center gap-2">
              <div className="flex-1 h-7 bg-slate-800 rounded-full px-3 text-[10px] text-slate-400 flex items-center">Digitando...</div>
              <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center"><Send className="w-3.5 h-3.5 text-white" /></div>
            </div>
          </div>
        );
      case 'atendimento':
        return (
          <div className="flex flex-col h-full bg-slate-900 text-white font-sans rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-700/50">
            <div className="bg-slate-800 p-3 flex items-center justify-between border-b border-slate-700">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-[10px] font-semibold">AC</div>
                <div>
                  <h4 className="text-xs font-semibold leading-3">Dra. Amanda Costa</h4>
                  <span className="text-[9px] text-emerald-400">● Assistente Virtual Ativo</span>
                </div>
              </div>
              <Phone className="w-4 h-4 text-slate-400" />
            </div>
            <div className="flex-1 p-3 space-y-3 overflow-y-auto text-xs bg-slate-950/95 flex flex-col justify-end">
              <div className="bg-slate-800 text-slate-100 p-2.5 rounded-2xl rounded-tl-none max-w-[85%] self-start">
                Olá! Gostaria de saber se vocês têm horário de consulta com a ginecologista para esta semana?
              </div>
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-blue-600/90 text-white p-2.5 rounded-2xl rounded-tr-none max-w-[85%] self-end shadow-md"
              >
                Olá Julia, seja muito bem-vinda à clínica! Sou o assistente digital da Dra. Amanda. 

                Temos sim! Para te ajudar a encontrar o melhor encaixe, prefere um atendimento no período da manhã ou tarde?
                <span className="text-[8px] text-blue-200 block text-right mt-1">14:32 (Atendimento Inteligente)</span>
              </motion.div>
            </div>
            <div className="p-2.5 bg-slate-900 border-t border-slate-800 flex items-center gap-2">
              <div className="flex-1 h-7 bg-slate-800 rounded-full px-3 text-[10px] text-slate-400 flex items-center">Aguardando resposta do lead...</div>
            </div>
          </div>
        );
      case 'qualificacao':
        return (
          <div className="flex flex-col h-full bg-slate-900 text-white font-sans rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-700/50">
            <div className="bg-slate-800 p-3 flex items-center justify-between border-b border-slate-700">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-[10px] font-semibold">AC</div>
                <div>
                  <h4 className="text-xs font-semibold leading-3">Dra. Amanda Costa</h4>
                  <span className="text-[9px] text-emerald-400">● Qualificação e Escuta</span>
                </div>
              </div>
            </div>
            <div className="flex-1 p-3 space-y-3 overflow-y-auto text-xs bg-slate-950/95 flex flex-col justify-end">
              <div className="bg-blue-600/90 text-white p-2.5 rounded-2xl rounded-tr-none max-w-[85%] self-end">
                ...Como prefere atendimento no período da manhã ou tarde?
              </div>
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-slate-800 text-slate-100 p-2.5 rounded-2xl rounded-tl-none max-w-[85%] self-start"
              >
                Prefiro de manhã, se possível na quinta. Vocês aceitam SulAmérica ou é apenas consulta particular?
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-blue-600/90 text-white p-2.5 rounded-2xl rounded-tr-none max-w-[85%] self-end"
              >
                Ótima escolha, Julia! Atendemos SulAmérica Saúde sim. 

                Para agilizarmos, seria sua primeira consulta preventiva na clínica ou é retorno para exames?
                <span className="text-[8px] text-blue-200 block text-right mt-1">14:33</span>
              </motion.div>
            </div>
            <div className="p-2.5 bg-slate-900 border-t border-slate-800 flex text-[9px] text-slate-500 justify-center">
              ✓ Leads qualificados de acordo com a especialidade
            </div>
          </div>
        );
      case 'agendamento':
        return (
          <div className="flex flex-col h-full bg-slate-900 text-white font-sans rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-700/50">
            <div className="bg-slate-800 p-3 flex items-center justify-between border-b border-slate-700">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-[10px] font-semibold">AC</div>
                <div>
                  <h4 className="text-xs font-semibold leading-3">Dra. Amanda Costa</h4>
                  <span className="text-[9px] text-indigo-400">✓ Sincronização de Agenda</span>
                </div>
              </div>
            </div>
            <div className="flex-1 p-3 space-y-2 overflow-y-auto text-xs bg-slate-950/95 flex flex-col justify-end">
              <div className="bg-slate-800 text-slate-100 p-2.5 rounded-2xl rounded-tl-none max-w-[85%] self-start">
                Isso, é preventiva de rotina anual.
              </div>
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-blue-600/90 text-white p-2.5 rounded-2xl rounded-tr-none max-w-[85%] self-end"
              >
                Excelente, Julia! Consegui reservar para você na **Quinta-feira, dia 24/05, às 09:30h**.

                Já registrei em nossa agenda sob o plano SulAmérica. Você receberá um e-mail com as diretrizes da consulta. Deseja confirmar?
                <span className="text-[8px] text-blue-200 block text-right mt-1">14:34</span>
              </motion.div>
              <div className="bg-emerald-950/60 border border-emerald-500/30 p-2 rounded-lg text-[10px] text-emerald-300">
                <div className="font-semibold flex items-center gap-1.5 text-emerald-400">
                  <CheckSquare className="w-3.5 h-3.5" /> AGENDADO COM SUCESSO
                </div>
                Juliana S. Costa — Quinta-feira 09:30h
              </div>
            </div>
            <div className="p-2.5 bg-slate-900 border-t border-slate-800 text-center text-[10px] text-blue-400 font-semibold">
              Sincronizado via API com Prontuário/CRM
            </div>
          </div>
        );
      case 'acompanhamento':
        return (
          <div className="flex flex-col h-full bg-slate-900 text-white font-sans rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-700/50">
            <div className="bg-slate-800 p-3 flex items-center justify-between border-b border-slate-700">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-[10px] font-semibold">AC</div>
                <div>
                  <h4 className="text-xs font-semibold leading-3">Dra. Amanda Costa</h4>
                  <span className="text-[9px] text-emerald-400">● Lembretes e Reengajamento</span>
                </div>
              </div>
            </div>
            <div className="flex-1 p-3 space-y-3 overflow-y-auto text-xs bg-slate-950/95 flex flex-col justify-end">
              <span className="text-center text-[9px] text-slate-500 my-1 block">UM DIA ANTES DA CONSULTA</span>
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-blue-600/90 text-white p-2.5 rounded-2xl rounded-tr-none max-w-[85%] self-end"
              >
                Olá Julia! Passando para confirmar seu horário amanhã, Quinta-feira, às 09:30h. 

                Caso precise adiar ou esteja confirmada, digite **1** para Confirmar ou **2** para Reagendar.
                <span className="text-[8px] text-blue-200 block text-right mt-1">08:00 (Régua Ativa)</span>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-slate-800 text-slate-100 p-2.5 rounded-2xl rounded-tl-none max-w-[85%] self-start"
              >
                1 - Confirmado! Vejo vocês amanhã.
              </motion.div>
            </div>
            <div className="p-2.5 bg-slate-900 border-t border-slate-800 text-center text-[9px] text-slate-400">
              Reduz absenteísmo clínico em até 40%
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const renderCrmDashboard = () => {
    return (
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xl flex flex-col h-full font-sans">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
          <div>
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Mapeamento e CRM</span>
            <h3 className="text-sm font-bold text-slate-800">Esteira da Clínica (Método DEIA™)</h3>
          </div>
          <div className="flex gap-2">
            <span className="text-[10px] bg-blue-50 text-blue-600 font-semibold px-2 py-0.5 rounded-md border border-blue-100 flex items-center gap-1">
              <Bot className="w-3 h-3" /> Operação Organizada
            </span>
          </div>
        </div>

        {/* Dynamic CRM Grid columns */}
        <div className="grid grid-cols-4 gap-2.5 flex-1 min-h-[300px]">
          {/* Col 1: Entrada */}
          <div className={`p-2 rounded-xl border flex flex-col gap-2 ${activeStepId === 'lead' ? 'bg-blue-50/50 border-blue-300 ring-2 ring-blue-500/10' : 'bg-slate-50/50 border-slate-100'}`}>
            <span className="text-[9px] font-bold text-blue-700 uppercase tracking-wide">1. Triagem Inicial</span>
            <div className="bg-white p-2 rounded-lg border border-slate-200 shadow-sm relative overflow-hidden">
              {activeStepId === 'lead' && <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 to-cyan-500"></div>}
              <div className="text-[10px] font-bold text-slate-700">Julia S. Costa</div>
              <p className="text-[9px] text-slate-400 mt-0.5 leading-tight truncate">Horário Ginecologista</p>
              <div className="mt-1.5 flex justify-between items-center">
                <span className="text-[8px] px-1 bg-yellow-50 text-yellow-700 rounded border border-yellow-100">Pendente</span>
                <span className="text-[8px] text-slate-400">14:32</span>
              </div>
            </div>
            <div className="bg-white/40 p-2 rounded-lg border border-dashed border-slate-200 text-center text-[9px] text-slate-400 py-3">
              + 3 novos leads hoje
            </div>
          </div>

          {/* Col 2: Qualificação */}
          <div className={`p-2 rounded-xl border flex flex-col gap-2 ${activeStepId === 'atendimento' || activeStepId === 'qualificacao' ? 'bg-indigo-50/40 border-indigo-200 ring-2 ring-indigo-500/10' : 'bg-slate-50/50 border-slate-100'}`}>
            <span className="text-[9px] font-bold text-indigo-700 uppercase tracking-wide">2. Qualificação</span>
            {(activeStepId === 'atendimento' || activeStepId === 'qualificacao') ? (
              <motion.div 
                layoutId="juliaCard"
                className="bg-white p-2 rounded-lg border border-indigo-200 shadow-md relative overflow-hidden"
              >
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-indigo-500 to-violet-500"></div>
                <div className="text-[10px] font-bold text-slate-700">Julia S. Costa</div>
                <p className="text-[9px] text-indigo-600 mt-0.5 leading-tight font-medium">SulAmérica | Ginecologia</p>
                <div className="mt-1.5 flex justify-between items-center">
                  <span className="text-[8px] px-1 bg-indigo-50 text-indigo-700 rounded border border-indigo-100">Qualificando</span>
                  <span className="text-[8px] text-slate-400">14:33</span>
                </div>
              </motion.div>
            ) : (
              <div className="bg-slate-100/40 border border-slate-200/50 text-[10px] text-slate-300 p-2 rounded-lg text-center">Fila Vazia</div>
            )}
            <div className="bg-white p-2 rounded-lg border border-slate-150 shadow-sm">
              <div className="text-[10px] font-bold text-slate-500">Marcos Albuquerque</div>
              <p className="text-[9px] text-slate-400 mt-0.5">Odonto Clínica - Implante</p>
            </div>
          </div>

          {/* Col 3: Agendado */}
          <div className={`p-2 rounded-xl border flex flex-col gap-2 ${activeStepId === 'agendamento' ? 'bg-violet-50/40 border-violet-200 ring-2 ring-violet-500/10' : 'bg-slate-50/50 border-slate-100'}`}>
            <span className="text-[9px] font-bold text-violet-700 uppercase tracking-wide">3. Agendados</span>
            {activeStepId === 'agendamento' ? (
              <motion.div 
                layoutId="juliaCard"
                className="bg-white p-2 rounded-lg border border-violet-250 shadow-md relative overflow-hidden"
              >
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-violet-500 to-purple-500"></div>
                <div className="text-[10px] font-bold text-slate-700">Julia S. Costa</div>
                <p className="text-[9px] text-emerald-600 font-semibold mt-0.5 leading-tight">Quinta às 09:30h</p>
                <div className="mt-1.5 flex justify-between items-center">
                  <span className="text-[8px] px-1.5 bg-emerald-50 text-emerald-700 rounded font-bold border border-emerald-100">Agendado</span>
                  <span className="text-[8px] text-slate-400">14:34</span>
                </div>
              </motion.div>
            ) : (
              <div className="bg-slate-100/40 border border-slate-200/50 text-[10px] text-slate-300 p-2 rounded-lg text-center">Fila Vazia</div>
            )}
            <div className="bg-white p-2 rounded-lg border border-slate-150 shadow-sm opacity-60">
              <div className="text-[10px] font-bold text-slate-600">Luciana P. Reis</div>
              <p className="text-[9px] text-slate-400 mt-0.5">Estética - Botox</p>
            </div>
          </div>

          {/* Col 4: Acompanhamento */}
          <div className={`p-2 rounded-xl border flex flex-col gap-2 ${activeStepId === 'acompanhamento' ? 'bg-emerald-50/40 border-emerald-250 ring-2 ring-emerald-500/10' : 'bg-slate-50/50 border-slate-100'}`}>
            <span className="text-[9px] font-bold text-emerald-700 uppercase tracking-wide">4. Follow-up / Lembretes</span>
            {activeStepId === 'acompanhamento' ? (
              <motion.div 
                layoutId="juliaCard"
                className="bg-white p-2 rounded-lg border border-emerald-300 shadow-md relative overflow-hidden"
              >
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-500 to-teal-500"></div>
                <div className="text-[10px] font-bold text-slate-700">Julia S. Costa</div>
                <p className="text-[9px] text-emerald-600 mt-0.5 font-medium leading-tight">Lembrete: Confirmado por SMS/Zap</p>
                <div className="mt-1.5 flex justify-between items-center">
                  <span className="text-[8px] px-1 bg-emerald-50 text-emerald-700 rounded border border-emerald-100">Confirmado</span>
                  <span className="text-[8px] text-slate-400">08:00h</span>
                </div>
              </motion.div>
            ) : (
              <div className="bg-slate-100/40 border border-slate-200/50 text-[10px] text-slate-300 p-2 rounded-lg text-center">Fila Vazia</div>
            )}
            <div className="bg-white p-2 rounded-lg border border-slate-150 shadow-sm opacity-55">
              <div className="text-[10px] font-bold text-slate-600">Ricardo Mendes</div>
              <p className="text-[9px] text-slate-400 mt-0.5">Ausente - Resgate Ativo</p>
            </div>
          </div>
        </div>

        {/* Explanatory footer */}
        <div className="mt-4 p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-start gap-2.5">
          <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs shrink-0">!</div>
          <p className="text-[11px] text-slate-500 leading-normal">
            <strong>Mapeamento DEIA™ na Prática:</strong> A tecnologia e os scripts de IA são desenhados sob medida para o banco de dados da sua clínica, impedindo pontas soltas na recepção e centralizando os relatórios para a equipe médica e gerencial.
          </p>
        </div>
      </div>
    );
  };

  return (
    <div id="flow-simulator" className="w-full">
      {/* Selection Tabs */}
      <div className="flex flex-wrap gap-2 justify-center mb-8">
        {steps.map((s) => {
          const Icon = s.icon;
          const isActive = s.id === activeStepId;
          return (
            <button
              key={s.id}
              onClick={() => {
                setActiveStepId(s.id);
                setIsPlaying(false); // Stop autoplay once user interacts
              }}
              id={`tab-step-${s.id}`}
              className={`flex items-center gap-2 px-3 py-2 rounded-full text-xs font-semibold md:px-4 transition-all duration-300 ${
                isActive
                  ? 'bg-blue-900 text-white shadow-lg shadow-blue-950/20'
                  : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
              <span>{s.label}</span>
            </button>
          );
        })}
        
        {/* Play/Pause state */}
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          id="btn-toggle-autoplay"
          className="flex items-center justify-center p-2 rounded-full border border-slate-200 text-slate-500 hover:bg-slate-100 bg-white transition-colors"
          title={isPlaying ? "Pausar Simulação" : "Iniciar Transição Automática"}
        >
          <span className="relative flex h-2 w-2 mr-1">
            {isPlaying && (
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            )}
            <span className={`relative inline-flex rounded-full h-2 w-2 ${isPlaying ? 'bg-emerald-500' : 'bg-slate-300'}`}></span>
          </span>
          <span className="text-[10px] font-medium px-1">
            {isPlaying ? 'Autoplay On' : 'Autoplay Off'}
          </span>
        </button>
      </div>

      {/* Main Split Layout container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Column 1: Live active step detail text */}
        <div className="lg:col-span-4 flex flex-col justify-center space-y-4">
          <div className="inline-flex">
            <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider text-white bg-gradient-to-r ${activeStep.color}`}>
              {activeStep.badge}
            </span>
          </div>
          <h3 className="text-xl md:text-2xl font-bold font-display text-slate-900 tracking-tight leading-snug">
            {activeStep.title}
          </h3>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            {activeStep.description}
          </p>

          <div className="pt-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-900">
              <span className="w-5 h-5 rounded-full bg-blue-50 flex items-center justify-center text-[10px] text-blue-600 font-extrabold border border-blue-100">
                ✓
              </span>
              <span>Estruturado e auditado individualmente</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-900 mt-2">
              <span className="w-5 h-5 rounded-full bg-blue-50 flex items-center justify-center text-[10px] text-blue-600 font-extrabold border border-blue-100">
                ✓
              </span>
              <span>Integrado para não sobrecarregar sua recepção</span>
            </div>
          </div>
        </div>

        {/* Column 2: Simulated WhatsApp Phone (high premium look) */}
        <div className="lg:col-span-3 h-[390px] mx-auto w-full max-w-[270px]">
          {renderPhonePreview()}
        </div>

        {/* Column 3: Custom Simulated CRM Grid (clean visual layout) */}
        <div className="lg:col-span-5 hidden md:block">
          {renderCrmDashboard()}
        </div>
      </div>
    </div>
  );
}
