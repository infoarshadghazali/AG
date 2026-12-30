import {BookReferenceCard, DiseaseCategoryId, ScoreBreakdownItem, ThermalType} from './types';

export type HikmatBookCategory =
  | 'classical_canon'
  | 'qarabadeen'
  | 'mufradat'
  | 'moalijat'
  | 'urdu_tibb'
  | 'herbal_research'
  | 'pharmacy_compound';

export interface HikmatBook {
  id: number;
  title: string;
  author: string;
  year: string;
  category: HikmatBookCategory;
  language: 'ur' | 'ar' | 'fa' | 'en';
  highlight?: boolean;
  note?: string;
}

export type MizajType =
  | 'گرم خشک'
  | 'گرم تر'
  | 'سرد خشک'
  | 'سرد تر'
  | 'معتدل'
  | 'گرم'
  | 'سرد'
  | (string & {});

export interface Herb {
  id: string;
  name: string; // Botanical / Arabic / Classical name
  urduName: string;
  mizaj: MizajType;
  thermal: ThermalType; // mapped to patient thermal constitution ('hot' | 'chilly' | 'ambithermal')
  diseaseCategories: DiseaseCategoryId[];
  keynotes: string[];
  symptomKeywords: string[];
  benefits: string[];
  dosage: string;
  form: string;
  precautions: string;
  muslih: string; // Corrective herb (مصلح)
  muzir: string; // Adverse effect if misused (مضرت)
  badal: string; // Substitute (بدل)
  bookRefs: string[];
}

export interface HikmatFormula {
  id: string;
  name: string;
  urduTitle: string;
  typeTag: string; // اطریفل / خمیرہ / جوارش / معجون / شربت / حبوب / لعوق / عرق / قرص
  diseaseCategories: DiseaseCategoryId[];
  targetDiseases: string[]; // disease ids
  targetSubDiseases?: string[]; // sub-disease ids
  ingredients: string[];
  ingredientWeights?: string[];
  preparationSteps?: string[];
  storageNote?: string;
  herbIds: string[];
  indications: string[];
  mizaj: MizajType;
  dosage: string;
  precautions: string;
  source: string;
  triggerKeywords: string[];
}

export interface HerbScore {
  herb: Herb;
  rawScore: number;
  percentage: number;
  diffFromTop: number;
  layerPoints: {
    disease: number;
    questions: number;
    repertory: number;
    patient: number;
  };
  matchedSignals: string[];
  whySelected: string;
  whyExcluded: string;
  coreFunction: string;
  composition: {
    madeFrom: string;
    activeIngredients: string;
    mechanism: string;
  };
  rank: number;
}

export type HikmatRecommendationMode = 'single' | 'dual' | 'triple' | 'compound';

export interface HikmatScoringResult {
  mode: HikmatRecommendationMode;
  modeEyebrow: string;
  modeTitle: string;
  modeExplanation: string;
  diagnosticAccuracy: number;
  pureMatch: number;
  topHerbs: HerbScore[];
  excludedRunnersUp: HerbScore[];
  allRanked: HerbScore[];
  matchingFormulas: {
    formula: HikmatFormula;
    matchPercentage: number;
    reasonSummary: string;
  }[];
  scoreBreakdown: ScoreBreakdownItem[];
  referenceCards: BookReferenceCard[];
  verifiedBooksCount: number;
}
