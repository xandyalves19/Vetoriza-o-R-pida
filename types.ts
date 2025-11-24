export interface LeadData {
  name: string;
  email: string;
  projectType: 'logotipo' | 'ilustracao' | 'estampa' | 'outro';
  description: string;
}

export interface AIAnalysis {
  technicalSummary: string;
  complexity: 'Baixa' | 'Média' | 'Alta';
  suggestedFormats: string[];
  estimatedTurnaround: string;
  marketingHook: string;
}

export interface LoadingState {
  status: 'idle' | 'analyzing' | 'completed' | 'error';
  message?: string;
}
