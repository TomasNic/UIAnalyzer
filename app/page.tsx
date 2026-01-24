'use client';

import { useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import Hero from './components/Hero';
import Sidebar from './components/Sidebar';
import LoadingSpinner from './components/LoadingSpinner';
import SuggestionsPanel from './components/SuggestionsPanel';
import { useAnalysisStore } from '@/lib/store/analysisStore';
import { Suggestion } from '@/types/analysis';

// Cargar ImageViewer solo en el cliente para evitar problemas con SSR y Konva
const ImageViewer = dynamic(() => import('./components/ImageViewer'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-96 bg-gray-100 dark:bg-gray-800 rounded-lg">
      <p className="text-gray-500">Cargando visualizador...</p>
    </div>
  ),
});

export default function Home() {
  const { imagePreview, analysisResult, isLoading, error, setImage, setLoading, setError, reset } = useAnalysisStore();
  const [analysisStarted, setAnalysisStarted] = useState(false);
  const [hoveredSuggestion, setHoveredSuggestion] = useState<Suggestion | null>(null);
  const [screenObjective, setScreenObjective] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [provider, setProvider] = useState<'openai' | 'grok'>('openai');

  const handleImageSelected = useCallback((file: File) => {
    setSelectedFile(file);
    // Crear preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setImage(file, reader.result as string);
    };
    reader.readAsDataURL(file);
  }, [setImage]);

  const handleStartAnalysis = useCallback(async () => {
    if (!selectedFile) return;

    setAnalysisStarted(true);
    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('image', selectedFile);
      if (screenObjective.trim()) {
        formData.append('screenObjective', screenObjective.trim());
      }
      formData.append('provider', provider);

      const response = await fetch('/api/analyze', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Error al analizar la imagen');
      }

      const result = await response.json();
      useAnalysisStore.getState().setAnalysisResult(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
    } finally {
      setLoading(false);
    }
  }, [selectedFile, screenObjective, provider, setLoading, setError]);

  const handleReset = useCallback(() => {
    reset();
    setAnalysisStarted(false);
    setSelectedFile(null);
  }, [reset]);

  return (
    <div className="min-h-screen bg-[#050505] flex">
      {/* Visual Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <main className="flex-1 ml-64 p-8 lg:p-12 relative overflow-hidden">
        {/* Top Navigation / Breadcrumbs */}
        <header className="flex justify-between items-center mb-16">
          <div className="flex items-center gap-4 text-[10px] font-bold tracking-[0.2em]">
            <span className="text-cyan-400">PRO</span>
            <span className="text-gray-600">/</span>
            <span className="text-gray-400">MOTOR DE ANÁLISIS</span>
          </div>
          <div className="flex items-center gap-8">
            <div className="text-[10px] font-bold tracking-[0.2em] text-gray-500 cursor-pointer hover:text-white">DIRECTORIO</div>
            <div className="text-[10px] font-bold tracking-[0.2em] text-gray-500 cursor-pointer hover:text-white">PROTOCOLO</div>
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-gray-700 to-gray-600 border border-gray-500 relative">
              {/* User Avatar Placeholder */}
              <div className="absolute bottom-0 right-0 w-2 h-2 bg-green-500 rounded-full border border-[#050505]"></div>
            </div>
          </div>
        </header>


        {!analysisStarted ? (
          <Hero
            onImageSelected={handleImageSelected}
            onObjectiveChange={setScreenObjective}
            onAnalyzeClick={handleStartAnalysis}
            selectedFile={selectedFile}
            disabled={isLoading}
            provider={provider}
            onProviderChange={setProvider}
          />
        ) : (
          <div className="w-full max-w-7xl mx-auto animate-in fade-in duration-700">

            {/* Analysis View - Keeping existing logic but restyling container if needed */}
            {isLoading && (
              <div className="flex flex-col items-center justify-center p-20">
                <LoadingSpinner />
                <p className="mt-8 text-cyan-400 font-mono text-xs tracking-widest animate-pulse">PROCESANDO REDES NEURONALES...</p>
              </div>
            )}

            {error && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-6 mb-6 backdrop-blur-sm">
                <p className="text-red-400 font-mono mb-4">Error de sistema detectar :: {error}</p>
                <button
                  onClick={handleReset}
                  className="px-6 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg text-xs font-bold tracking-wider transition-all"
                >
                  REINICIAR PROTOCOLO
                </button>
              </div>
            )}

            {!isLoading && !error && analysisResult && imagePreview && (
              <>
                <div className="flex justify-between items-center mb-8 pb-8 border-b border-[#1F1F1F]">
                  <h2 className="text-2xl font-bold text-white">Resultados del Análisis</h2>
                  <button
                    onClick={handleReset}
                    className="px-6 py-3 bg-[#111] hover:bg-[#222] border border-[#333] text-white rounded-xl text-xs font-bold tracking-wider transition-all"
                  >
                    NUEVO ANÁLISIS
                  </button>
                </div>

                {/* KPI Summary moved to top */}
                {analysisResult.summary.totalSuggestions > 0 && (
                  <div className="grid grid-cols-3 gap-6 mb-8 mt-4">
                    <div className="bg-[#0A0A0A] border border-[#1F1F1F] rounded-2xl p-6 text-center">
                      <div className="text-4xl font-bold text-white mb-2">{analysisResult.summary.totalSuggestions}</div>
                      <div className="text-[10px] text-gray-500 uppercase tracking-widest">Total Hallazgos</div>
                    </div>
                    <div className="bg-[#0A0A0A] border border-red-900/30 rounded-2xl p-6 text-center">
                      <div className="text-4xl font-bold text-red-500 mb-2">{analysisResult.summary.criticalIssues}</div>
                      <div className="text-[10px] text-gray-500 uppercase tracking-widest">Críticos</div>
                    </div>
                    <div className="bg-[#0A0A0A] border border-amber-900/30 rounded-2xl p-6 text-center">
                      <div className="text-4xl font-bold text-amber-500 mb-2">{analysisResult.summary.improvements}</div>
                      <div className="text-[10px] text-gray-500 uppercase tracking-widest">Mejoras</div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mb-8">
                  <div className="order-2 xl:order-1 bg-[#0A0A0A] border border-[#1F1F1F] rounded-3xl p-6">
                    <ImageViewer
                      imageUrl={imagePreview}
                      suggestions={analysisResult.suggestions}
                      onSuggestionHover={setHoveredSuggestion}
                    />
                  </div>
                  <div className="order-1 xl:order-2 h-full">
                    <SuggestionsPanel
                      suggestions={analysisResult.suggestions}
                      onSuggestionHover={setHoveredSuggestion}
                      hoveredSuggestion={hoveredSuggestion}
                    />
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* Footer */}
        <footer className="mt-20 pt-8 border-t border-[#1F1F1F] flex justify-between items-center text-[10px] font-bold text-gray-700 tracking-[0.2em] uppercase">
          <div>SISTEMA_VERSION_4.0 // ENLACE_ENCRIPTADO_ESTABLECIDO</div>
          <div className="flex gap-8">
            <span className="hover:text-gray-500 cursor-pointer">LEGAL</span>
            <span className="hover:text-gray-500 cursor-pointer">NODO</span>
            <span className="text-cyan-600 hover:text-cyan-400 cursor-pointer">EXPANSIÓN</span>
          </div>
        </footer>
      </main>
    </div>
  );
}
