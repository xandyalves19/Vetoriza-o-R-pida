import React, { useState } from 'react';
import { analyzeProjectRequest } from './services/geminiService';
import InputForm from './components/InputForm';
import ResultDisplay from './components/ResultDisplay';
import PortfolioSection from './components/PortfolioSection';
import { LeadData, AIAnalysis, LoadingState } from './types';
import { Check, Star, ArrowRight } from 'lucide-react';

// Componente de Logo Exclusivo
// Representa a transição de "Pixels" (quadrados cinzas) para "Vetor" (curva azul com nós de edição)
const VetorProLogo: React.FC<{ className?: string }> = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 48 48" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Elementos de Pixel (Bitmap/Raster) */}
    <rect x="6" y="14" width="7" height="7" rx="1" className="fill-slate-300" />
    <rect x="15" y="14" width="7" height="7" rx="1" className="fill-slate-300" />
    <rect x="6" y="23" width="7" height="7" rx="1" className="fill-slate-400" />
    <rect x="15" y="23" width="7" height="7" rx="1" className="fill-slate-500" />
    
    {/* O Traço Vetorial (Curva de Bézier sobrepondo os pixels) */}
    <path 
      d="M12 36C12 36 22 44 40 10" 
      stroke="#3B82F6" 
      strokeWidth="4" 
      strokeLinecap="round" 
    />
    
    {/* Nós (Nodes) da Vetorização - Detalhe Técnico */}
    <rect x="10" y="34" width="4" height="4" className="fill-white stroke-slate-600" strokeWidth="1.5" />
    <rect x="38" y="8" width="4" height="4" className="fill-white stroke-brand-primary" strokeWidth="1.5" />
    
    {/* Alça de Controle (Handle) - Detalhe de Designer */}
    <line x1="40" y1="10" x2="45" y2="15" stroke="#10B981" strokeWidth="1" strokeDasharray="2 2" />
    <circle cx="45" cy="15" r="1.5" className="fill-brand-accent" />
  </svg>
);

const App: React.FC = () => {
  const [leadData, setLeadData] = useState<LeadData>({
    name: '',
    email: '',
    projectType: 'logotipo',
    description: ''
  });

  const [analysis, setAnalysis] = useState<AIAnalysis | null>(null);
  const [loadingState, setLoadingState] = useState<LoadingState>({ status: 'idle' });

  const handleSubmit = async () => {
    setLoadingState({ status: 'analyzing' });
    try {
      const result = await analyzeProjectRequest(leadData);
      setAnalysis(result);
      setLoadingState({ status: 'completed' });
    } catch (error) {
      console.error(error);
      setLoadingState({ status: 'error', message: 'Erro ao processar solicitação.' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="transform group-hover:scale-110 transition-transform duration-300">
              <VetorProLogo className="w-10 h-10" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tighter text-brand-black leading-none">
                VETOR<span className="text-brand-primary">PRO</span>
              </span>
              <span className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">
                Studio Digital
              </span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#como-funciona" className="hover:text-brand-primary transition-colors">Como Funciona</a>
            <a href="#portfolio" className="hover:text-brand-primary transition-colors">Portfólio</a>
            <a href="#contato" className="bg-brand-black text-white px-5 py-2.5 rounded-lg hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/20">
              Orçamento Rápido
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-brand-black text-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        {/* Abstract shapes in background */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-brand-primary/10 to-transparent"></div>
        
        <div className="max-w-7xl mx-auto px-4 py-20 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 bg-slate-800/80 backdrop-blur-sm rounded-full px-4 py-1.5 mb-8 border border-slate-700 shadow-inner">
              <Star className="w-3.5 h-3.5 text-brand-accent fill-brand-accent animate-pulse" />
              <span className="text-xs font-bold tracking-wide uppercase text-slate-300">Especialistas em Curvas de Bézier</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-6 leading-tight">
              Transforme imagens pixeladas em <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent">vetores perfeitos</span>
            </h1>
            <p className="text-lg text-slate-400 mb-8 leading-relaxed max-w-2xl mx-auto">
              Serviço profissional de redesenho manual. Convertemos logotipos, desenhos e estampas de baixa qualidade (JPG/PNG) para vetores matematicamente infinitos (AI/SVG).
            </p>
          </div>
        </div>
      </section>

      {/* Main Conversion Section */}
      <main className="max-w-7xl mx-auto px-4 -mt-16 sm:px-6 lg:px-8 pb-24 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left: Form */}
          <div id="contato" className="lg:col-span-5">
            <InputForm 
              data={leadData} 
              setData={setLeadData} 
              onSubmit={handleSubmit} 
              isLoading={loadingState.status === 'analyzing'}
            />
          </div>

          {/* Right: Benefits / Analysis Result */}
          <div className="lg:col-span-7 flex flex-col justify-center">
             <ResultDisplay analysis={analysis} loadingState={loadingState} />
          </div>

        </div>
      </main>

      {/* Features Grid */}
      <section id="como-funciona" className="py-16 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-brand-black">Por que vetorizar conosco?</h2>
            <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
              Não usamos "Live Trace" ou softwares automáticos que geram nós sujos e linhas tortas. Nosso processo é 100% manual, garantindo a geometria correta da sua marca.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            <div className="space-y-4 group">
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                <VetorProLogo className="w-8 h-8 opacity-80" />
              </div>
              <h3 className="text-xl font-bold text-brand-black">Redesenho Manual</h3>
              <p className="text-slate-600 leading-relaxed">
                Recriamos cada curva utilizando a Pen Tool. O resultado é um arquivo limpo, leve e sem os erros comuns de conversores online.
              </p>
            </div>
            <div className="space-y-4 group">
              <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center group-hover:bg-green-100 transition-colors">
                <Check className="w-7 h-7 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-brand-black">Arquivos de Produção</h3>
              <p className="text-slate-600 leading-relaxed">
                Entregamos o pacote completo (AI, EPS, PDF, SVG e PNG Alta). Cores configuradas em CMYK para impressão ou RGB para telas.
              </p>
            </div>
            <div className="space-y-4 group">
              <div className="w-14 h-14 bg-purple-50 rounded-2xl flex items-center justify-center group-hover:bg-purple-100 transition-colors">
                <ArrowRight className="w-7 h-7 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-brand-black">Ampliação Infinita</h3>
              <p className="text-slate-600 leading-relaxed">
                Esqueça o serrilhado. Sua arte poderá ser impressa do tamanho de uma caneta até um outdoor de rodovia sem perder 1% de qualidade.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* NEW: Portfolio Section */}
      <PortfolioSection />

      {/* Footer */}
      <footer className="bg-slate-900 py-12 text-slate-400 text-sm border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <VetorProLogo className="w-8 h-8 text-slate-300" />
            <span className="font-bold text-white text-lg tracking-tight">VetorPro</span>
          </div>
          <div>
            © {new Date().getFullYear()} VetorPro Studio. Especialistas em Vetorização.
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-white transition-colors">Privacidade</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
