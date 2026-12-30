export type Gender = 'male' | 'female' | 'other' | '';
export type ThermalType = 'chilly' | 'hot' | 'ambithermal' | 'unknown' | '';
export type ThirstType = 'thirsty' | 'thirstless' | 'small_sips' | 'normal' | '';
export type DurationType = 'acute' | 'subacute' | 'chronic' | 'recurrent' | '';
export type SensitivityLevel = 'low' | 'normal' | 'high' | '';
export type SeverityLevel = 'mild' | 'moderate' | 'severe' | '';

export interface PatientInfo {
  name: string;
  age: string;
  gender: Gender;
  weight?: string;
  duration: DurationType;
  durations?: DurationType[];
  thermal: ThermalType;
  thermals?: ThermalType[];
  thirst: ThirstType;
  thirsts?: ThirstType[];
  sensitivity: SensitivityLevel;
  sensitivities?: SensitivityLevel[];
  severity: SeverityLevel;
  severities?: SeverityLevel[];
  mentalTraits: string[];
  existingConditions: string;
  currentMedicines: string;
  allergies?: string[];
  regularMedicines?: string[];
  existingDiseaseList?: string[];
  familyHistory?: string[];
  currentVitals?: string[];
  redFlags?: string[];
  notes: string;
}

export type BookCategory =
  | 'hahnemann'
  | 'urdu_pdf'
  | 'materia_medica'
  | 'repertory'
  | 'organon_philosophy'
  | 'clinical_therapeutics'
  | 'biochemic_tissue'
  | 'modern_research'
  | 'urdu_classics';

export interface Book {
  id: number;
  title: string;
  author: string;
  year?: string;
  category: BookCategory;
  language: 'ur' | 'en' | 'de' | 'fr' | 'la';
  highlight?: boolean;
  pdfUrl?: string;
  note?: string;
}

export interface Remedy {
  id: string;
  name: string;
  urduName: string;
  shortCode: string;
  potency: string;
  thermal: ThermalType;
  thirst?: ThirstType;
  keynotes: string[];
  modalitiesWorse: string[];
  modalitiesBetter: string[];
  mental: string[];
  antidotes?: string;
  complementary?: string;
  fromPdfIndex?: boolean;
  bookRefs: string[];
}

export interface DiagnosticOption {
  id: string;
  label: string;
  remedies: Record<string, number>;
}

export interface DiagnosticQuestion {
  id: string;
  question: string;
  helper?: string;
  multiSelect: boolean;
  options: DiagnosticOption[];
}

export interface RepertorySymptom {
  id: string;
  label: string;
  category: 'chief' | 'characteristic' | 'modality' | 'discharge_pain' | 'mental' | 'materia_medica';
  source: string;
  remedies: Record<string, number>;
}

export interface SubDisease {
  id: string;
  name: string;
  englishName: string;
  summary: string;
  primaryRemedies: string[];
  extraSymptoms?: RepertorySymptom[];
}

export type DiseaseCategoryId =
  | 'head_brain'
  | 'dental_mouth'
  | 'eyes'
  | 'ears'
  | 'nose_throat'
  | 'respiratory'
  | 'heart_blood'
  | 'digestive_liver'
  | 'kidney_urinary'
  | 'skin_hair'
  | 'bones_joints'
  | 'nerves_paralysis'
  | 'mental_sleep'
  | 'fever_epidemic'
  | 'diabetes_glands'
  | 'women_health'
  | 'pregnancy_birth'
  | 'children'
  | 'male_health'
  | 'injuries_firstaid'
  | 'cancer_nosodes';

export interface DiseaseCategory {
  id: DiseaseCategoryId;
  name: string;
  englishName: string;
  description: string;
}

export interface Disease {
  id: string;
  categoryId: DiseaseCategoryId;
  name: string;
  englishName: string;
  keywords: string[];
  summary: string;
  subDiseases: SubDisease[];
  questions: DiagnosticQuestion[];
  symptoms: RepertorySymptom[];
  bookRefs: string[];
}

export interface CombinationFormula {
  id: string;
  name: string;
  urduTitle: string;
  brandTag?: string;
  remedies: {remedyId: string; name: string; potency: string}[];
  indications: string[];
  diseaseCategories: DiseaseCategoryId[];
  triggerKeywords: string[];
  dosage: string;
  form?: string;
  modalityNote?: string;
  source: string;
  isFromPdf?: boolean;
  isSchwabe?: boolean;
}

export interface RemedyScore {
  remedy: Remedy;
  rawScore: number;
  percentage: number;
  diffFromTop: number;
  matchedSymptoms: string[];
  matchedQuestions: string[];
  patientFitNotes: string[];
  suggestedPotency: string;
  alternativePotency: string;
  whySelected: string;
  whyExcluded: string;
  coreFunction: string;
  composition: {
    madeFrom: string;
    activeIngredients: string;
    mechanism: string;
  };
  benefits: {
    scope: string;
    favorableState: string;
    complementaryNote: string;
    antidotesNote: string;
    inimicalNote: string;
    followsWellNote: string;
    modalitiesNote: string;
    mentalNote: string;
    bookSources: string[];
  };
  constitutionLabel: string;
  rank: number;
}

export interface ScoreBreakdownItem {
  label: string;
  points: number;
  maxPoints: number;
  matchPercentage: number;
}

export interface BookReferenceCard {
  title: string;
  author: string;
  year: string;
  excerpt: string;
  matchedContext: string;
  verificationLabel: string;
}

export type RecommendationMode = 'single' | 'dual' | 'triple' | 'combination';

export interface ScoringResult {
  mode: RecommendationMode;
  modeTitle: string;
  modeEyebrow: string;
  modeExplanation: string;
  diagnosticAccuracy: number;
  pureMatch: number;
  topRemedies: RemedyScore[];
  excludedRunnersUp: RemedyScore[];
  allRanked: RemedyScore[];
  matchingCombinations: {
    formula: CombinationFormula;
    matchPercentage: number;
    matchedTriggers: string[];
    reasonSummary: string;
  }[];
  auditItems: string[];
  scoreBreakdown: ScoreBreakdownItem[];
  potencyDetails: {
    recommended: string;
    alternative: string;
    caseType: string;
    sensitivityLabel: string;
    severityLabel: string;
    rationale: string;
  };
  dosingDetails: {
    form: string;
    doseAmount: string;
    frequency: string;
    timing: string;
    avoidList: string;
  };
  referenceCards: BookReferenceCard[];
  verifiedBooksCount: number;
  totalSelectedItems: number;
  totalSignalsCount: number;
  dosageGuidance: string[];
  citedBooks: string[];
}

export interface SavedCase {
  id: string;
  createdAt: string;
  patient: PatientInfo;
  primaryDiseaseName: string;
  primarySubDiseaseName?: string;
  selectedSymptomCount: number;
  resultMode: RecommendationMode;
  topRemedyNames: string[];
  topScore: number;
  stateSnapshot: {
    selectedDiseaseId: string;
    selectedSubDiseaseId: string;
    selectedSubDiseaseIds?: string[];
    coOccurringDiseaseIds: string[];
    selectedQuestionOptions: Record<string, string[]>;
    selectedSymptomIds: string[];
  };
}
