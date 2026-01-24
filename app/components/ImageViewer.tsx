'use client';

import { useEffect, useState } from 'react';
import { Suggestion } from '@/types/analysis';

interface ImageViewerProps {
  imageUrl: string;
  suggestions: Suggestion[];
  onSuggestionHover?: (suggestion: Suggestion | null) => void;
}

export default function ImageViewer({ imageUrl }: ImageViewerProps) {
  const [imageLoaded, setImageLoaded] = useState(false);

  // Resetear estado cuando cambia la imagen
  useEffect(() => {
    setImageLoaded(false);
  }, [imageUrl]);

  return (
    <div className="w-full flex justify-center">
      <div className="relative inline-block w-full">
        {!imageLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#111] rounded-lg z-10 h-64">
            <p className="text-gray-500 text-xs tracking-widest uppercase">Cargando imagen...</p>
          </div>
        )}
        <img
          src={imageUrl}
          alt="Interfaz analizada"
          style={{
            maxWidth: '100%',
            height: 'auto',
            display: 'block',
          }}
          className={`border border-[#333] rounded-lg transition-opacity duration-500 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => setImageLoaded(true)}
        />
      </div>
    </div>
  );
}
