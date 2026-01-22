import { create } from 'zustand';
import { AnalysisState, AnalysisResult } from '@/types/analysis';

interface AnalysisStore extends AnalysisState {
  setImage: (file: File | null, preview: string | null) => void;
  setAnalysisResult: (result: AnalysisResult | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

const initialState: AnalysisState = {
  image: null,
  imagePreview: null,
  analysisResult: null,
  isLoading: false,
  error: null,
};

export const useAnalysisStore = create<AnalysisStore>((set) => ({
  ...initialState,
  setImage: (file, preview) => set({ image: file, imagePreview: preview }),
  setAnalysisResult: (result) => set({ analysisResult: result }),
  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error }),
  reset: () => set(initialState),
}));
