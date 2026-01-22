'use client';

import ImageUploader from './ImageUploader';

interface HeroProps {
  onImageSelected: (file: File) => void;
  onObjectiveChange: (objective: string) => void;
  disabled?: boolean;
}

export default function Hero({ onImageSelected, onObjectiveChange, disabled }: HeroProps) {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
          Analiza tu interfaz
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
          Obtén sugerencias de mejora basadas en las heurísticas de Nielsen y sesgos cognitivos
        </p>
      </div>

      <div className="w-full max-w-2xl mx-auto mb-8">
        <label htmlFor="objective" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 text-left">
          Objetivo de la pantalla (Opcional)
        </label>
        <textarea
          id="objective"
          rows={3}
          className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
          placeholder="Ej: Aumentar la conversión de registro, mejorar la legibilidad del dashboard, etc."
          onChange={(e) => onObjectiveChange(e.target.value)}
          disabled={disabled}
        />
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 text-left">
          Proporcionar contexto ayuda a la IA a dar sugerencias más relevantes.
        </p>
      </div>

      <ImageUploader onImageSelected={onImageSelected} disabled={disabled} />
    </div>
  );
}
