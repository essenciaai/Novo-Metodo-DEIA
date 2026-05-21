import React, { useState } from 'react';
import { Menu, X, Award, Shield, PhoneCall, HelpCircle } from 'lucide-react';

export function LandingHeader() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <header id="main-header" className="sticky top-0 z-50 w-full bg-white/85 backdrop-blur-md border-b border-slate-100 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-900 to-indigo-950 flex items-center justify-center font-bold text-white shadow-md relative group">
            <span className="text-sm font-display">Es</span>
          </div>
          <div>
            <span className="text-xs font-bold font-mono tracking-widest text-slate-400 block leading-none">ESSENCIA</span>
            <span className="text-[13px] font-bold text-slate-800 leading-none">Método DEIA™</span>
          </div>
        </div>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-slate-600">
          <button onClick={() => scrollToSection('problema')} className="hover:text-blue-900 cursor-pointer transition-colors">O Problema</button>
          <button onClick={() => scrollToSection('metodo')} className="hover:text-blue-900 cursor-pointer transition-colors">Método DEIA™</button>
          <button onClick={() => scrollToSection('tecnologia')} className="hover:text-blue-900 cursor-pointer transition-colors">O que é Implantado</button>
          <button onClick={() => scrollToSection('processo')} className="hover:text-blue-900 cursor-pointer transition-colors">Como Funciona</button>
          <button onClick={() => scrollToSection('beneficios')} className="hover:text-blue-900 cursor-pointer transition-colors">Benefícios</button>
          <button onClick={() => scrollToSection('para-quem')} className="hover:text-blue-900 cursor-pointer transition-colors">Para Quem É</button>
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => scrollToSection('diagnostic-form-wrapper')}
            className="px-4 py-2 text-xs font-bold text-white bg-blue-900 hover:bg-indigo-950 rounded-lg shadow-sm cursor-pointer transition-all"
          >
            Garantir Diagnóstico 30m
          </button>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-50 transition-colors"
          aria-label="Toggle menu"
          id="btn-mobile-menu"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile nav panel */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 px-4 py-4 space-y-3 shadow-lg flex flex-col font-sans">
          <button onClick={() => scrollToSection('problema')} className="text-left py-2 text-sm font-semibold text-slate-600 border-b border-slate-50">O Problema</button>
          <button onClick={() => scrollToSection('metodo')} className="text-left py-2 text-sm font-semibold text-slate-600 border-b border-slate-50">Método DEIA™</button>
          <button onClick={() => scrollToSection('tecnologia')} className="text-left py-2 text-sm font-semibold text-slate-600 border-b border-slate-50">O que é Implantado</button>
          <button onClick={() => scrollToSection('processo')} className="text-left py-2 text-sm font-semibold text-slate-600 border-b border-slate-50">Como Funciona</button>
          <button onClick={() => scrollToSection('beneficios')} className="text-left py-2 text-sm font-semibold text-slate-600 border-b border-slate-50">Benefícios</button>
          <button onClick={() => scrollToSection('para-quem')} className="text-left py-2 text-sm font-semibold text-slate-600">Para Quem É</button>
          
          <div className="pt-2">
            <button
              onClick={() => scrollToSection('diagnostic-form-wrapper')}
              className="w-full text-center py-3 bg-blue-900 text-white font-bold rounded-lg text-xs tracking-wider uppercase transition-colors"
            >
              Garantir Diagnóstico
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
