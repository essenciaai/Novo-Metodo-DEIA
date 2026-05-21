import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, ShieldCheck, HelpCircle, ArrowRight, UserX, UserCheck, Timer, AlertTriangle, CheckCircle2, TrendingUp, Sparkles, AlertCircle } from 'lucide-react';

export function AntesDepoisWidget() {
  const [activeTab, setActiveTab] = useState<'antes' | 'depois'>('depois');

  return (
    <div className="w-full bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-xl overflow-hidden font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-6 border-b border-slate-100 gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
            Comparativo Operacional
          </span>
          <h3 className="text-2xl font-bold text-slate-900 font-display mt-2 leading-none">
            A realidade do seu atendimento clínico
          </h3>
          <p className="text-slate-500 text-sm mt-1">
            Veja na prática o impacto da mudança estrutural na rotina da sua equipe e gestão.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-slate-100 p-1 rounded-xl self-start md:self-center border border-slate-200">
          <button
            onClick={() => setActiveTab('antes')}
            id="tab-comparacao-antes"
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'antes'
                ? 'bg-rose-600 text-white shadow-md'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Antes do Método</span>
          </button>
          <button
            onClick={() => setActiveTab('depois')}
            id="tab-comparacao-depois"
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'depois'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Com Método DEIA™</span>
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'antes' ? (
          <motion.div
            key="antes"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            {/* Critical indicators */}
            <div className="lg:col-span-7 space-y-4">
              <h4 className="text-lg font-bold text-rose-800 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
                Vulnerabilidade Operacional e Perda de Contatos
              </h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Sem uma estrutura sólida, a clínica despeja investimentos em marketing ou tráfego pago, mas o funil de agendamento se rompe na recepção sobrecarregada.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                <div className="p-3.5 rounded-xl bg-rose-50/50 border border-rose-100/60 flex items-start gap-2.5">
                  <div className="w-6 h-6 rounded-lg bg-rose-100 text-rose-700 flex items-center justify-center font-bold text-xs shrink-0">1</div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-800 leading-normal">Mensagens Soltas</h5>
                    <p className="text-[11px] text-slate-500 mt-0.5">Leads chegam pelo WhatsApp, Direct e site de forma desconectada. Respostas atrasam.</p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-rose-50/50 border border-rose-100/60 flex items-start gap-2.5">
                  <div className="w-6 h-6 rounded-lg bg-rose-100 text-rose-700 flex items-center justify-center font-bold text-xs shrink-0">2</div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-800 leading-normal">Sobrecarga da Recepção</h5>
                    <p className="text-[11px] text-slate-500 mt-0.5">A equipe passa o dia respondendo perguntas repetitivas de preço e convênio manualmente.</p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-rose-50/50 border border-rose-100/60 flex items-start gap-2.5">
                  <div className="w-6 h-6 rounded-lg bg-rose-100 text-rose-700 flex items-center justify-center font-bold text-xs shrink-0">3</div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-800 leading-normal">Falta de Follow-up</h5>
                    <p className="text-[11px] text-slate-500 mt-0.5">Pacientes não retornam com exames ou cancelam de última hora e caem no esquecimento.</p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-rose-50/50 border border-rose-100/60 flex items-start gap-2.5">
                  <div className="w-6 h-6 rounded-lg bg-rose-100 text-rose-700 flex items-center justify-center font-bold text-xs shrink-0">4</div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-800 leading-normal">Visão Cega Comercial</h5>
                    <p className="text-[11px] text-slate-500 mt-0.5">A coordenação da clínica não extrai nenhuma métrica das conversações geradas.</p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-slate-50 rounded-xl border border-rose-100/40 text-[12px] text-slate-600">
                <span className="font-bold text-rose-700 block mb-0.5">O gargalo comercial oculto:</span>
                "Aumentar o tráfego de novos pacientes sem organizar as etapas de triagem gera cansaço físico na administração e perda financeira imediata."
              </div>
            </div>

            {/* Visual simulation of messy system */}
            <div className="lg:col-span-5 bg-slate-50 rounded-2xl p-5 border border-slate-200 flex flex-col justify-between h-full relative overflow-hidden min-h-[290px]">
              <div className="absolute top-2 right-2 bg-rose-100 text-rose-700 font-bold text-[9px] px-2 py-0.5 rounded-md uppercase tracking-wider">
                Sobrecarregado
              </div>
              <div className="space-y-3">
                <span className="text-[10px] font-bold text-slate-400 block uppercase">Mensagens no WhatsApp da recepção</span>
                
                <div className="flex gap-2.5 items-start p-2 bg-white rounded-lg border border-rose-100 shadow-sm opacity-90">
                  <div className="w-7 h-7 bg-slate-200 rounded-full flex items-center justify-center font-mono text-[10px] text-slate-500">M1</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold text-slate-700">Paciente Maria Augusta</span>
                      <span className="text-[8px] text-rose-600 font-semibold">Atrasado há 3h</span>
                    </div>
                    <p className="text-[9px] text-slate-500 leading-tight">"Preciso cancelar minha consulta de amanhã, surgiu um imprevisto..."</p>
                  </div>
                </div>

                <div className="flex gap-2.5 items-start p-2 bg-white rounded-lg border border-red-100 shadow-sm opacity-95">
                  <div className="w-7 h-7 bg-slate-200 rounded-full flex items-center justify-center font-mono text-[10px] text-slate-500">M2</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold text-slate-700">Lead Dr. Renato</span>
                      <span className="text-[8px] text-rose-600 font-semibold">Não Respondido</span>
                    </div>
                    <p className="text-[9px] text-slate-500 leading-tight">"Olá, qual o valor do implante dentário?"</p>
                  </div>
                </div>

                <div className="flex gap-2.5 items-start p-2 bg-white rounded-lg border border-slate-200 shadow-sm opacity-80">
                  <div className="w-7 h-7 bg-slate-200 rounded-full flex items-center justify-center font-mono text-[10px] text-slate-500">M3</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold text-slate-700">Paciente João Mendes</span>
                      <span className="text-[8px] text-slate-400">Há 5m</span>
                    </div>
                    <p className="text-[9px] text-slate-500 leading-tight">"Qual convênio vocês aceitam para cardiologista?"</p>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                <span>Leads pendentes: <strong className="text-rose-600">14 conversas</strong></span>
                <span>Eficiência de conversão: <strong className="text-slate-600">~ 22%</strong></span>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="depois"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            {/* DEIA Positive outcomes */}
            <div className="lg:col-span-7 space-y-4">
              <h4 className="text-lg font-bold text-emerald-800 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-emerald-600 shrink-0" />
                Operação Estruturada, Inteligente e Previsível
              </h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Com o Método DEIA™, o atendimento é meticulosamente estruturado antes do uso de tecnologia. A recepção é poupada e foca no acolhimento de alto valor.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                <div className="p-3.5 rounded-xl bg-emerald-50/40 border border-emerald-100/60 flex items-start gap-2.5">
                  <div className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs shrink-0">✓</div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-800 leading-normal">Triagem Centralizada</h5>
                    <p className="text-[11px] text-slate-500 mt-0.5">Leads são acolhidos imediatamente, qualificados por IA com as diretrizes e regras da clínica.</p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-emerald-50/40 border border-emerald-100/60 flex items-start gap-2.5">
                  <div className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs shrink-0">✓</div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-800 leading-normal">Sincronia com Agenda</h5>
                    <p className="text-[11px] text-slate-500 mt-0.5">Agendamentos integrados de forma transparente com a grade de horários dos médicos.</p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-emerald-50/40 border border-emerald-100/60 flex items-start gap-2.5">
                  <div className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs shrink-0">✓</div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-800 leading-normal">Acompanhamento e Resgate</h5>
                    <p className="text-[11px] text-slate-500 mt-0.5">Régua de lembretes automáticos e controle estruturado de faltas e reagendamentos clínicos.</p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-emerald-50/40 border border-emerald-100/60 flex items-start gap-2.5">
                  <div className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs shrink-0">✓</div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-800 leading-normal">Gestão por Indicadores</h5>
                    <p className="text-[11px] text-slate-500 mt-0.5">Acesso a dados limpos de funil: taxa de comparecimento, custo por paciente e conversão.</p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-slate-50 rounded-xl border border-emerald-100/40 text-[12px] text-slate-600">
                <span className="font-bold text-emerald-700 block mb-0.5">Operações de alto desempenho:</span>
                "A tecnologia não substitui o atendimento humano, ela atua liberando seu secretário para prestar carinho, atenção e cuidado especial nos procedimentos físicos da clínica."
              </div>
            </div>

            {/* Visual simulation of premium structured pipeline */}
            <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-2xl p-5 border border-slate-800 flex flex-col justify-between h-full relative overflow-hidden min-h-[300px]">
              <div className="absolute top-2 right-2 bg-emerald-500 text-slate-950 font-bold text-[9px] px-2.5 py-0.5 rounded-md uppercase tracking-wider">
                Método DEIA™ Ativo
              </div>
              
              <div className="space-y-3.5">
                <span className="text-[10px] font-mono text-cyan-400 block tracking-widest uppercase">Métricas da Clínca</span>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300">Tempo médio de resposta</span>
                    <span className="font-bold text-emerald-400">12 segundos</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                    <div className="bg-emerald-500 h-full w-[95%]"></div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300">Confirmação de Agendamentos</span>
                    <span className="font-bold text-emerald-400">92%</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                    <div className="bg-emerald-500 h-full w-[92%]"></div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300">Resgate ativo de ausentes</span>
                    <span className="font-bold text-cyan-400">44% recuperados</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                    <div className="bg-cyan-400 h-full w-[44%]"></div>
                  </div>
                </div>

                <div className="p-2.5 rounded bg-slate-850/60 border border-slate-840 text-[9px] text-slate-300 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
                  <span>CRM Sincronizado: Integrando prontuários e WhatsApp em tempo real.</span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                <span>Contatos Organizados: <strong className="text-emerald-400">100%</strong></span>
                <span>Previsibilidade de faturamento: <strong className="text-emerald-400">Alta</strong></span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
