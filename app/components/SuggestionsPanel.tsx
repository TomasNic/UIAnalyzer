'use client';

import { useState } from 'react';
import { Suggestion } from '@/types/analysis';
import { getHeuristicById } from '@/lib/ai/heuristics';
import { getCognitiveBiasById } from '@/lib/ai/cognitiveBiases';

interface SuggestionsPanelProps {
  suggestions: Suggestion[];
  onSuggestionHover?: (suggestion: Suggestion | null) => void;
  hoveredSuggestion: Suggestion | null;
}

type TabType = 'accessibility' | 'principles' | 'ux_writing';

export default function SuggestionsPanel({
  suggestions,
  onSuggestionHover,
  hoveredSuggestion,
}: SuggestionsPanelProps) {
  const [activeTab, setActiveTab] = useState<TabType>('accessibility');

  const getSeverityBadgeColor = (severity: Suggestion['severity']) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-900/40 text-red-200 border border-red-900';
      case 'warning':
        return 'bg-amber-900/40 text-amber-200 border border-amber-900';
      case 'info':
        return 'bg-blue-900/40 text-blue-200 border border-blue-900';
      default:
        return 'bg-gray-800 text-gray-300 border border-gray-700';
    }
  };

  const getSeverityLabel = (severity: Suggestion['severity']) => {
    switch (severity) {
      case 'critical':
        return 'CRÍTICO';
      case 'warning':
        return 'ADVERTENCIA';
      case 'info':
        return 'INFO';
      default:
        return 'GENERAL';
    }
  };

  const getCategoryName = (suggestion: Suggestion) => {
    if (suggestion.type === 'heuristic') {
      const heuristic = getHeuristicById(suggestion.category);
      return heuristic?.name || suggestion.category;
    } else {
      const bias = getCognitiveBiasById(suggestion.category);
      return bias?.name || suggestion.category;
    }
  };

  const categories: { id: TabType; label: string }[] = [
    { id: 'accessibility', label: 'ACCESIBILIDAD' },
    { id: 'principles', label: 'PRINCIPIOS & SESGOS' },
    { id: 'ux_writing', label: 'UX WRITING' },
  ];

  const filteredSuggestions = suggestions.filter(s => {
    const group = s.category_group || 'principles'; // Default fallback
    return group === activeTab;
  });

  if (suggestions.length === 0) {
    return (
      <div className="bg-[#0A0A0A] border border-[#1F1F1F] rounded-2xl p-6 h-full flex items-center justify-center">
        <p className="text-gray-500 text-center font-mono text-xs">
          NO SE ENCONTRARON HALLAZGOS.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-[#0A0A0A] border border-[#1F1F1F] rounded-3xl p-6 h-full flex flex-col overflow-hidden">
      <div className="mb-6 flex-none">
        <h2 className="text-xl font-bold text-white mb-4 tracking-wide">
          Hallazgos Detectados
        </h2>

        {/* Tabs */}
        <div className="flex space-x-2 border-b border-[#222] pb-1 overflow-x-auto scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`
                px-4 py-2 text-[10px] font-bold tracking-[0.15em] uppercase whitespace-nowrap transition-all rounded-t-lg
                ${activeTab === cat.id
                  ? 'bg-[#111] text-cyan-400 border-b-2 border-cyan-500'
                  : 'text-gray-600 hover:text-gray-400'
                }
              `}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
        {filteredSuggestions.length > 0 ? (
          <div className="space-y-4">
            {filteredSuggestions.map((suggestion, index) => {
              const isHovered = hoveredSuggestion?.id === suggestion.id;
              const categoryName = getCategoryName(suggestion);

              return (
                <div
                  key={suggestion.id}
                  onMouseEnter={() => onSuggestionHover?.(suggestion)}
                  onMouseLeave={() => onSuggestionHover?.(null)}
                  className={`
                    p-5 rounded-xl border transition-all cursor-pointer relative group
                    ${isHovered
                      ? 'border-cyan-500/50 bg-cyan-900/10'
                      : 'border-[#222] bg-[#0F0F0F] hover:border-[#333]'
                    }
                  `}
                >
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-[10px] font-bold tracking-widest text-gray-500 uppercase line-clamp-1 max-w-[60%]">
                      {categoryName}
                    </span>
                    <span
                      className={`px-2 py-1 rounded text-[10px] font-bold tracking-wider ${getSeverityBadgeColor(
                        suggestion.severity
                      )}`}
                    >
                      {getSeverityLabel(suggestion.severity)}
                    </span>
                  </div>

                  <h4 className="font-bold text-white text-sm mb-2 group-hover:text-cyan-400 transition-colors">
                    {suggestion.title}
                  </h4>

                  <p className="text-xs text-gray-400 leading-relaxed">
                    {suggestion.description}
                  </p>

                  {suggestion.element && (
                    <div className="mt-3 pt-3 border-t border-[#222] flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-500"></span>
                      <p className="text-[10px] text-gray-500 font-mono">
                        TARGET: {suggestion.element}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="h-40 flex items-center justify-center text-gray-600 text-xs italic">
            No hay sugerencias en esta categoría.
          </div>
        )}
      </div>
    </div>
  );
}
