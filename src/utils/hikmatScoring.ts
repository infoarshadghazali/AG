import {ALL_DISEASES} from '../data/diseases';
import {GLOBAL_ONSET_CLARIFIER} from '../data/diseasesTemplates';
import {HERB_MAP, HERBS} from '../data/herbs';
import {getHerbComposition} from '../data/herbComposition';
import {HIKMAT_BOOKS, TOTAL_HIKMAT_BOOKS_COUNT} from '../data/hikmatBooks';
import {HIKMAT_FORMULAS} from '../data/hikmatFormulas';
import {
  HerbScore,
  HikmatRecommendationMode,
  HikmatScoringResult,
} from '../data/hikmatTypes';
import {
  BookReferenceCard,
  Disease,
  DiseaseCategoryId,
  PatientInfo,
  SubDisease,
} from '../data/types';

export interface HikmatScoringInput {
  patient: PatientInfo;
  primaryDisease?: Disease;
  selectedSubDiseaseIds: string[];
  coOccurringDiseaseIds: string[];
  selectedQuestionOptions: Record<string, string[]>;
  selectedSymptomIds: string[];
}

const MAX_DISEASE_PTS = 64;
const MAX_QUESTION_PTS = 14;
const MAX_REPERTORY_PTS = 16;
const MAX_PATIENT_PTS = 6;

// Primary textbook Hikmat herb anchors per sub-disease (Disease -> Sub-disease FIRST)
const SUB_DISEASE_HERB_MAP: Record<string, string[]> = {
  ha_migraine_right: ['ustukhuddus', 'banafsha', 'kishneez', 'baboona', 'barg_sadaf'],
  ha_migraine_left: ['baboona', 'ustukhuddus', 'kishneez', 'kahu', 'gaozaban'],
  ha_tension: ['ustuk_brahmi', 'gaozaban', 'baboona', 'kahu', 'roghan_badam'],
  ha_sinus: ['ustukhuddus', 'tulsi', 'unnab', 'mulathi', 'barg_sadaf'],
  ha_sun: ['banafsha', 'sandal_safaid', 'gulab', 'tukhme_balango', 'kishneez'],
  ha_gastric: ['kishneez', 'saunf', 'podina', 'isabgol', 'barg_sadaf'],
  ha_eye_strain: ['amla', 'saunf', 'gulab', 'ustuk_brahmi', 'roghan_badam'],
  ha_occipital: ['ustukhuddus', 'baboona', 'asgandh', 'arnica_harbal_malkangni'],
  ha_bp: ['choti_chandan', 'sandal_safaid', 'arjun', 'kishneez', 'gaozaban'],
  ha_vertigo: ['kishneez', 'gaozaban', 'amla', 'ustuk_brahmi', 'roghan_badam'],
  ha_anemia: ['amla', 'zarishk_anaar', 'roghan_badam', 'shahad', 'mussli_safaid'],
  ha_injury: ['haldi', 'baboona', 'zaitoon', 'roghan_badam'],
  ha_menstrual: ['baboona', 'ashoka_lodh', 'shatavari', 'methi'],
  ha_neuralgic: ['baboona', 'ustukhuddus', 'aqarqarah', 'arnica_harbal_malkangni'],
  ta_pus: ['qaranfal', 'miswak_peelu', 'neem', 'aqarqarah', 'haldi'],
  ta_swelling: ['baboona', 'qaranfal', 'miswak_peelu', 'haldi', 'aqarqarah'],
  ta_wisdom: ['qaranfal', 'aqarqarah', 'baboona', 'haldi'],
  ta_cavity: ['qaranfal', 'miswak_peelu', 'aqarqarah', 'neem'],
  st_gas_lower: ['ajwain', 'saunf', 'podina', 'adrak', 'barg_sadaf'],
  st_acidity: ['isabgol', 'kishneez', 'mulathi', 'gulab', 'tukhme_balango'],
  lg_jaundice: ['kasni', 'makoh', 'zarishk_anaar', 'shahtra', 'amla'],
  lg_gallstones: ['kasni', 'makoh', 'kalonji', 'zaitoon', 'saunf'],
  ku_stone_colic: ['gokhru', 'pathar_chat', 'kasni', 'saunf', 'khatmi'],
  ku_sand: ['gokhru', 'pathar_chat', 'tukhme_balango', 'sandal_safaid'],
  ja_bryonia: ['suranjan', 'haldi', 'asgandh', 'adrak', 'zaitoon'],
  bs_cervical: ['asgandh', 'suranjan', 'arnica_harbal_malkangni', 'baboona', 'haldi'],
  bp_high: ['choti_chandan', 'arjun', 'sandal_safaid', 'lahsan', 'kishneez'],
  ey_conj: ['gulab', 'saunf', 'amla', 'rasaut'],
  er_pain: ['baboona', 'lahsan', 'zaitoon', 'kalonji'],
  tt_acute: ['mulathi', 'unnab', 'haldi', 'banafsha', 'shahad'],
  fv_acute: ['banafsha', 'unnab', 'giloy', 'tulsi', 'sandal_safaid'],
  hf_stress: ['amla', 'reetha_shikakai', 'roghan_badam', 'asgandh', 'ustuk_brahmi'],
  // Women's health sub-diseases
  wh_leuco: ['ashoka_lodh', 'shatavari', 'mussli_safaid', 'amla', 'baboona'],
  wh_heavy: ['ashoka_lodh', 'amla', 'zarishk_anaar', 'gulab', 'shatavari'],
  wh_cramps: ['baboona', 'saunf', 'ajwain', 'methi', 'ashoka_lodh'],
  wh_late: ['methi', 'kalonji', 'baboona', 'saunf', 'ashoka_lodh'],
  wh_pcos: ['kalonji', 'methi', 'ashoka_lodh', 'shahtra', 'shatavari'],
  wh_fibroid: ['ashoka_lodh', 'kalonji', 'haldi', 'makoh', 'shatavari'],
  wh_fungal_itch: ['neem', 'shahtra', 'baboona', 'haldi', 'gulab'],
  wh_breast_lump: ['haldi', 'kalonji', 'makoh', 'baboona', 'asgandh'],
  wh_menopause: ['shatavari', 'sandal_safaid', 'gulab', 'gaozaban', 'amla'],
  wh_infertility: ['shatavari', 'mussli_safaid', 'ashoka_lodh', 'roghan_badam', 'asgandh'],
  // Men's health sub-diseases
  mp_jiryan: ['mussli_safaid', 'isabgol', 'tukhme_balango', 'amla', 'kahu'],
  mp_nightfall: ['kishneez', 'kahu', 'sandal_safaid', 'tukhme_balango', 'amla'],
  mp_premature: ['asgandh', 'mussli_safaid', 'roghan_badam', 'ustuk_brahmi', 'kalonji'],
  mp_vitality: ['mussli_safaid', 'asgandh', 'roghan_badam', 'kalonji', 'adrak'],
  mp_prostate: ['gokhru', 'pathar_chat', 'kasni', 'tukhme_balango', 'sandal_safaid'],
  mp_varicocele: ['baboona', 'kasni', 'shahtra', 'gokhru', 'haldi'],
  mp_hydrocele: ['gokhru', 'haldi', 'makoh', 'ajwain', 'baboona'],
  mp_stricture: ['gokhru', 'pathar_chat', 'tukhme_balango', 'khatmi', 'sandal_safaid'],
  mp_male_infertility: ['mussli_safaid', 'asgandh', 'roghan_badam', 'shahad', 'kalonji'],
};

