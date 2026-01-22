'use client';

import { Suggestion } from '@/types/analysis';
import { getHeuristicById } from '@/lib/ai/heuristics';
import { getCognitiveBiasById } from '@/lib/ai/cognitiveBiases';

interface SuggestionsPanelProps {
  suggestions: Suggestion[];
  onSuggestionHover?: (suggestion: Suggestion | null) => void;
  hoveredSuggestion: Suggestion | null;
}

export default function SuggestionsPanel({
  suggestions,
  onSuggestionHover,
  hoveredSuggestion,
}: SuggestionsPanelProps) {
  const getSeverityBadgeColor = (severity: Suggestion['severity']) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300';
      case 'warning':
        return 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300';
      case 'info':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300';
    }
  };

  const getSeverityLabel = (severity: Suggestion['severity']) => {
    switch (severity) {
      case 'critical':
        return 'Crítico';
      case 'warning':
        return 'Advertencia';
      case 'info':
        return 'Informativo';
      default:
        return 'General';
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

  const getCategoryGroupLabel = (group: string) => {
    switch (group) {
      case 'accessibility':
        return 'Mejoras de Accesibilidad';
      case 'principles':
        return 'Principios de Diseño y Sesgos Cognitivos';
      case 'ux_writing':
        return 'UX Writing';
      default:
        return 'Otras Mejoras';
    }
  };

  const groupedSuggestions = suggestions.reduce((acc, suggestion) => {
    // Default to 'principles' if no group is provided (backwards compatibility)
    const key = suggestion.category_group || 'principles';
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(suggestion);
    return acc;
  }, {} as Record<string, Suggestion[]>);

  if (suggestions.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <p className="text-gray-500 dark:text-gray-400 text-center">
          No se encontraron sugerencias de mejora.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 max-h-[800px] overflow-y-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Sugerencias de Mejora
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {suggestions.length} sugerencia{suggestions.length !== 1 ? 's' : ''} encontrada{suggestions.length !== 1 ? 's' : ''}
        </p>
      </div>

      <div className="space-y-8">
        {Object.entries(groupedSuggestions).map(([group, groupSuggestions]) => (
          <div key={group} className="border-b border-gray-200 dark:border-gray-700 pb-6 last:border-b-0">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg">
              {getCategoryGroupLabel(group)}
            </h3>
            <div className="space-y-4">
              {groupSuggestions.map((suggestion, index) => {
                const isHovered = hoveredSuggestion?.id === suggestion.id;
                const categoryName = getCategoryName(suggestion);

                return (
                  <div
                    key={suggestion.id}
                    onMouseEnter={() => onSuggestionHover?.(suggestion)}
                    onMouseLeave={() => onSuggestionHover?.(null)}
                    className={`
                      p-4 rounded-lg border-2 transition-all cursor-pointer relative
                      ${isHovered
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                        : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900'
                      }
                    `}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary-600 text-white text-sm font-bold shrink-0">
                          {suggestions.findIndex(s => s.id === suggestion.id) + 1}
                        </span>
                        <div className="flex flex-col">
                          <h4 className="font-semibold text-gray-900 dark:text-white">
                            {suggestion.title}
                          </h4>
                          <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                            {categoryName}
                          </span>
                        </div>
                      </div>
                      <span
                        className={`px-2 py-1 rounded text-xs font-medium shrink-0 ml-2 ${getSeverityBadgeColor(
                          suggestion.severity
                        )}`}
                      >
                        {getSeverityLabel(suggestion.severity)}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 dark:text-gray-300 ml-8">
                      {suggestion.description}
                    </p>
                    {suggestion.element && (
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 ml-8 italic">
                        Elemento: {suggestion.element}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
