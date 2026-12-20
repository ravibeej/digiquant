export type CategoryId =
  | 'finance'
  | 'investment'
  | 'math'
  | 'health'
  | 'conversion'
  | 'datetime'
  | 'everyday'
  | 'business'
  | 'realestate'
  | 'statistics';

export interface CategoryInfo {
  id: CategoryId;
  name: string;
  nameHi: string;
  description: string;
  descriptionHi: string;
  icon: string;
  count?: number;
  color: string;
}

export interface CalculatorItem {
  id: string;
  name: string;
  nameHi: string;
  category: CategoryId;
  route: string;
  description: string;
  descriptionHi: string;
  icon: string;
  keywords: string[];
  synonyms: string[];
  popular?: boolean;
  featured?: boolean;
  formula?: string;
  formulaDescription?: string;
  formulaDescriptionHi?: string;
}

export interface CalculationHistoryItem {
  id: string;
  calculatorId: string;
  calculatorName: string;
  timestamp: number;
  inputs: Record<string, any>;
  summary: string;
  route: string;
}