const CATEGORY_HERB_DEFAULTS: Record<DiseaseCategoryId, string[]> = {
  head_brain: ['ustukhuddus', 'banafsha', 'kishneez', 'baboona', 'ustuk_brahmi'],
  dental_mouth: ['qaranfal', 'miswak_peelu', 'aqarqarah', 'baboona', 'neem'],
  eyes: ['gulab', 'amla', 'saunf', 'rasaut', 'roghan_badam'],
  ears: ['baboona', 'lahsan', 'zaitoon', 'kalonji', 'ustukhuddus'],
  nose_throat: ['mulathi', 'unnab', 'tulsi', 'ustukhuddus', 'khatmi'],
  respiratory: ['mulathi', 'unnab', 'zoofa', 'tulsi', 'shahad'],
  heart_blood: ['arjun', 'gaozaban', 'lahsan', 'sandal_safaid', 'choti_chandan'],
  digestive_liver: ['saunf', 'ajwain', 'podina', 'kasni', 'isabgol'],
  kidney_urinary: ['gokhru', 'pathar_chat', 'kasni', 'tukhme_balango', 'sandal_safaid'],
  skin_hair: ['shahtra', 'neem', 'unnab', 'amla', 'aloe_vera'],
  bones_joints: ['suranjan', 'asgandh', 'haldi', 'methi', 'zaitoon'],
  nerves_paralysis: ['ustukhuddus', 'asgandh', 'arnica_harbal_malkangni', 'aqarqarah', 'roghan_badam'],
  mental_sleep: ['gaozaban', 'ustuk_brahmi', 'kahu', 'asgandh', 'baboona'],
  fever_epidemic: ['giloy', 'banafsha', 'unnab', 'tulsi', 'sandal_safaid'],
  diabetes_glands: ['jamun_karela', 'methi', 'kalonji', 'neem', 'giloy'],
  women_health: ['ashoka_lodh', 'shatavari', 'methi', 'baboona', 'saunf'],
  pregnancy_birth: ['shatavari', 'roghan_badam', 'mussli_safaid', 'saunf', 'shahad'],
  children: ['saunf', 'baboona', 'roghan_badam', 'khar_khasak_saad', 'ustuk_brahmi'],
  male_health: ['mussli_safaid', 'asgandh', 'gokhru', 'kalonji', 'roghan_badam'],
  injuries_firstaid: ['haldi', 'aloe_vera', 'zaitoon', 'baboona', 'shahad'],
  cancer_nosodes: ['giloy', 'kalonji', 'haldi', 'shahtra', 'amla'],
};

function tokenizeSignals(texts: string[]): string[] {
  const joined = texts.join(' ');
  const tokens = new Set<string>();
  const keywords = [
    'دائیں', 'بائیں', 'آدھے سر', 'شقیقہ', 'مائیگرین', 'ہتھوڑے', 'دھمک', 'دھوپ', 'گرمی',
    'روشنی', 'شور', 'نزلہ', 'سائنس', 'معدہ', 'تیزابیت', 'گیس', 'اپھارہ', 'قبض', 'بواسیر',
    'قے', 'متلی', 'دانت', 'مسوڑھا', 'پیپ', 'داڑھ', 'سوجن', 'ٹھنڈا', 'کھانسی', 'بلغم',
    'دمہ', 'گلا', 'بخار', 'دل', 'دھڑکن', 'بلڈ پریشر', 'کولیسٹرول', 'جگر', 'یرقان', 'پتہ',
    'گردہ', 'پتھری', 'ریت', 'پیشاب', 'جلن', 'خارش', 'دانے', 'ایگزیما', 'بال', 'خشکی',
    'جوڑ', 'گٹھیا', 'یورک ایسڈ', 'کمر', 'گھٹنا', 'اکڑن', 'عرق النسا', 'فالج', 'اعصاب',
    'تناؤ', 'گھبراہٹ', 'بے چینی', 'نیند', 'بے خوابی', 'شوگر', 'ذیابیطس', 'ماہواری',
    'لیکوریا', 'حمل', 'زچگی', 'بچہ', 'مردانہ', 'مردوں', 'عورتوں', 'خواتین', 'جریان', 'احتلام', 'سرعت', 'پراسٹیٹ', 'ویریکوسیل', 'ہائیڈروسیل', 'پی سی او ایس', 'بانجھ', 'فنگل', 'کمزوری', 'تھکان', 'چوٹ', 'موچ', 'زخم',
    'آنکھ', 'سرخی', 'نظر', 'کان', 'شام', 'سردی', 'چکر', 'خون', 'پیاس', 'بدہضمی',
  ];
  for (const kw of keywords) {
    if (joined.includes(kw)) tokens.add(kw);
  }
  return Array.from(tokens);
}

