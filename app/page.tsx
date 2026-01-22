'use client';

import { useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import Hero from './components/Hero';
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

  const handleImageSelected = useCallback(async (file: File) => {
    // Crear preview de la imagen
    const reader = new FileReader();
    reader.onloadend = () => {
      setImage(file, reader.result as string);
    };
    reader.readAsDataURL(file);

    // Iniciar análisis
    setAnalysisStarted(true);
    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('image', file);
      if (screenObjective.trim()) {
        formData.append('screenObjective', screenObjective.trim());
      }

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
  }, [setImage, setLoading, setError]);

  const handleReset = useCallback(() => {
    reset();
    setAnalysisStarted(false);
  }, [reset]);

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto">
        {!analysisStarted ? (
          <Hero
            onImageSelected={handleImageSelected}
            onObjectiveChange={setScreenObjective}
            disabled={isLoading}
          />
        ) : (
          <div className="w-full max-w-6xl mx-auto px-4 py-8">
            {isLoading && <LoadingSpinner />}

            {error && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-6">
                <p className="text-red-800 dark:text-red-200">{error}</p>
                <button
                  onClick={handleReset}
                  className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                >
                  Intentar de nuevo
                </button>
              </div>
            )}

            {!isLoading && !error && analysisResult && imagePreview && (
              <>
                <div className="text-center mb-6">
                  <button
                    onClick={handleReset}
                    className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                  >
                    Analizar otra imagen
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                  <div className="order-2 lg:order-1">
                    <ImageViewer
                      imageUrl={imagePreview}
                      suggestions={analysisResult.suggestions}
                      onSuggestionHover={setHoveredSuggestion}
                    />
                  </div>
                  <div className="order-1 lg:order-2">
                    <SuggestionsPanel
                      suggestions={analysisResult.suggestions}
                      onSuggestionHover={setHoveredSuggestion}
                      hoveredSuggestion={hoveredSuggestion}
                    />
                  </div>
                </div>

                {analysisResult.summary.totalSuggestions > 0 && (
                  <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4 mb-6">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">
                          {analysisResult.summary.totalSuggestions}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Total</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                          {analysisResult.summary.criticalIssues}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Críticas</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-amber-600 dark:text-amber-400">
                          {analysisResult.summary.improvements}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Mejoras</p>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
