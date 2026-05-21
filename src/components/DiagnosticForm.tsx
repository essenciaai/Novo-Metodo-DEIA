import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, ClipboardList, Send, Phone, Lock, Calendar, AlertCircle, FileText, CheckCircle, ArrowRight } from 'lucide-react';

interface DiagnosticFormProps {
  id?: string;
}

export function DiagnosticForm({ id = 'diagnostic-form-wrapper' }: DiagnosticFormProps) {
  const [formData, setFormData] = useState({
    nome: '',
    whatsapp: '',
    nomeClinica: '',
    segmento: 'Médica',
    volumeMensagens: '20 a 50',
    desafio: 'Demora na resposta',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nome || !formData.whatsapp || !formData.nomeClinica) {
      alert('Por favor, preencha todos os campos obrigatórios (Nome, WhatsApp e Nome da Clínica).');
      return;
    }
    
    setLoading(true);
    // Simulate submission to server/google sheets/crm placeholder
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  // Tailored priority diagnosis based on inputs to simulate genuine consultant assessment!
  const getTailoredAssessment = () => {
    let focusArea = '';
    let recommendation = '';

    if (formData.desafio === 'Demora na resposta') {
      focusArea = 'Gargalo de Triagem e Resposta Rápida';
      recommendation = `Para a clínica ${formData.nomeClinica || 'sua clínica'}, triar o lead nos primeiros 5 minutos evita que o paciente consulte outro concorrente. O Método DEIA™ irá estruturar um assistente de IA focado em responder dúvidas pré-clínicas e qualificar o convênio imediatamente.`;
    } else if (formData.desafio === 'Esquecimento de leads') {
      focusArea = 'Ausência de Processo de Follow-up (CRM)';
      recommendation = `Com o volume de ${formData.volumeMensagens} mensagens diárias, contatos sem retorno são prejuízo direto. Recomendamos desenhar uma régua de contato ativa ( follow-up ) de 24h, 7 dias e 15 dias, integrada a um funil de CRM automatizado para reengajar quem não agendou de primeira.`;
    } else if (formData.desafio === 'Equipe sobrecarregada') {
      focusArea = 'Falta de Filtros Automáticos de Dúvidas Comuns';
      recommendation = `Sua equipe gasta horas preciosas explicando preços, localização e horários. O Método DEIA™ propõe criar autonomia operacional: automatizar o envio de respostas informativas padrão para que sua equipe receba apenas o lead pronto para fechar o agendamento.`;
    } else {
      focusArea = 'Opacidade Gerencial e Ausência de Métricas';
      recommendation = `Sem CRM e relatórios de conversão, você não sabe qual canal de tráfego (Instagram, Google, Site) dá mais retorno. Nosso diagnóstico irá implantar dashboards unificados para mensurar cada centavo investido.`;
    }

    return { focusArea, recommendation };
  };

  const assessment = getTailoredAssessment();

  return (
    <div id={id} className="w-full bg-slate-900 text-white rounded-3xl p-6 md:p-10 border border-slate-800 shadow-2xl relative overflow-hidden">
      
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-600/15 rounded-full blur-3xl -ml-20 -mb-20 pointer-events-none"></div>

      <AnimatePresence mode="wait">
        {!submitted ? (
          <motion.div
            key="diagnostic-form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative z-10"
          >
            <div className="text-center md:text-left max-w-xl mb-8">
              <span className="text-[10px] uppercase font-bold tracking-widest text-cyan-400 bg-cyan-950/60 border border-cyan-800/30 px-3 py-1 rounded-full">
                Sessão de Diagnóstico de Atendimento
              </span>
              <h3 className="text-2xl md:text-3xl font-bold font-display mt-3 leading-snug">
                Solicite o seu Diagnóstico Estratégico de Comunicação
              </h3>
              <p className="text-slate-400 text-sm mt-2 leading-relaxed">
                Preencha os dados operacionais da clínica para analisarmos de forma particular. Um consultor especialista do Método DEIA™ entrará em contato para agendar sua sessão gratuita de 30 minutos.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5" id="form-diagnose-deia">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                
                {/* Nome */}
                <div className="space-y-1">
                  <label htmlFor="form-nome" className="block text-xs font-semibold text-slate-300">
                    Seu Nome *
                  </label>
                  <input
                    type="text"
                    id="form-nome"
                    required
                    value={formData.nome}
                    onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                    placeholder="Ex: Dr. Carlos Augusto"
                    className="w-full h-11 bg-slate-950/70 block border border-slate-800 rounded-lg px-3.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500 transition-colors"
                  />
                </div>

                {/* WhatsApp */}
                <div className="space-y-1">
                  <label htmlFor="form-whatsapp" className="block text-xs font-semibold text-slate-300">
                    WhatsApp Profissional *
                  </label>
                  <input
                    type="tel"
                    id="form-whatsapp"
                    required
                    value={formData.whatsapp}
                    onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                    placeholder="Ex: (11) 99999-9999"
                    className="w-full h-11 bg-slate-950/70 block border border-slate-800 rounded-lg px-3.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500 transition-colors"
                  />
                </div>

                {/* Nome da clínica */}
                <div className="space-y-1">
                  <label htmlFor="form-nomeClinica" className="block text-xs font-semibold text-slate-300">
                    Nome da Clínica / Consultório *
                  </label>
                  <input
                    type="text"
                    id="form-nomeClinica"
                    required
                    value={formData.nomeClinica}
                    onChange={(e) => setFormData({ ...formData, nomeClinica: e.target.value })}
                    placeholder="Ex: Clínica Essência Saúde"
                    className="w-full h-11 bg-slate-950/70 block border border-slate-800 rounded-lg px-3.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500 transition-colors"
                  />
                </div>

                {/* Segmento da clínica */}
                <div className="space-y-1">
                  <label htmlFor="form-segmento" className="block text-xs font-semibold text-slate-300">
                    Segmento de Atuação
                  </label>
                  <select
                    id="form-segmento"
                    value={formData.segmento}
                    onChange={(e) => setFormData({ ...formData, segmento: e.target.value })}
                    className="w-full h-11 bg-slate-950/70 block border border-slate-800 rounded-lg px-3.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500 transition-colors"
                  >
                    <option value="Médica">Médica</option>
                    <option value="Odontológica">Odontológica</option>
                    <option value="Estética">Estética</option>
                    <option value="Multidisciplinar">Multidisciplinar</option>
                    <option value="Outro">Outros Segmentos de Saúde</option>
                  </select>
                </div>

                {/* Volume de mensagens */}
                <div className="space-y-1">
                  <label htmlFor="form-volume" className="block text-xs font-semibold text-slate-300">
                    Volume aproximado de mensagens / Dia
                  </label>
                  <select
                    id="form-volume"
                    value={formData.volumeMensagens}
                    onChange={(e) => setFormData({ ...formData, volumeMensagens: e.target.value })}
                    className="w-full h-11 bg-slate-950/70 block border border-slate-800 rounded-lg px-3.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500 transition-colors"
                  >
                    <option value="Menos de 20">Menos de 20 mensagens/dia</option>
                    <option value="20 a 50">20 a 50 mensagens/dia</option>
                    <option value="50 a 100">50 a 100 mensagens/dia</option>
                    <option value="Mais de 100">Mais de 100 mensagens/dia</option>
                  </select>
                </div>

                {/* Desafio principal */}
                <div className="space-y-1">
                  <label htmlFor="form-desafio" className="block text-xs font-semibold text-slate-300">
                    Qual o maior desafio do atendimento atual?
                  </label>
                  <select
                    id="form-desafio"
                    value={formData.desafio}
                    onChange={(e) => setFormData({ ...formData, desafio: e.target.value })}
                    className="w-full h-11 bg-slate-950/70 block border border-slate-800 rounded-lg px-3.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500 transition-colors"
                  >
                    <option value="Demora na resposta">Demora na folha de resposta / Leads esfriam</option>
                    <option value="Esquecimento de leads">Falta de follow-up pós-orçamento / Leads esquecidos</option>
                    <option value="Equipe sobrecarregada">Equipe sobrecarregada com tarefas repetitivas</option>
                    <option value="Falta de CRM/Métricas">Falta de CRM adequado / Gestão sem métricas</option>
                  </select>
                </div>
              </div>

              {/* Secure note */}
              <div className="pt-2 flex items-center gap-2 text-slate-400 text-[11px] justify-center md:justify-start">
                <Lock className="w-3.5 h-3.5 text-cyan-400" />
                <span>Seus dados operacionais e médicos estão sob proteção rígida da LGPD.</span>
              </div>

              {/* Submit CTA button */}
              <div className="pt-3">
                <button
                  type="submit"
                  id="btn-submit-diagnose"
                  disabled={loading}
                  className="w-full md:w-auto px-7 py-3.5 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-slate-950 font-bold rounded-lg text-xs tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2.5 shadow-lg shadow-cyan-500/10 disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></div>
                      <span>Processando Diagnóstico Clínico...</span>
                    </>
                  ) : (
                    <>
                      <span>Quero solicitar meu diagnóstico</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="submitted-state"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center max-w-2xl mx-auto py-6"
          >
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500 text-emerald-400 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8" />
            </div>

            <h4 className="text-2xl font-bold font-display text-emerald-400 leading-snug">
              Diagnóstico Inicial Gerado com Sucesso!
            </h4>
            <p className="text-slate-200 text-sm mt-3 leading-relaxed">
              Obrigado, <strong className="text-white">{formData.nome}</strong>! Recebemos as informações operacionais da clínica <strong className="text-white">{formData.nomeClinica}</strong>. Em breve entraremos em contato para agendar o diagnóstico completo do atendimento da sua clínica.
            </p>

            {/* Smart simulated consultive priority breakdown box */}
            <div className="mt-8 p-5 rounded-2xl bg-slate-950/80 border border-slate-800 text-left space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <span className="text-[10px] font-mono text-cyan-400 tracking-wider">PREVISÃO DO CONSULTOR (DEIA™)</span>
                <span className="text-[10px] font-bold text-slate-400">Canal: WhatsApp</span>
              </div>

              <div>
                <span className="text-xs text-slate-400 block uppercase font-bold">Foco Prioritário de Diagnóstico:</span>
                <span className="text-sm font-bold text-white block mt-0.5">{assessment.focusArea}</span>
              </div>

              <div>
                <span className="text-xs text-slate-400 block uppercase font-bold">Resumo da Recomendação Inicial:</span>
                <p className="text-xs text-slate-350 mt-1 leading-relaxed">
                  {assessment.recommendation}
                </p>
              </div>

              <div className="pt-2 bg-slate-900/50 p-3 rounded-lg flex items-start gap-3 border border-slate-800/40">
                <Calendar className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <p className="text-[11px] text-slate-400">
                  <span className="font-semibold text-white block">Próximo Passo Agendado:</span>
                  Nossos consultores da <strong className="text-white">EssencIA</strong> vão ligar para o número <strong>{formData.whatsapp}</strong> nas próximas horas comerciais para validar este diagnóstico em detalhe.
                </p>
              </div>
            </div>

            <div className="mt-8 flex justify-center gap-4">
              <button
                onClick={() => setSubmitted(false)}
                id="btn-edit-diagnostic-form"
                className="text-xs bg-slate-850 hover:bg-slate-800 border border-slate-800 text-slate-350 px-4 py-2 rounded-lg transition-colors"
              >
                Refazer Simulação
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