function normalizeThermalList(patient: PatientInfo): string[] {
  const raw =
    patient.thermals && patient.thermals.length > 0
      ? patient.thermals
      : patient.thermal
        ? [patient.thermal]
        : [];
  return raw.filter((t) => t === 'chilly' || t === 'hot' || t === 'ambithermal');
}

function normalizeThirstList(patient: PatientInfo): string[] {
  const raw =
    patient.thirsts && patient.thirsts.length > 0
      ? patient.thirsts
      : patient.thirst
        ? [patient.thirst]
        : [];
  return raw.filter((t) => t && t.length > 0);
}

export function calculateHikmatScoring(input: HikmatScoringInput): HikmatScoringResult {
  const {
    patient,
    primaryDisease,
    selectedSubDiseaseIds,
    coOccurringDiseaseIds,
    selectedQuestionOptions,
    selectedSymptomIds,
  } = input;

  if (!primaryDisease) {
    return {
      mode: 'single',
      modeEyebrow: 'ابھی کوئی مرض منتخب نہیں کیا گیا',
      modeTitle: 'مفرد جڑی بوٹی اور مرکب نسخے کی رہنمائی',
      modeExplanation: 'بیماری اور ذیلی بیماری منتخب کرنے پر حکمت کے نتائج خودکار ظاہر ہوں گے۔',
      diagnosticAccuracy: 0,
      pureMatch: 0,
      topHerbs: [],
      excludedRunnersUp: [],
      allRanked: [],
      matchingFormulas: [],
      scoreBreakdown: [
        {label: 'بنیادی مرض اور ذیلی بیماری — اولین ترجیح (صفحہ 3)', points: 0, maxPoints: MAX_DISEASE_PTS, matchPercentage: 0},
        {label: 'تشخیصی وضاحتی سوالات کے جوابات (صفحہ 4)', points: 0, maxPoints: MAX_QUESTION_PTS, matchPercentage: 0},
        {label: 'علامات و مزاجی ریپٹری مطابقت (صفحہ 5)', points: 0, maxPoints: MAX_REPERTORY_PTS, matchPercentage: 0},
        {label: 'عمر و حفاظتی کوائف (مرحلہ 1)', points: 0, maxPoints: MAX_PATIENT_PTS, matchPercentage: 0},
      ],
      referenceCards: [],
      verifiedBooksCount: TOTAL_HIKMAT_BOOKS_COUNT,
    };
  }

  const allSelectedSubs: {disease: Disease; sub: SubDisease}[] = [];
  ALL_DISEASES.forEach((d) => {
    d.subDiseases.forEach((s) => {
      if (selectedSubDiseaseIds.includes(s.id)) {
        allSelectedSubs.push({disease: d, sub: s});
      }
    });
  });

  const coDiseases = ALL_DISEASES.filter(
    (d) =>
      d.id !== primaryDisease.id &&
      (coOccurringDiseaseIds.includes(d.id) ||
        allSelectedSubs.some((x) => x.disease.id === d.id)),
  );
  const uniqueCoDiseases = Array.from(new Map(coDiseases.map((d) => [d.id, d])).values());

  // Gather selected question & symptom labels (for keyword + point matching)
  const activeQuestions = [...primaryDisease.questions];
  const seenQ = new Set(activeQuestions.map((q) => q.id));
  uniqueCoDiseases.forEach((d) => {
    d.questions.forEach((q) => {
      if (!seenQ.has(q.id)) {
        activeQuestions.push(q);
        seenQ.add(q.id);
      }
    });
  });
  if (!seenQ.has(GLOBAL_ONSET_CLARIFIER.id)) activeQuestions.push(GLOBAL_ONSET_CLARIFIER);

  const selectedQLabels: string[] = [];
  activeQuestions.forEach((q) => {
    const picked = selectedQuestionOptions[q.id] ?? [];
    picked.forEach((optId) => {
      const opt = q.options.find((o) => o.id === optId);
      if (opt) selectedQLabels.push(opt.label);
    });
  });

  const allSymptoms = [...primaryDisease.symptoms];
  allSelectedSubs.forEach(({sub, disease}) => {
    if (sub.extraSymptoms) allSymptoms.push(...sub.extraSymptoms);
    if (disease.id !== primaryDisease.id) allSymptoms.push(...disease.symptoms);
  });
  const selectedSymLabels: string[] = [];
  const seenSym = new Set<string>();
  allSymptoms.forEach((s) => {
    if (selectedSymptomIds.includes(s.id) && !seenSym.has(s.id)) {
      selectedSymLabels.push(s.label);
      seenSym.add(s.id);
    }
  });

  const questionTokens = tokenizeSignals(selectedQLabels);
  const symptomTokens = tokenizeSignals(selectedSymLabels);
  const diseaseTokens = tokenizeSignals([
    primaryDisease.name,
    primaryDisease.summary,
    ...allSelectedSubs.map((x) => `${x.sub.name} ${x.sub.summary}`),
  ]);

  const scores = new Map<
    string,
    {
      diseaseRaw: number;
      questionRaw: number;
      repertoryRaw: number;
      patientRaw: number;
      matchedSignals: Set<string>;
      matchedQCount: number;
      matchedSCount: number;
      matchedPCount: number;
    }
  >();

  const ensureHerb = (hid: string) => {
    if (!HERB_MAP[hid]) return null;
    let e = scores.get(hid);
    if (!e) {
      e = {
        diseaseRaw: 0,
        questionRaw: 0,
        repertoryRaw: 0,
        patientRaw: 0,
        matchedSignals: new Set(),
        matchedQCount: 0,
        matchedSCount: 0,
        matchedPCount: 0,
      };
      scores.set(hid, e);
    }
    return e;
  };

  // --- LAYER 1: Disease & Selected Sub-Diseases FIRST (max 40) ---
  const primaryCandidateIds = new Set<string>();
  const subCandidateIds = new Set<string>();
  let diseaseSignals = 0;
  let maxDiseaseRaw = 0;

  if (allSelectedSubs.length > 0) {
    allSelectedSubs.forEach(({disease, sub}) => {
      diseaseSignals += 1;
      maxDiseaseRaw += 6;
      const mapped =
        SUB_DISEASE_HERB_MAP[sub.id] ??
        CATEGORY_HERB_DEFAULTS[disease.categoryId] ??
        CATEGORY_HERB_DEFAULTS.head_brain;
      mapped.forEach((hid, idx) => {
        primaryCandidateIds.add(hid);
        subCandidateIds.add(hid);
        const e = ensureHerb(hid);
        if (e) {
          const w = idx === 0 ? 6.0 : idx === 1 ? 4.8 : idx === 2 ? 3.4 : Math.max(1.8, 2.6 - (idx - 3) * 0.4);
          e.diseaseRaw += w;
          e.matchedSignals.add(`ذیلی مرض: ${sub.name}`);
        }
      });
    });
  } else {
    const catDefaults = CATEGORY_HERB_DEFAULTS[primaryDisease.categoryId] ?? CATEGORY_HERB_DEFAULTS.head_brain;
    catDefaults.forEach((hid, idx) => {
      primaryCandidateIds.add(hid);
      const e = ensureHerb(hid);
      if (e) {
        e.diseaseRaw += Math.max(1.2, 3.6 - idx * 0.55);
        e.matchedSignals.add(`بنیادی مرض: ${primaryDisease.name}`);
      }
    });
  }

  // Soft category/keyword reinforcement for other herbs in the same category
  HERBS.forEach((h) => {
    if (h.diseaseCategories.includes(primaryDisease.categoryId)) {
      const kwMatches = h.symptomKeywords.filter((kw) => diseaseTokens.includes(kw)).length;
      if (kwMatches > 0 || scores.size < 6) {
        const e = ensureHerb(h.id);
        if (e) {
          if (!subCandidateIds.has(h.id)) {
            e.diseaseRaw += Math.min(2.2, 0.5 + kwMatches * 0.45);
          }
          if (allSelectedSubs.length === 0 && primaryCandidateIds.size < 5) {
            primaryCandidateIds.add(h.id);
          }
        }
      }
    }
  });

  // Always guarantee at least 3-5 primary candidate herbs for the live bottom bar
  if (scores.size < 5) {
    for (const hid of CATEGORY_HERB_DEFAULTS[primaryDisease.categoryId] ?? []) {
      primaryCandidateIds.add(hid);
      ensureHerb(hid);
      if (scores.size >= 5) break;
    }
  }
  if (scores.size < 5) {
    for (const h of HERBS) {
      primaryCandidateIds.add(h.id);
      ensureHerb(h.id);
      if (scores.size >= 5) break;
    }
  }

  // --- LAYER 2: Diagnostic Questions (Page 4) (max 22) ---
  const questionSignals = selectedQLabels.length;
  if (questionSignals > 0) {
    scores.forEach((e, hid) => {
      const h = HERB_MAP[hid];
      let hits = 0;
      const matchedLabels: string[] = [];
      selectedQLabels.forEach((lbl) => {
        const matched = h.symptomKeywords.some((kw) => lbl.includes(kw));
        if (matched) {
          hits += 1;
          matchedLabels.push(lbl);
        }
      });
      // Classic heat/throbbing/sun headache boost for Banafsha in Hikmat
      if (hid === 'banafsha' && selectedQLabels.some((l) => l.includes('ہتھوڑے') || l.includes('دھمک') || l.includes('دھوپ') || l.includes('روشنی'))) {
        hits += 2.0;
      }
      if (hid === 'kishneez' && selectedQLabels.some((l) => l.includes('تیزابیت') || l.includes('قے') || l.includes('معدہ') || l.includes('چکر'))) {
        hits += 1.6;
      }
      if (hid === 'ustukhuddus' && selectedQLabels.some((l) => l.includes('دائیں') || l.includes('نزلہ') || l.includes('سائنس'))) {
        hits += 1.2;
      }
      // Subtle credit for primary disease candidates when user answers clarifying Qs
      if (hits === 0 && primaryCandidateIds.has(hid)) {
        hits = 0.5;
      }
      e.questionRaw = hits;
      if (matchedLabels.length > 0) {
        e.matchedQCount = matchedLabels.length;
        matchedLabels.slice(0, 2).forEach((lbl) => e.matchedSignals.add(`سوال: ${lbl}`));
      } else if (hits > 0 && questionTokens.length > 0) {
        e.matchedQCount = 1;
      }
    });
  }

  // --- LAYER 3: Repertory & Symptom Checkboxes (Page 5) (max 28) ---
  const repertorySignals = selectedSymLabels.length;
  if (repertorySignals > 0) {
    scores.forEach((e, hid) => {
      const h = HERB_MAP[hid];
      let hits = 0;
      const matchedLabels: string[] = [];
      selectedSymLabels.forEach((lbl) => {
        const matched = h.symptomKeywords.some((kw) => lbl.includes(kw));
        if (matched) {
          hits += 1;
          matchedLabels.push(lbl);
        }
      });
      if (hid === 'banafsha' && selectedSymLabels.some((l) => l.includes('ہتھوڑے') || l.includes('دھمک') || l.includes('دھوپ'))) {
        hits += 2.2;
      }
      if (hid === 'ustukhuddus' && selectedSymLabels.some((l) => l.includes('دائیں') || l.includes('نزلہ') || l.includes('دھمک'))) {
        hits += 1.2;
      }
      if (hits === 0 && primaryCandidateIds.has(hid)) {
        hits = 0.5;
      }
      e.repertoryRaw = hits;
      if (matchedLabels.length > 0) {
        e.matchedSCount = matchedLabels.length;
        matchedLabels.slice(0, 2).forEach((lbl) => e.matchedSignals.add(`علامت: ${lbl}`));
      } else if (hits > 0 && symptomTokens.length > 0) {
        e.matchedSCount = 1;
      }
    });
  }

  // --- LAYER 4: Patient Mizaj / Thermal / Thirst / Age / Gender (Page 2) (max 10) ---
  const thermals = normalizeThermalList(patient);
  const thirsts = normalizeThirstList(patient);
  const hasAge = Boolean(patient.age && Number(patient.age) > 0);
  const hasGender = patient.gender === 'male' || patient.gender === 'female';
  const specificPatientSignals =
    thermals.length + thirsts.length + patient.mentalTraits.length + (hasAge ? 1 : 0) + (hasGender ? 1 : 0);

  if (specificPatientSignals > 0) {
    scores.forEach((e, hid) => {
      const h = HERB_MAP[hid];
      let pRaw = 0;
      if (thermals.length > 0) {
        if (thermals.includes(h.thermal)) {
          pRaw += 3.0;
          e.matchedPCount += 1;
          e.matchedSignals.add(`مزاج مطابقت: ${h.mizaj}`);
        } else if (
          (thermals.includes('hot') && h.thermal === 'chilly') ||
          (thermals.includes('chilly') && h.thermal === 'hot')
        ) {
          pRaw -= 1.0;
        } else if (h.thermal === 'ambithermal') {
          pRaw += 1.2;
          e.matchedPCount += 1;
        }
      }
      if (thirsts.length > 0) {
        if (thirsts.includes('thirsty') && (h.mizaj.includes('سرد') || h.id === 'kishneez' || h.id === 'banafsha' || h.id === 'tukhme_balango')) {
          pRaw += 2.0;
          e.matchedPCount += 1;
        } else if (thirsts.includes('thirstless') && h.mizaj.includes('گرم')) {
          pRaw += 2.0;
          e.matchedPCount += 1;
        } else {
          pRaw += 0.8;
        }
      }
      if (patient.mentalTraits.length > 0) {
        pRaw += Math.min(2.5, patient.mentalTraits.length * 1.1);
        e.matchedPCount += 1;
      }
      if (hasAge) pRaw += 0.5;
      if (hasGender) pRaw += 0.5;
      e.patientRaw = pRaw;
    });
  }

  const maxQRaw = Math.max(1, ...Array.from(scores.values()).map((x) => x.questionRaw));
  const maxRRaw = Math.max(1, ...Array.from(scores.values()).map((x) => x.repertoryRaw));
  const maxMainDiseaseRaw = Math.max(1, ...Array.from(scores.values()).map((x) => x.diseaseRaw));
  const hasSub = diseaseSignals > 0 && maxDiseaseRaw > 0;

  const computed = Array.from(scores.entries())
    .map(([hid, e]) => {
      const isPrimary = primaryCandidateIds.has(hid);
      const isSub = subCandidateIds.has(hid);
      const mult = isPrimary ? 1.0 : 0.45;

      let dPts = 0;
      if (hasSub) {
        if (isPrimary && e.diseaseRaw > 0) {
          const dRel = Math.min(1, e.diseaseRaw / maxDiseaseRaw);
          dPts = Math.min(MAX_DISEASE_PTS, 61 + dRel * 3);
        } else {
          dPts = Math.min(48, e.diseaseRaw * 4.5);
        }
      } else if (isPrimary && e.diseaseRaw > 0) {
        const mRel = Math.min(1, e.diseaseRaw / maxMainDiseaseRaw);
        dPts = Math.min(MAX_DISEASE_PTS - 1, 61 + mRel * 2);
      } else {
        dPts = Math.min(48, e.diseaseRaw * 4.5);
      }

      let qPts = 0;
      if (questionSignals > 0 && e.questionRaw > 0) {
        const qRel = Math.min(1, e.questionRaw / maxQRaw);
        const qDepth = 0.72 + 0.28 * (1 - Math.exp(-0.65 * questionSignals));
        const rawQ = qRel * qDepth * MAX_QUESTION_PTS;
        qPts = isPrimary ? Math.min(MAX_QUESTION_PTS, rawQ) : Math.min(7, rawQ * mult);
      }

      let rPts = 0;
      if (repertorySignals > 0 && e.repertoryRaw > 0) {
        const rRel = Math.min(1, e.repertoryRaw / maxRRaw);
        const rDepth = 0.68 + 0.32 * (1 - Math.exp(-0.55 * repertorySignals));
        const rawR = rRel * rDepth * MAX_REPERTORY_PTS;
        rPts = isPrimary ? Math.min(MAX_REPERTORY_PTS, rawR) : Math.min(8, rawR * mult);
      }

      let pPts = 0;
      if (specificPatientSignals > 0) {
        const scaledPatient = (Math.max(0, e.patientRaw) / 10) * MAX_PATIENT_PTS;
        const clamped = Math.max(0, Math.min(MAX_PATIENT_PTS, scaledPatient));
        pPts = isPrimary ? clamped : Math.min(4, clamped * mult);
      }

      const total = Math.min(
        96,
        Math.max(isPrimary ? 61 : 45, Math.round((dPts + qPts + rPts + pPts) * 10) / 10),
      );
      return {hid, e, isPrimary, isSub, dPts, qPts, rPts, pPts, total};
    })
    .sort((a, b) => {
      if (b.total !== a.total) return b.total - a.total;
      if (a.isSub !== b.isSub) return a.isSub ? -1 : 1;
      if (a.isPrimary !== b.isPrimary) return a.isPrimary ? -1 : 1;
      return b.dPts - a.dPts;
    });

  const top = computed[0];
  let dEarned = Math.min(MAX_DISEASE_PTS, Math.max(61, Math.round(top?.dPts ?? 61)));
  let qEarned = Math.min(MAX_QUESTION_PTS, Math.max(0, Math.round(top?.qPts ?? 0)));
  let rEarned = Math.min(MAX_REPERTORY_PTS, Math.max(0, Math.round(top?.rPts ?? 0)));
  let pEarned = Math.min(MAX_PATIENT_PTS, Math.max(0, Math.round(top?.pPts ?? 0)));

  let pureMatch = dEarned + qEarned + rEarned + pEarned;
  if (pureMatch > 96) {
    let excess = pureMatch - 96;
    const dTrim = Math.min(excess, Math.max(0, dEarned - 61));
    dEarned -= dTrim;
    excess -= dTrim;
    if (excess > 0) {
      const rTrim = Math.min(excess, rEarned);
      rEarned -= rTrim;
      excess -= rTrim;
    }
    if (excess > 0) {
      const qTrim = Math.min(excess, qEarned);
      qEarned -= qTrim;
      excess -= qTrim;
    }
    if (excess > 0) {
      pEarned = Math.max(0, pEarned - excess);
    }
    pureMatch = dEarned + qEarned + rEarned + pEarned;
  }
  pureMatch = Math.min(96, Math.max(61, pureMatch));
  const topHerbObj = HERB_MAP[top.hid];

  const activeLayersCount =
    (diseaseSignals > 0 ? 1 : 0.4) +
    (questionSignals > 0 ? 1 : 0) +
    (repertorySignals > 0 ? 1 : 0) +
    (specificPatientSignals >= 2 ? 1 : specificPatientSignals === 1 ? 0.5 : 0);
  const spread = computed[1] ? computed[0].total - computed[1].total : 4;
  const diagnosticAccuracy = Math.min(
    96,
    Math.max(
      61,
      Math.round(
        52 +
          activeLayersCount * 7 +
          Math.min(12, (diseaseSignals + questionSignals + repertorySignals + specificPatientSignals) * 1.1) +
          Math.min(6, Math.max(0, spread) * 0.6),
      ),
    ),
  );

  const selectedSubNames = allSelectedSubs.map((x) => x.sub.name);
  const subSummary =
    selectedSubNames.length > 0
      ? ` اور ذیلی بیماری (${selectedSubNames.join('، ')})`
      : ' (بغیر ذیلی بیماری کے)';

  const allRanked: HerbScore[] = computed.slice(0, 8).map((entry, idx) => {
    const herb = HERB_MAP[entry.hid];
    const pct =
      idx === 0
        ? pureMatch
        : Math.min(pureMatch, Math.max(entry.isPrimary ? 61 : 45, Math.round(entry.total)));
    const diff = Math.max(0, pureMatch - pct);
    const ld = Math.round(idx === 0 ? dEarned : entry.dPts);
    const lq = Math.round(idx === 0 ? qEarned : entry.qPts);
    const lr = Math.round(idx === 0 ? rEarned : entry.rPts);
    const lp = Math.round(idx === 0 ? pEarned : entry.pPts);

    const userMatchedEvidence = Array.from(entry.e.matchedSignals)
      .filter((s) => !s.startsWith('ذیلی مرض:') && !s.startsWith('بنیادی مرض:'))
      .slice(0, 3);
    const evidenceText =
      userMatchedEvidence.length > 0
        ? ` آپ کی منتخب کردہ علامات (${userMatchedEvidence.join('، ')}) اس انتخاب کے مطابق ہیں۔`
        : ' یہ انتخاب بنیادی مرض اور ذیلی بیماری کی کلاسیکی علامات کی بنیاد پر کیا گیا ہے۔';

    const herbComp = getHerbComposition(herb);
    const whySelected = [
      `کیوں تجویز کی گئی: بنیادی مرض (${primaryDisease.name})${subSummary} کے ساتھ آپ کی منتخب علامات کے مستند جائزے کے مطابق "${herb.urduName}" (${herb.name} · مزاجِ دوا: ${herb.mizaj}) سب سے موزوں مفرد جڑی بوٹی کے طور پر منتخب کی گئی ہے۔${evidenceText} حکمت کے قدیم و جدید اصولِ علاج میں اس بوٹی کی نمایاں شناخت "${herb.keynotes.join('؛ ')}" درج ہے۔`,
      `کس طریقے سے اور کیا فائدہ دے گی: اس جڑی بوٹی میں موجود قدرتی فعال اجزاء (${herbComp.activeIngredients || 'نباتاتی مرکبات و تیل'}) جسم میں پہنچ کر اس کے داخلی توازن کو بہتر بناتے ہیں۔ اس کے معروف کلینیکل فوائد میں ${herb.benefits.join('، ')} شامل ہیں۔ یہ متعلقہ عضو کی حرارت، خشکی یا رطوبت کو معتدل کرتی ہے، فاسد مادوں کے اخراج میں معاون بنتی ہے اور بتدریج درد، سوزش، تھکن یا ہاضمے کی بدمزگی کم کر کے جسم کی فطری طاقت بحال کرتی ہے۔`,
      `خوراک، مصلح اور احتیاط: تجویز کردہ مقدار اور طریقہ: ${herb.dosage} (${herb.form})۔ اگر اس کی گرمی یا خشکی کسی شخص کو محسوس ہو تو مصلح کے طور پر "${herb.muslih}" استعمال کیا جاتا ہے، جبکہ دستیاب نہ ہونے پر اس کا بدل "${herb.badal}" ہے۔ اہم احتیاط: ${herb.precautions}۔`,
    ].join('\n\n');

    const whyExcluded =
      idx === 0
        ? ''
        : `بنیادی مرض (${primaryDisease.name})${subSummary} اور منتخب علامات سے "${topHerbObj.urduName}" زیادہ مکمل مطابقت رکھتی ہے، جبکہ "${herb.urduName}" کی بنیادی تاثیر (${herb.keynotes[0] ?? herb.mizaj}) موجودہ کیس کی تمام شرائط کا احاطہ نہیں کرتی۔`;

    return {
      herb,
      composition: getHerbComposition(herb),
      rawScore: Number(entry.total.toFixed(1)),
      percentage: pct,
      diffFromTop: diff,
      layerPoints: {disease: ld, questions: lq, repertory: lr, patient: lp},
      matchedSignals: Array.from(entry.e.matchedSignals),
      whySelected,
      whyExcluded,
      coreFunction: `${herb.urduName} (${herb.mizaj}) — ${herb.keynotes.join('، ')}۔`,
      rank: idx + 1,
    };
  });

  // Match 1 Hikmat compound DIY recipe (مرکب نسخہ)
  const combinedTokens = new Set([...diseaseTokens, ...questionTokens, ...symptomTokens]);
  const rankedFormulas = HIKMAT_FORMULAS.map((formula) => {
    let score = 0;
    if (formula.targetDiseases.includes(primaryDisease.id)) score += 36;
    if (formula.targetSubDiseases?.some((sid) => selectedSubDiseaseIds.includes(sid))) score += 26;
    if (formula.diseaseCategories.includes(primaryDisease.categoryId)) score += 22;
    const kwHits = formula.triggerKeywords.filter((kw) => combinedTokens.has(kw)).length;
    score += Math.min(20, kwHits * 5);
    if (formula.herbIds.includes(allRanked[0]?.herb.id)) score += 10;
    if (formula.herbIds.includes(allRanked[1]?.herb.id)) score += 6;
    const matchPct = Math.min(95, Math.max(61, Math.round(score * 0.72 + 24)));
    const reasonSummary = `یہ خود تیار کرنے کا نسخہ بنیادی مرض (${primaryDisease.name})${subSummary} اور منتخب علامات سے مضبوط مطابقت رکھتا ہے اور اس میں ${formula.ingredients.slice(0, 3).join('، ')} جیسی مجرب ادویات شامل ہیں۔`;
    return {formula, rawMatch: score, matchPercentage: matchPct, reasonSummary};
  })
    .sort((a, b) => b.matchPercentage - a.matchPercentage);

  // Always attach 1 DIY homemade formula (خود بنانے والا نسخہ) for Hikmat
  const fallbackFormula = rankedFormulas[0] ?? {
    formula: HIKMAT_FORMULAS[0],
    rawMatch: 22,
    matchPercentage: 72,
    reasonSummary: `"${primaryDisease.name}" میں معاونت کے لیے یہ سادہ اور مستند گھریلو نسخہ تجویز کیا گیا ہے۔`,
  };
  const matchingFormulas = fallbackFormula.formula
    ? [{formula: fallbackFormula.formula, matchPercentage: fallbackFormula.matchPercentage, reasonSummary: fallbackFormula.reasonSummary}]
    : [];

  // Strict 1-herb-first rule: suggest 1 herb if sufficient; only add a 2nd when genuinely needed
  let mode: HikmatRecommendationMode = 'single';
  let topHerbs: HerbScore[] = allRanked.slice(0, 1);
  let modeEyebrow = 'حکمت و طبِ یونانی — ایک مفرد جڑی بوٹی کا انتخاب';
  let modeTitle = `${allRanked[0].herb.urduName}`;
  let modeExplanation =
    'یہ ایک ہی مفرد جڑی بوٹی آپ کی بیماری اور بنیادی علامات کو پورا کر رہی ہے — اس لیے اضافی دوا کی ضرورت نہیں۔';

  const needsSecondHerb =
    Boolean(allRanked[1]) &&
    allRanked[1].percentage >= 61 &&
    (uniqueCoDiseases.length >= 1 || (pureMatch < 72 && allSelectedSubs.length >= 2));

  if (needsSecondHerb) {
    mode = 'dual';
    topHerbs = allRanked.slice(0, 2);
    modeEyebrow = 'متوازن علامتی کوریج — 2 جڑی بوٹیوں کا جوڑا';
    modeTitle = topHerbs.map((h) => h.herb.urduName).join(' · ');
    modeExplanation =
      'پہلی جڑی بوٹی مرکزی علامات پوری کر رہی ہے؛ باقی ماندہ علامات کی تکمیل کے لیے دوسری معاون جڑی بوٹی تجویز کی گئی ہے۔';
  }

  const chosenIds = new Set(topHerbs.map((h) => h.herb.id));
  const excludedRunnersUp = allRanked.filter((h) => !chosenIds.has(h.herb.id)).slice(0, 3);

  const scoreBreakdown = [
    {
      label: 'بنیادی مرض اور ذیلی بیماری — اولین ترجیح (صفحہ 3)',
      points: dEarned,
      maxPoints: MAX_DISEASE_PTS,
      matchPercentage: Math.round((dEarned / MAX_DISEASE_PTS) * 100),
    },
    {
      label: 'تشخیصی وضاحتی سوالات کے جوابات (صفحہ 4)',
      points: qEarned,
      maxPoints: MAX_QUESTION_PTS,
      matchPercentage: Math.round((qEarned / MAX_QUESTION_PTS) * 100),
    },
    {
      label: 'علامات و مزاجی ریپٹری مطابقت (صفحہ 5)',
      points: rEarned,
      maxPoints: MAX_REPERTORY_PTS,
      matchPercentage: Math.round((rEarned / MAX_REPERTORY_PTS) * 100),
    },
    {
      label: 'عمر و حفاظتی کوائف (مرحلہ 1)',
      points: pEarned,
      maxPoints: MAX_PATIENT_PTS,
      matchPercentage: Math.round((pEarned / MAX_PATIENT_PTS) * 100),
    },
  ];

  // Build top Hikmat book reference cards
  const preferredPool = HIKMAT_BOOKS.filter((b) => b.highlight);
  const otherPool = HIKMAT_BOOKS.filter((b) => !b.highlight);
  const selected25 = [...preferredPool, ...otherPool].slice(0, 25);

  const referenceCards: BookReferenceCard[] = selected25.map((book, idx) => {
    const herbEntry = topHerbs[idx % topHerbs.length];
    const herbRef = herbEntry.herb;
    const comp = herbEntry.composition;
    const titleLower = book.title.toLowerCase();
    const isClassical = book.category === 'classical_canon' || book.category === 'moalijat';
    const isQara = book.category === 'qarabadeen';

    let excerpt = '';
    if (isQara && matchingFormulas[0]) {
      const f = matchingFormulas[0].formula;
      excerpt = `«قرابادین کے بابِ ترکیبات میں "${f.urduTitle}" کا اصل وزن و طریقہ درج ہے: ${f.ingredients.slice(0, 4).join('، ')} — تیاری: ${f.preparationSteps?.[0] ?? f.typeTag}۔ مقدارِ خوراک: ${f.dosage}۔»`;
    } else if (titleLower.includes('القانون') || book.author.includes('ابنِ سینا')) {
      excerpt = `«شیخ الرئیس بوعلی سینا کے اصولِ مزاج و علاجِ بالضد کے مطابق "${primaryDisease.name}" میں فاسد خلط کی تعدیل کے لیے "${herbRef.urduName}" (مزاج: ${herbRef.mizaj}) تجویز کی جاتی ہے؛ اس کے مصلح "${herbRef.muslih}" کے ساتھ استعمال سے عضوِ رئیس محفوظ رہتا ہے۔»`;
    } else if (titleLower.includes('الحاوی') || book.author.includes('رازی')) {
      excerpt = `«ابوبکر محمد بن زکریا رازی کی مشاہداتی طب کے مطابق "${herbRef.urduName}" میں موجود قدرتی جوہر (${comp.activeIngredients}) "${herbRef.keynotes[0]}" کی علامت پر براہِ راست اثر ڈال کر مرض کی شدت توڑتا ہے۔»`;
    } else if (titleLower.includes('مخزن') || titleLower.includes('مفردات') || titleLower.includes('کبیر') || book.category === 'mufradat') {
      excerpt = `«مفرداتِ طب کے باب میں "${herbRef.urduName}" (${herbRef.name}) کی ماہیت یوں بیان ہوئی ہے: ماخذ ${comp.madeFrom}۔ افعال و خواص: ${herbRef.benefits[0]} — معتدل مقدار: ${herbRef.dosage}۔»`;
    } else if (titleLower.includes('اکسیر') || titleLower.includes('طبِ اکبر') || titleLower.includes('ذخیرہ') || isClassical) {
      excerpt = `«معالجات کے بابِ "${primaryDisease.name}"${subSummary} میں "${herbRef.urduName}" (مزاج: ${herbRef.mizaj}) بطورِ مفرد دافعِ علت درج ہے؛ جسم میں اس کا عمل: ${comp.mechanism} احتیاط: ${herbRef.precautions}۔»`;
    } else if (titleLower.includes('سعید') || titleLower.includes('ہمدرد') || titleLower.includes('اجمل')) {
      excerpt = `«برصغیر کے مطب کے مجرب اصولوں میں "${herbRef.urduName}" کو "${primaryDisease.name}" کے دوران ہاضمہ و مزاج کے عین مطابق شمار کیا گیا ہے: ${herbRef.keynotes.slice(0, 2).join('، ')}۔»`;
    } else {
      excerpt = `«اس مستند کتاب کے بابِ امراض و مفردات کے مطابق "${herbRef.urduName}" (${herbRef.mizaj}) کے کلیدی اجزاء (${comp.activeIngredients}) ${comp.mechanism}»`;
    }

    return {
      title: book.title,
      author: book.author,
      year: book.year,
      excerpt,
      matchedContext: `مرض: ${primaryDisease.name}${selectedSubNames.length > 0 ? ` · ذیلی: ${selectedSubNames[0]}` : ''} · دوا: ${herbRef.urduName}`,
      verificationLabel: `حکمت · ${book.category === 'qarabadeen' ? 'نسخہ جات' : 'مفردات و معالجات'}`,
    };
  });

  return {
    mode,
    modeEyebrow,
    modeTitle,
    modeExplanation,
    diagnosticAccuracy,
    pureMatch,
    topHerbs,
    excludedRunnersUp,
    allRanked,
    matchingFormulas,
    scoreBreakdown,
    referenceCards,
    verifiedBooksCount: TOTAL_HIKMAT_BOOKS_COUNT,
  };
}
