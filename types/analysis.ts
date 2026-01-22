export interface Suggestion {
  id: string;
  type: 'heuristic' | 'cognitive_bias';
  category: string; // nombre de heurística o sesgo
  category_group: 'accessibility' | 'principles' | 'ux_writing';
  severity: 'critical' | 'warning' | 'info';
  title: string;
  description: string;
  coordinates?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  element?: string; // descripción del elemento UI
}

export interface AnalysisResult {
  imageUrl: string;
  suggestions: Suggestion[];
  summary: {
    totalSuggestions: number;
    criticalIssues: number;
    improvements: number;
  };
}

export interface AnalysisState {
  image: File | null;
  imagePreview: string | null;
  analysisResult: AnalysisResult | null;
  isLoading: boolean;
  error: string | null;
}
