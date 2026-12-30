import {BookReferenceCard, DiseaseCategoryId, ThermalType} from './types';

export type MedicalSystemId =
  | 'homeopathy'
  | 'hikmat'
  | 'allopathy'
  | 'naturopathy';

export type NewSystemId = 'allopathy' | 'naturopathy';

export type PressureBodyRegion = 'head' | 'hand' | 'foot' | 'neck_back' | 'body_abdomen';

export interface PressureVisualDiagram {
  region: PressureBodyRegion;
  pointCode: string;
  pointLabel: string;
  x: number;
  y: number;
  method: 'press' | 'rub';
  instruction: string;
}

export interface SystemColorTheme {
  headerBg: string;
  sectionBg: string;
  sectionBorder: string;
  cardBg: string;
  cardBorder: string;
  badgeBg: string;
  badgeText: string;
  accentText: string;
  subText: string;
  pillText: string;
  chipBg: string;
  softBorder: string;
}

export interface MedicalSystemMeta {
  id: MedicalSystemId;
  order: number;
  urduName: string;
  shortName: string;
  englishName: string;
  subtitle: string;
  booksCount: number;
  supportsFormula: boolean;
  maxSingleRemedies: number;
  safetyNote?: string;
  theme: SystemColorTheme;
}

export interface SystemBook {
  id?: number;
  title: string;
  author: string;
  year: string;
  category: 'canon' | 'materia' | 'formulary' | 'clinical' | 'modern';
  topics?: string[];
  highlight?: boolean;
}

export interface SystemRemedy {
  id: string;
  systemId: NewSystemId;
  name: string;
  urduName: string;
  shortUrdu: string;
  genericEn?: string;
  genericUr?: string;
  brandsEn?: string[];
  brandsUr?: string[];
  drugClassUr?: string;
  drugClassEn?: string;
  discoveredBy?: string;
  chemicalFormula?: string;
  localForms?: string;
  sideEffects?: string;
  interactions?: string;
  pregnancyNote?: string;
  organNote?: string;
  fullArticleUrdu?: string;
  form: string;
  route: string;
  thermal: ThermalType | 'neutral';
  madeFrom: string;
  activeIngredients: string;
  mechanism: string;
  dosage: string;
  benefits: string[];
  precautions: string;
  keynotes: string[];
  diseaseCategories: DiseaseCategoryId[];
  targetSubDiseases?: string[];
  symptomKeywords: string[];
  bookRefs: string[];
  visualDiagram?: PressureVisualDiagram;
}

export interface SystemFormula {
  id: string;
  systemId: NewSystemId;
  urduTitle: string;
  name: string;
  typeTag: string;
  route: string;
  ingredients: string[];
  steps: string[];
  dosage: string;
  precautions: string;
  indications: string[];
  diseaseCategories: DiseaseCategoryId[];
  targetDiseases?: string[];
  triggerKeywords: string[];
  source: string;
  remedyIds: string[];
}

export interface ScoredSystemRemedy {
  remedy: SystemRemedy;
  percentage: number;
  whySelected: string;
  matchedSignals: string[];
  rank: number;
}

export interface SystemScoringResult {
  meta: MedicalSystemMeta;
  pureMatch: number;
  diagnosticAccuracy: number;
  mode: 'single' | 'dual' | 'triple';
  modeExplanation: string;
  topRemedies: ScoredSystemRemedy[];
  matchingFormula?: {
    formula: SystemFormula;
    matchPercentage: number;
    reasonSummary: string;
  };
  scoreBreakdown: {
    label: string;
    points: number;
    maxPoints: number;
    matchPercentage: number;
  }[];
  topFiveBooks: BookReferenceCard[];
  verifiedBooksCount: number;
}
