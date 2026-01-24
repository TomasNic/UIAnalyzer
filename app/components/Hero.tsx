'use client';

import ImageUploader from './ImageUploader';

interface HeroProps {
  onImageSelected: (file: File) => void;
  onObjectiveChange: (objective: string) => void;
  onAnalyzeClick: () => void;
  selectedFile?: File | null;
  disabled?: boolean;
  provider: 'openai' | 'grok';
  onProviderChange: (provider: 'openai' | 'grok') => void;
}

export default function Hero({ onImageSelected, onObjectiveChange, onAnalyzeClick, selectedFile, disabled, provider, onProviderChange }: HeroProps) {
  return (
    <div className="w-full">
      {/* Header Section */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 tracking-tight">
          Analicemos esas <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">experiencias</span>
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl font-light">
          Desplegando redes neuronales profundas para auditar la consistencia visual y el flujo ergonómico.
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">

        {/* Column 1: Input Sequence */}
        <div className="relative">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-500 shadow-[0_0_10px_#06b6d4]"></span>
              <span className="text-[10px] font-bold tracking-[0.2em] text-gray-500">SECUENCIA DE ENTRADA</span>
            </div>
            <span className="text-[10px] font-bold text-gray-700">NODO_01</span>
          </div>

          <ImageUploader onImageSelected={onImageSelected} selectedFile={selectedFile} disabled={disabled} />
        </div>

        {/* Column 2: Parametric Config */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_10px_#6366f1]"></span>
              <span className="text-[10px] font-bold tracking-[0.2em] text-gray-500">CONFIGURACIÓN PARAMÉTRICA</span>
            </div>
            <span className="text-[10px] font-bold text-gray-700">NODO_02</span>
          </div>

          <div className="bg-[#0A0A0A] border border-[#1F1F1F] rounded-3xl p-8 h-[580px] flex flex-col relative overflow-hidden">
            {/* Visual Decor */}
            <div className="absolute top-0 right-0 p-8 opacity-20 pointer-events-none">
              <div className="w-32 h-32 border-r border-t border-gray-500 rounded-tr-[3rem]"></div>
            </div>

            <div className="flex-1 flex flex-col gap-6">
              {/* Provider Selection */}
              <div>
                <label className="block text-[10px] font-bold tracking-[0.2em] text-gray-500 mb-4 uppercase">
                  Motor de Inferencia
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => onProviderChange('openai')}
                    className={`relative p-4 rounded-xl border transition-all duration-300 flex items-center gap-3 ${provider === 'openai'
                        ? 'bg-blue-500/10 border-blue-500/50 shadow-[0_0_20px_rgba(59,130,246,0.15)]'
                        : 'bg-[#111] border-[#222] hover:border-[#333] opacity-60 hover:opacity-100'
                      }`}
                  >
                    <div className={`w-2 h-2 rounded-full ${provider === 'openai' ? 'bg-blue-500 shadow-[0_0_8px_#3b82f6]' : 'bg-gray-600'}`}></div>
                    <div className="text-left">
                      <div className={`text-xs font-bold ${provider === 'openai' ? 'text-white' : 'text-gray-400'}`}>OpenAI GPT-4</div>
                      <div className="text-[10px] text-gray-500">Alta precisión visual</div>
                    </div>
                  </button>

                  <button
                    onClick={() => onProviderChange('grok')}
                    className={`relative p-4 rounded-xl border transition-all duration-300 flex items-center gap-3 ${provider === 'grok'
                        ? 'bg-purple-500/10 border-purple-500/50 shadow-[0_0_20px_rgba(168,85,247,0.15)]'
                        : 'bg-[#111] border-[#222] hover:border-[#333] opacity-60 hover:opacity-100'
                      }`}
                  >
                    <div className={`w-2 h-2 rounded-full ${provider === 'grok' ? 'bg-purple-500 shadow-[0_0_8px_#a855f7]' : 'bg-gray-600'}`}></div>
                    <div className="text-left">
                      <div className={`text-xs font-bold ${provider === 'grok' ? 'text-white' : 'text-gray-400'}`}>xAI Grok</div>
                      <div className="text-[10px] text-gray-500">Razonamiento profundo</div>
                    </div>
                  </button>
                </div>
              </div>

              <div className="flex-1">
                <label className="block text-[10px] font-bold tracking-[0.2em] text-gray-500 mb-4 uppercase">
                  Contexto del Objetivo
                </label>
                <textarea
                  className="w-full h-full min-h-[160px] bg-[#111] border border-[#222] rounded-2xl p-6 text-gray-300 placeholder-gray-600 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20 transition-all resize-none text-sm leading-relaxed"
                  placeholder="Especifique el objetivo principal de este segmento de interfaz..."
                  onChange={(e) => onObjectiveChange(e.target.value)}
                  disabled={disabled}
                />
              </div>
            </div>

            <button
              onClick={onAnalyzeClick}
              disabled={disabled}
              className="w-full py-5 mt-6 rounded-2xl bg-gradient-to-r from-cyan-400 to-indigo-500 text-white font-bold tracking-wider hover:opacity-90 transition-all flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(99,102,241,0.3)]"
            >
              INICIAR ANÁLISIS
              <svg className="w-5 h-5 text-black" viewBox="0 0 24 24" fill="currentColor">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
            </button>
          </div>

          {/* Recent Cycles (Visual placeholder) */}
          <div className="mt-8">
            <div className="text-[10px] font-bold tracking-[0.2em] text-gray-500 mb-4 uppercase">
              Ciclos Recientes
            </div>
            <div className="bg-[#0A0A0A] border border-[#1F1F1F] rounded-xl p-4 flex items-center justify-between group cursor-pointer hover:border-[#333] transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#111] flex items-center justify-center text-gray-500 font-mono text-xs">
                  {`{}`}
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-300 group-hover:text-white transition-colors">Core_Dashboard_v2.log</div>
                  <div className="text-[10px] text-gray-600 mt-1">ESTADO: OPTIMIZADO // CONFIANZA: 94%</div>
                </div>
              </div>
              <span className="text-gray-600 text-xs">→</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
