'use client';

import ImageUploader from './ImageUploader';

interface HeroProps {
  onImageSelected: (file: File) => void;
  disabled?: boolean;
}

export default function Hero({ onImageSelected, disabled }: HeroProps) {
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
      
      <ImageUploader onImageSelected={onImageSelected} disabled={disabled} />
    </div>
  );
}
