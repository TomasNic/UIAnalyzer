'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { Suggestion } from '@/types/analysis';

interface ImageViewerProps {
  imageUrl: string;
  suggestions: Suggestion[];
  onSuggestionHover?: (suggestion: Suggestion | null) => void;
}

export default function ImageViewer({ imageUrl, suggestions, onSuggestionHover }: ImageViewerProps) {
  const [imageSize, setImageSize] = useState({ width: 800, height: 600, naturalWidth: 800, naturalHeight: 600 });
  const [imageLoaded, setImageLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  // Resetear estado cuando cambia la imagen
  useEffect(() => {
    setImageLoaded(false);
  }, [imageUrl]);

  const handleImageLoad = useCallback(() => {
    const img = imageRef.current;
    if (!img || !img.naturalWidth || !img.naturalHeight) {
      console.warn('Imagen sin dimensiones válidas');
      return;
    }

    // Pequeño delay para asegurar que el navegador haya renderizado completamente
    const updateSize = () => {
      // Usar getBoundingClientRect para obtener dimensiones precisas
      const rect = img.getBoundingClientRect();
      const renderedWidth = rect.width;
      const renderedHeight = rect.height;
      
      if (renderedWidth > 0 && renderedHeight > 0) {
        setImageSize({ 
          width: renderedWidth, 
          height: renderedHeight,
          naturalWidth: img.naturalWidth,
          naturalHeight: img.naturalHeight
        });
        setImageLoaded(true);
      } else {
        // Fallback: usar offsetWidth/offsetHeight
        const fallbackWidth = img.offsetWidth || img.clientWidth;
        const fallbackHeight = img.offsetHeight || img.clientHeight;
        
        if (fallbackWidth > 0 && fallbackHeight > 0) {
          setImageSize({ 
            width: fallbackWidth, 
            height: fallbackHeight,
            naturalWidth: img.naturalWidth,
            naturalHeight: img.naturalHeight
          });
          setImageLoaded(true);
        } else {
          // Último fallback: calcular basado en natural dimensions
          if (containerRef.current) {
            const containerWidth = containerRef.current.clientWidth || 800;
            const maxWidth = Math.min(containerWidth - 32, 1200);
            const aspectRatio = img.naturalWidth / img.naturalHeight;
            const width = Math.min(maxWidth, img.naturalWidth);
            const height = width / aspectRatio;
            setImageSize({ 
              width, 
              height,
              naturalWidth: img.naturalWidth,
              naturalHeight: img.naturalHeight
            });
            setImageLoaded(true);
          }
        }
      }
    };

    // Usar requestAnimationFrame para asegurar que el renderizado esté completo
    requestAnimationFrame(() => {
      setTimeout(updateSize, 50);
    });
  }, []);

  // Verificar si la imagen ya está cargada cuando cambia imageUrl
  useEffect(() => {
    const img = imageRef.current;
    if (img && img.complete && img.naturalWidth > 0 && !imageLoaded) {
      handleImageLoad();
    }
  }, [imageUrl, imageLoaded, handleImageLoad]);

  const getSeverityColor = useCallback((severity: Suggestion['severity']) => {
    switch (severity) {
      case 'critical':
        return '#ef4444'; // red-500
      case 'warning':
        return '#f59e0b'; // amber-500
      case 'info':
        return '#3b82f6'; // blue-500
      default:
        return '#6b7280'; // gray-500
    }
  }, []);

  const handleAnnotationMouseEnter = useCallback((suggestion: Suggestion) => {
    onSuggestionHover?.(suggestion);
  }, [onSuggestionHover]);

  const handleAnnotationMouseLeave = useCallback(() => {
    onSuggestionHover?.(null);
  }, [onSuggestionHover]);

  return (
    <div ref={containerRef} className="w-full flex justify-center">
      <div className="relative inline-block">
        {!imageLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg z-10">
            <p className="text-gray-500">Cargando imagen...</p>
          </div>
        )}
        <div className="relative">
          <img
            ref={imageRef}
            src={imageUrl}
            alt="Interfaz analizada"
            style={{
              maxWidth: '100%',
              height: 'auto',
              display: 'block',
            }}
            className="border border-gray-200 dark:border-gray-700 rounded-lg"
            onLoad={handleImageLoad}
          />
          {/* Overlay con anotaciones - solo mostrar cuando la imagen esté cargada */}
          {imageLoaded && imageRef.current && (
            <div
              ref={overlayRef}
              className="absolute top-0 left-0 pointer-events-none"
              style={{
                width: `${imageSize.width}px`,
                height: `${imageSize.height}px`,
              }}
            >
          {suggestions.map((suggestion, index) => {
            if (!suggestion.coordinates) return null;

            const { x, y, width, height } = suggestion.coordinates;
            const color = getSeverityColor(suggestion.severity);

            // Las coordenadas vienen como porcentajes (0-100) de las dimensiones de la imagen
            // Aplicar directamente a las dimensiones renderizadas
            const pixelX = (x / 100) * imageSize.width;
            const pixelY = (y / 100) * imageSize.height;
            const pixelWidth = (width / 100) * imageSize.width;
            const pixelHeight = (height / 100) * imageSize.height;

            return (
              <div
                key={suggestion.id}
                className="absolute pointer-events-auto cursor-pointer"
                style={{
                  left: `${pixelX}px`,
                  top: `${pixelY}px`,
                  width: `${pixelWidth}px`,
                  height: `${pixelHeight}px`,
                }}
                onMouseEnter={() => handleAnnotationMouseEnter(suggestion)}
                onMouseLeave={handleAnnotationMouseLeave}
              >
                {/* Rectángulo de anotación */}
                <div
                  className="absolute inset-0 border-2"
                  style={{
                    borderColor: color,
                    borderStyle: 'dashed',
                    backgroundColor: `${color}20`,
                  }}
                />
                {/* Número de referencia */}
                <div
                  className="absolute flex items-center justify-center text-white font-bold text-sm"
                  style={{
                    left: 0,
                    top: '-25px',
                    width: '25px',
                    height: '25px',
                    backgroundColor: color,
                    borderRadius: '4px 4px 0 0',
                  }}
                >
                  {index + 1}
                </div>
              </div>
            );
          })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
