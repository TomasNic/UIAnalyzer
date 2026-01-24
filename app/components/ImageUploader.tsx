'use client';

import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';

interface ImageUploaderProps {
  onImageSelected: (file: File) => void;
  selectedFile?: File | null;
  disabled?: boolean;
}

export default function ImageUploader({ onImageSelected, selectedFile, disabled }: ImageUploaderProps) {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      onImageSelected(acceptedFiles[0]);
    }
  }, [onImageSelected]);

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp']
    },
    maxFiles: 1,
    disabled,
    noClick: !!selectedFile, // Disable click on container if file is selected
  });

  if (selectedFile) {
    return (
      <div
        className={`
          w-full h-[500px] rounded-3xl border-2 border-cyan-500/50 bg-cyan-900/5
          flex flex-col items-center justify-center text-center transition-all duration-300 relative overflow-hidden
        `}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent pointer-events-none" />

        <div className="w-24 h-24 rounded-full bg-cyan-500/10 flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(6,182,212,0.2)] border border-cyan-500/20">
          <svg className="w-10 h-10 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h3 className="text-2xl font-bold text-white mb-2 tracking-wide">
          Archivo Cargado
        </h3>

        <p className="text-cyan-400 text-sm mb-8 font-mono tracking-wider">
          {selectedFile.name}
        </p>

        <button
          onClick={open}
          className="px-8 py-3 rounded-full border border-gray-700 text-gray-300 font-bold text-xs hover:bg-white/5 transition-colors uppercase tracking-widest"
        >
          Cambiar Archivo
        </button>
      </div>
    );
  }

  return (
    <div
      {...getRootProps()}
      className={`
        w-full h-[500px] rounded-3xl border-2 border-dashed
        flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300
        ${isDragActive
          ? 'border-cyan-500 bg-cyan-900/10'
          : 'border-[#333] hover:border-[#444] bg-[#0A0A0A]'
        }
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
      `}
    >
      <input {...getInputProps()} />

      <div className="w-20 h-20 rounded-full bg-[#1A1A1A] flex items-center justify-center mb-8 shadow-inner">
        <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
        </svg>
      </div>

      <h3 className="text-xl font-bold text-white mb-2 tracking-wide">
        Importar Archivo de Diseño
      </h3>

      <p className="text-gray-500 text-sm mb-6 max-w-xs leading-relaxed">
        Inyecte activos visuales para el procesamiento neural.
      </p>

      <div className="text-[10px] text-gray-600 uppercase tracking-widest font-bold mb-8">
        Formatos: [PNG, JPG, SVG, FIG]
      </div>

      <button className="px-8 py-3 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-bold text-sm hover:opacity-90 transition-opacity shadow-[0_0_20px_rgba(6,182,212,0.3)]">
        SELECCIONAR ARCHIVO
      </button>

      <div className="mt-12 flex gap-12 text-[10px] text-gray-600 font-bold uppercase tracking-widest">
        <div>Sincronización</div>
        <div>Arrastrar y<br />Soltar</div>
      </div>
    </div>
  );
}
