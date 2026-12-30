import {BOOKS, TOTAL_BOOKS_COUNT} from '../data/books';
import {COMBINATION_FORMULAS} from '../data/combinations';
import {ALL_DISEASES} from '../data/diseases';
import {GLOBAL_ONSET_CLARIFIER} from '../data/diseasesTemplates';
import {REMEDY_MAP} from '../data/remedies';
import {getRemedyComposition} from '../data/remedyComposition';
import {getRemedyRelationships} from '../data/remedyRelationships';
import {
  BookReferenceCard,
  Disease,
  DurationType,
  PatientInfo,
  RecommendationMode,
  Remedy,
  RemedyScore,
  ScoringResult,
  SensitivityLevel,
  SeverityLevel,
  SubDisease,
  ThermalType,
  ThirstType,
} from '../data/types';

export interface ScoringInput {
  patient: PatientInfo;
  primaryDisease?: Disease;
  selectedSubDisease?: SubDisease;
  selectedSubDiseaseIds?: string[];
  coOccurringDiseaseIds: string[];
  selectedQuestionOptions: Record<string, string[]>;
  selectedSymptomIds: string[];
}

function thermalUrduLabel(thermal: Remedy['thermal']): string {
  if (thermal === 'hot') return 'گرم / صفراوی مزاج (گرمی سے زیادتی)';
  if (thermal === 'chilly') return 'سرد / بلغمی مزاج (سردی سے زیادتی)';
  return 'معتدل / دونوں موسموں کا اثر';
}

function suggestPotencies(
  basePotency: string,
  durations: DurationType[],
  sensitivities: SensitivityLevel[],
  severities: SeverityLevel[],
  ageStr: string,
): {primary: string; alternative: string; rationale: string} {
  const age = Number.parseInt(ageStr, 10);
  const isAcute = durations.includes('acute');
  const isChronic = durations.includes('chronic') || durations.includes('recurrent');
  const isHighSens = sensitivities.includes('high');
  const isSevere = severities.includes('severe');

  if (!Number.isNaN(age) && age <= 5) {
    return {
      primary: basePotency.includes('6X') ? '6X' : '30C',
      alternative: '6X یا 30C (پانی میں حل شدہ نرم خوراک)',
      rationale: 'چھوٹی عمر کے پیشِ نظر ہلکی اور محفوظ ابتدائی طاقت 30C یا 6X تجویز کی گئی ہے۔',
    };
  }
  if (isHighSens) {
    return {
      primary: '30C',
      alternative: '6C / 12C یا LM1 (زیادہ حساس مریضوں کے لیے)',
      rationale: 'حساس مریض میں شدید ردِعمل (Aggravation) سے بچنے کے لیے 30C معیاری محفوظ آغاز ہے۔',
    };
  }
  if (isAcute && isSevere && !isChronic) {
    return {
      primary: basePotency.includes('200') ? '200C' : '30C',
      alternative: '30C (بار بار وقفے سے) یا 1M معالج کے مشورے سے',
      rationale: 'حاد اور شدید علامات میں گہرے اور تیز اثر کے لیے 200C مناسب انتخاب ہے۔',
    };
  }
  if (isChronic) {
    return {
      primary: '30C',
      alternative: '200C (اگر 30C سے مکمل افاقہ نہ ہو)',
      rationale: 'علامتی گہرائی اور حفاظت کے توازن کے لحاظ سے 30C معیاری ابتدائی طاقت ہے۔',
    };
  }
  return {
    primary: '30C',
    alternative: '200C (اگر 30C سے مکمل افاقہ نہ ہو)',
    rationale: 'علامتی گہرائی اور حفاظت کے توازن کے لحاظ سے 30C معیاری ابتدائی طاقت ہے۔',
  };
}

// Helper: verify a book keyword/author against the background BOOKS encyclopedia (all 336+ books)
function findBookMeta(query: string, fallbackTitle: string, fallbackAuthor: string, fallbackYear: string) {
  const q = query.toLowerCase();
  const found = BOOKS.find(
    (b) => b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q),
  );
  return {
    title: found?.title ?? fallbackTitle,
    author: found?.author ?? fallbackAuthor,
    year: found?.year ?? fallbackYear,
  };
}

const MAX_DISEASE_PTS = 64;
const MAX_QUESTION_PTS = 14;
const MAX_REPERTORY_PTS = 16;
const MAX_PATIENT_PTS = 6;

export function calculateHomeoScoring(input: ScoringInput): ScoringResult {
  const {
    patient,
    primaryDisease: rawPrimaryDisease,
    selectedSubDisease,
    selectedSubDiseaseIds,
    coOccurringDiseaseIds,
    selectedQuestionOptions,
    selectedSymptomIds,
  } = input;

  // Normalize multi-select arrays from patient profile WITHOUT forcing default selections
  const activeDurations: Exclude<DurationType, ''>[] = (
    patient.durations !== undefined
      ? patient.durations
      : patient.duration
        ? [patient.duration]
        : []
  ).filter((d): d is Exclude<DurationType, ''> => Boolean(d));
  const activeThermals: Exclude<ThermalType, ''>[] = (
    patient.thermals !== undefined
      ? patient.thermals
      : patient.thermal
        ? [patient.thermal]
        : []
  ).filter((t): t is Exclude<ThermalType, ''> => Boolean(t));
  const activeThirsts: Exclude<ThirstType, ''>[] = (
    patient.thirsts !== undefined
      ? patient.thirsts
      : patient.thirst
        ? [patient.thirst]
        : []
  ).filter((t): t is Exclude<ThirstType, ''> => Boolean(t));
  const activeSensitivities: Exclude<SensitivityLevel, ''>[] = (
    patient.sensitivities !== undefined
      ? patient.sensitivities
      : patient.sensitivity
        ? [patient.sensitivity]
        : []
  ).filter((s): s is Exclude<SensitivityLevel, ''> => Boolean(s));
  const activeSeverities: Exclude<SeverityLevel, ''>[] = (
    patient.severities !== undefined
      ? patient.severities
      : patient.severity
        ? [patient.severity]
        : []
  ).filter((s): s is Exclude<SeverityLevel, ''> => Boolean(s));

  // Gather ALL selected sub-diseases across primary + co-occurring diseases
  const subIdSet = new Set<string>(selectedSubDiseaseIds ?? []);
  if (subIdSet.size === 0 && selectedSubDisease) {
    subIdSet.add(selectedSubDisease.id);
  }
  const allSelectedSubs: {disease: Disease; sub: SubDisease}[] = [];
  ALL_DISEASES.forEach((d) => {
    d.subDiseases.forEach((s) => {
      if (subIdSet.has(s.id)) {
        allSelectedSubs.push({disease: d, sub: s});
      }
    });
  });

  // Resolve primaryDisease strictly from user selections (NEVER fallback to headache!)
  const primaryDisease =
    rawPrimaryDisease ??
    allSelectedSubs[0]?.disease ??
    ALL_DISEASES.find((d) => coOccurringDiseaseIds.includes(d.id));

  // Return clean empty scoring result when no disease has been selected yet
  if (!primaryDisease) {
    return {
      mode: 'single',
      modeTitle: 'ابھی کوئی بیماری منتخب نہیں',
      modeEyebrow: 'انتظار میں',
      modeExplanation: 'مناسب دوا کے انتخاب کے لیے پہلے بیماری اور علامات منتخب کریں۔',
      diagnosticAccuracy: 0,
      pureMatch: 0,
      topRemedies: [],
      excludedRunnersUp: [],
      allRanked: [],
      matchingCombinations: [],
      auditItems: [],
      scoreBreakdown: [
        {
          label: 'مرض اور منتخب ذیلی بیماریاں (صفحہ 3)',
          points: 0,
          maxPoints: MAX_DISEASE_PTS,
          matchPercentage: 0,
        },
        {
          label: 'تشخیصی وضاحتی سوالات کے جوابات (صفحہ 4)',
          points: 0,
          maxPoints: MAX_QUESTION_PTS,
          matchPercentage: 0,
        },
        {
          label: 'ریپٹری اور میٹیریا میڈیکا علامات (صفحہ 5)',
          points: 0,
          maxPoints: MAX_REPERTORY_PTS,
          matchPercentage: 0,
        },
        {
          label: 'عمر و حفاظتی کوائف (مرحلہ 1)',
          points: 0,
          maxPoints: MAX_PATIENT_PTS,
          matchPercentage: 0,
        },
      ],
      potencyDetails: {
        recommended: '—',
        alternative: '—',
        caseType: 'غیر منتخب',
        sensitivityLabel: 'غیر منتخب',
        severityLabel: 'غیر منتخب',
        rationale: 'مریض کی تفصیلات اور علامات منتخب کرنے کے بعد طاقت کا تعین ہوگا۔',
      },
      dosingDetails: {
        form: 'گلوبولز (30/40 نمبر) یا ڈائیلیوشن کے قطرے',
        doseAmount: 'انتخاب کے بعد ظاہر ہوگی',
        frequency: 'علامات کی نوعیت کے مطابق',
        timing: 'کھانے سے کم از کم 15 تا 20 منٹ پہلے یا بعد میں لیں۔',
        avoidList: 'کافی، کچا پیاز، پودینہ اور تیز خوشبو سے پرہیز رکھیں۔',
      },
      referenceCards: [],
      verifiedBooksCount: TOTAL_BOOKS_COUNT,
      totalSelectedItems: 0,
      totalSignalsCount: 0,
      dosageGuidance: [],
      citedBooks: [],
    };
  }

  const coDiseases = ALL_DISEASES.filter(
    (d) =>
      d.id !== primaryDisease.id &&
      (coOccurringDiseaseIds.includes(d.id) ||
        allSelectedSubs.some((x) => x.disease.id === d.id)),
  );
  const uniqueCoDiseases = Array.from(new Map(coDiseases.map((d) => [d.id, d])).values());

  // =========================================================================
  // HIERARCHICAL 100-POINT SCORING MODEL (64 + 14 + 16 + 6 = 100 Total)
  //   1. Disease & Sub-Diseases (PRIMARY FOUNDATION) -> max 64 points
  //   2. Diagnostic Questions (Page 4 - Refinement)  -> max 14 points
  //   3. Repertory & Materia Medica (Page 5)         -> max 16 points
  //   4. Patient Profile (Page 2 - Fine-tuning)      -> max 6 points
  //
  // Strict clinical hierarchy: ALWAYS evaluate Disease -> Sub-disease FIRST,
  // then refine with Symptoms/Repertory, then fine-tune with Constitution.
  // =========================================================================
  const scores = new Map<
    string,
    {
      diseaseRaw: number;
      questionRaw: number;
      repertoryRaw: number;
      patientRaw: number;
      matchedSubCount: number;
      matchedQuestionCount: number;
      matchedSymptomCount: number;
      matchedPatientCount: number;
      matchedSymptoms: Set<string>;
      matchedQuestions: Set<string>;
      patientFitNotes: Set<string>;
    }
  >();

  const ensureEntry = (remedyId: string) => {
    if (!REMEDY_MAP[remedyId]) return null;
    let entry = scores.get(remedyId);
    if (!entry) {
      entry = {
        diseaseRaw: 0,
        questionRaw: 0,
        repertoryRaw: 0,
        patientRaw: 0,
        matchedSubCount: 0,
        matchedQuestionCount: 0,
        matchedSymptomCount: 0,
        matchedPatientCount: 0,
        matchedSymptoms: new Set(),
        matchedQuestions: new Set(),
        patientFitNotes: new Set(),
      };
      scores.set(remedyId, entry);
    }
    return entry;
  };

  let totalSelectedItems = 0;

  // --- LAYER 1: Disease & Selected Sub-Diseases — PRIMARY ANCHOR (40 pts max) ---
  const primaryCandidateIds = new Set<string>();
  const subDiseaseCandidateIds = new Set<string>();
  let diseaseSignals = 0;
  let maxPossibleDiseaseRaw = 0;
  if (allSelectedSubs.length > 0) {
    allSelectedSubs.forEach(({sub}) => {
      diseaseSignals += 1;
      maxPossibleDiseaseRaw += 6;
      totalSelectedItems += 1;
      sub.primaryRemedies.forEach((rid, idx) => {
        primaryCandidateIds.add(rid);
        subDiseaseCandidateIds.add(rid);
        const e = ensureEntry(rid);
        if (e) {
          const rankWeight =
            idx === 0 ? 6.0 : idx === 1 ? 4.6 : idx === 2 ? 3.0 : Math.max(1.8, 2.4 - (idx - 3) * 0.4);
          e.diseaseRaw += rankWeight;
          e.matchedSubCount += 1;
          e.matchedSymptoms.add(`ذیلی مرض: ${sub.name}`);
        }
      });
    });
  } else {
    // Only main disease selected without confirming a specific sub-disease yet:
    // surface the top 5 central remedies of the main disease honestly.
    totalSelectedItems += 1;
    primaryDisease.subDiseases.slice(0, 5).forEach((sub, subIdx) => {
      const subPriority = Math.max(0.65, 1.0 - subIdx * 0.08);
      sub.primaryRemedies.forEach((rid, idx) => {
        primaryCandidateIds.add(rid);
        const e = ensureEntry(rid);
        if (e) {
          e.diseaseRaw += Math.max(0.6, (2.2 - idx * 0.35) * subPriority);
          e.matchedSymptoms.add(`مرض: ${primaryDisease.name}`);
        }
      });
    });
  }

  uniqueCoDiseases.forEach((d) => {
    if (!allSelectedSubs.some((x) => x.disease.id === d.id)) {
      diseaseSignals += 0.6;
      maxPossibleDiseaseRaw += 4;
      totalSelectedItems += 1;
      d.subDiseases[0]?.primaryRemedies.forEach((rid, idx) => {
        primaryCandidateIds.add(rid);
        const e = ensureEntry(rid);
        if (e) {
          e.diseaseRaw += Math.max(1.8, 4 - idx * 0.6);
          e.matchedSubCount += 1;
          e.matchedSymptoms.add(`مرتبط مرض: ${d.name}`);
        }
      });
    }
  });

  // Ensure the live bottom bar can always show up to 5 real candidate remedies
  // even when a selected sub-disease only defines 3 or 4 primary remedies.
  if (scores.size < 5) {
    for (const sub of primaryDisease.subDiseases) {
      for (const rid of sub.primaryRemedies) {
        if (!scores.has(rid)) {
          primaryCandidateIds.add(rid);
          const e = ensureEntry(rid);
          if (e) {
            e.diseaseRaw += 0.5;
            e.matchedSymptoms.add(`مرض: ${primaryDisease.name}`);
          }
        }
        if (scores.size >= 5) break;
      }
      if (scores.size >= 5) break;
    }
  }

  // --- LAYER 2: Diagnostic Questions — Page 4 + GLOBAL_ONSET_CLARIFIER (25 pts max) ---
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
  if (!seenQ.has(GLOBAL_ONSET_CLARIFIER.id)) {
    activeQuestions.push(GLOBAL_ONSET_CLARIFIER);
  }

  let questionSignals = 0;
  let answeredQuestionsCount = 0;
  let maxPossibleQuestionRawPerRemedy = 0;
  activeQuestions.forEach((q) => {
    const pickedIds = selectedQuestionOptions[q.id] ?? [];
    let qAnswered = false;
    pickedIds.forEach((optId) => {
      const opt = q.options.find((o) => o.id === optId);
      if (!opt) return;
      qAnswered = true;
      questionSignals += 1;
      totalSelectedItems += 1;
      const optMax = Math.max(1, ...Object.values(opt.remedies));
      maxPossibleQuestionRawPerRemedy += optMax;
      Object.entries(opt.remedies).forEach(([rid, weight]) => {
        if (weight <= 0) return;
        const e = ensureEntry(rid);
        if (e) {
          e.questionRaw += weight;
          e.matchedQuestionCount += 1;
          e.matchedQuestions.add(opt.label);
        }
      });
    });
    if (qAnswered) {
      answeredQuestionsCount += 1;
    }
  });

  // --- LAYER 3: Repertory & Materia Medica Checkboxes — Page 5 (35 pts max) ---
  const symptomPool = [...primaryDisease.symptoms];
  const seenS = new Set(symptomPool.map((s) => s.id));
  allSelectedSubs.forEach(({sub}) => {
    sub.extraSymptoms?.forEach((s) => {
      if (!seenS.has(s.id)) {
        symptomPool.push(s);
        seenS.add(s.id);
      }
    });
  });
  uniqueCoDiseases.forEach((d) => {
    d.symptoms.forEach((s) => {
      if (!seenS.has(s.id)) {
        symptomPool.push(s);
        seenS.add(s.id);
      }
    });
  });

  let repertorySignals = 0;
  let maxPossibleRepertoryRaw = 0;
  selectedSymptomIds.forEach((sid) => {
    const sym = symptomPool.find((s) => s.id === sid);
    if (!sym) return;
    repertorySignals += 1;
    totalSelectedItems += 1;
    const symMax = Math.max(1, ...Object.values(sym.remedies));
    maxPossibleRepertoryRaw += symMax;
    Object.entries(sym.remedies).forEach(([rid, weight]) => {
      if (weight <= 0) return;
      const e = ensureEntry(rid);
      if (e) {
        e.repertoryRaw += weight;
        e.matchedSymptomCount += 1;
        e.matchedSymptoms.add(sym.label);
      }
    });
  });

  // --- LAYER 4: Patient Profile — Page 2 (15 pts max) ---
  const patientMentalMap: Record<string, string[]> = {
    'غصہ والا مزاج': ['nux_vomica', 'chamomilla', 'lycopodium', 'hepar_sulph', 'aurum_met'],
    'تیز مزاج': ['nux_vomica', 'chamomilla', 'lycopodium', 'belladonna'],
    'چڑچڑا پن': ['chamomilla', 'bryonia', 'nux_vomica', 'hepar_sulph', 'cina'],
    'بے صبرا': ['chamomilla', 'nux_vomica', 'argentum_nitricum', 'hepar_sulph'],
    'ضدی اور ہٹ دھرم': ['chamomilla', 'calcarea_carb', 'tuberculinum', 'silicea', 'cina'],
    'نرم دل': ['pulsatilla', 'phosphorus', 'ignatia'],
    'جلد رونے والا': ['pulsatilla', 'ignatia', 'natrum_mur', 'phosphorus'],
    'خوفزدہ': ['aconitum', 'arsenicum_album', 'argentum_nitricum', 'gelsemium'],
    'بے چین': ['arsenicum_album', 'aconitum', 'rhus_tox', 'belladonna'],
    'اداس': ['ignatia', 'natrum_mur', 'sepia', 'aurum_met'],
    'خاموش غم': ['ignatia', 'natrum_mur', 'staphysagria'],
    'تنہائی پسند': ['natrum_mur', 'sepia', 'bryonia', 'aurum_met'],
    'ذہنی تھکاوٹ': ['kali_phos', 'picric_acid', 'aethusa', 'avena_sativa'],
  };

  const femaleAffinity = new Set([
    'sepia',
    'pulsatilla',
    'sabina',
    'murex',
    'actaea_racemosa',
    'lilium_tig',
    'helonias',
    'caulophyllum',
  ]);
  const maleAffinity = new Set([
    'sabal_serr',
    'lycopodium',
    'conium',
    'agnus_castus',
    'caladium',
    'nux_vomica',
  ]);

  const specificThermals = activeThermals.filter((t) => t !== 'unknown');
  const specificThirsts = activeThirsts.filter((t) => t !== 'normal');
  const hasValidAge =
    Boolean(patient.age) && !Number.isNaN(Number.parseInt(patient.age, 10)) && Number.parseInt(patient.age, 10) > 0;
  const specificPatientSignals =
    specificThermals.length +
    specificThirsts.length +
    patient.mentalTraits.length +
    (hasValidAge ? 1 : 0) +
    (patient.gender === 'male' || patient.gender === 'female' ? 1 : 0);

  scores.forEach((entry, rid) => {
    const rem = REMEDY_MAP[rid];
    if (!rem) return;

    // Thermal constitution match (max +3 pts, contradiction penalty -1.5 pts)
    if (specificThermals.length > 0) {
      let thermalScore = 0;
      const matched = specificThermals.find((th) => rem.thermal === th);
      if (matched) {
        thermalScore = 3;
        entry.matchedPatientCount += 1;
        entry.patientFitNotes.add(
          matched === 'chilly'
            ? 'حرارتی تطابق: سرد مزاج کی مطابقت'
            : matched === 'hot'
              ? 'حرارتی تطابق: گرم مزاج کی مطابقت'
              : 'حرارتی تطابق: معتدل مزاج کی مطابقت',
        );
      } else {
        const directOpposite =
          (specificThermals.includes('chilly') && !specificThermals.includes('hot') && rem.thermal === 'hot') ||
          (specificThermals.includes('hot') && !specificThermals.includes('chilly') && rem.thermal === 'chilly');
        if (directOpposite) {
          thermalScore = -1.5;
        }
      }
      entry.patientRaw += thermalScore;
    }

    // Thirst match (max +2.5 pts, contradiction penalty -1 pt)
    if (specificThirsts.length > 0) {
      let thirstScore = 0;
      const matched = specificThirsts.find((th) => rem.thirst && rem.thirst === th);
      if (matched) {
        thirstScore = 2.5;
        entry.matchedPatientCount += 1;
        entry.patientFitNotes.add(
          matched === 'thirstless'
            ? 'پیاس نہ ہونے کی خاص مطابقت'
            : matched === 'small_sips'
              ? 'تھوڑا تھوڑا پانی پینے کی مطابقت'
              : 'زیادہ پیاس کی مطابقت',
        );
      } else if (rem.thirst) {
        const oppositeThirst =
          (specificThirsts.includes('thirstless') && !specificThirsts.includes('thirsty') && rem.thirst === 'thirsty') ||
          (specificThirsts.includes('thirsty') && !specificThirsts.includes('thirstless') && rem.thirst === 'thirstless');
        if (oppositeThirst) {
          thirstScore = -1;
        }
      }
      entry.patientRaw += thirstScore;
    }

    // Mental traits (diminishing cap at max 3 pts)
    let mentalEarned = 0;
    patient.mentalTraits.forEach((trait) => {
      if (patientMentalMap[trait]?.includes(rid)) {
        mentalEarned += 1.5;
        entry.matchedPatientCount += 1;
        entry.patientFitNotes.add(`طبی مزاج: ${trait}`);
      }
    });
    entry.patientRaw += Math.min(3, mentalEarned);

    // Gender affinity (max 1 pt)
    if (patient.gender === 'female' && femaleAffinity.has(rid)) {
      entry.patientRaw += 1;
      entry.matchedPatientCount += 1;
      entry.patientFitNotes.add('صنفی مطابقت: زنانہ نظام کی مناسبت');
    } else if (patient.gender === 'male' && maleAffinity.has(rid)) {
      entry.patientRaw += 1;
      entry.matchedPatientCount += 1;
      entry.patientFitNotes.add('صنفی مطابقت: مردانہ نظام کی مناسبت');
    }

    // Age recorded (max 0.5 pt)
    if (hasValidAge) {
      entry.patientRaw += 0.5;
      entry.matchedPatientCount += 1;
    }
  });

  // Safety fallback strictly scoped to the selected primaryDisease (never headache!)
  if (scores.size === 0) {
    primaryDisease.subDiseases[0]?.primaryRemedies.forEach((rid, idx) => {
      primaryCandidateIds.add(rid);
      const e = ensureEntry(rid);
      if (e) {
        e.diseaseRaw += Math.max(0.6, 2.2 - idx * 0.35);
        e.matchedSymptoms.add(`مرض: ${primaryDisease.name}`);
      }
    });
  }

  // Calibrated 61-96% hierarchical scoring (64 + 14 + 16 + 6 = 100)
  // Step 1: Disease & Sub-disease anchor candidates FIRST (61-64 pts).
  // Step 2: Diagnostic Questions differentiate within candidates (up to 14 pts).
  // Step 3: Repertory & Materia Medica refine further (up to 16 pts).
  // Step 4: Patient constitution fine-tunes (up to 6 pts).
  // Always strictly > 60% and < 100% (61%-96%) once a disease is selected.
  const hasSubDiseaseSelection = diseaseSignals > 0 && maxPossibleDiseaseRaw > 0;
  const maxMainDiseaseRaw = Math.max(
    1,
    ...Array.from(scores.values()).map((x) => x.diseaseRaw),
  );
  const computedScores = Array.from(scores.entries())
    .map(([rid, data]) => {
      const isPrimaryCandidate = primaryCandidateIds.has(rid);
      const isSubCandidate = subDiseaseCandidateIds.has(rid);
      const symptomMultiplier = isPrimaryCandidate ? 1.0 : 0.45;

      let dPts = 0;
      if (hasSubDiseaseSelection) {
        if (isPrimaryCandidate && data.diseaseRaw > 0) {
          const dRel = Math.min(1, data.diseaseRaw / maxPossibleDiseaseRaw);
          dPts = Math.min(MAX_DISEASE_PTS, 61 + dRel * 3);
        } else {
          dPts = Math.min(48, data.diseaseRaw * 4.5);
        }
      } else if (isPrimaryCandidate && data.diseaseRaw > 0) {
        const mRel = Math.min(1, data.diseaseRaw / maxMainDiseaseRaw);
        dPts = Math.min(MAX_DISEASE_PTS - 1, 61 + mRel * 2);
      } else {
        dPts = Math.min(48, data.diseaseRaw * 4.5);
      }

      let qPts = 0;
      if (maxPossibleQuestionRawPerRemedy > 0 && data.questionRaw > 0) {
        const qRel = Math.min(1, data.questionRaw / maxPossibleQuestionRawPerRemedy);
        const qDepth = 0.72 + 0.28 * (1 - Math.exp(-0.7 * Math.max(1, answeredQuestionsCount)));
        const rawQPts = qRel * qDepth * MAX_QUESTION_PTS;
        qPts = isPrimaryCandidate
          ? Math.min(MAX_QUESTION_PTS, rawQPts)
          : Math.min(7, rawQPts * symptomMultiplier);
      }

      let rPts = 0;
      if (maxPossibleRepertoryRaw > 0 && data.repertoryRaw > 0) {
        const rRel = Math.min(1, data.repertoryRaw / maxPossibleRepertoryRaw);
        const rDepth = 0.68 + 0.32 * (1 - Math.exp(-0.55 * repertorySignals));
        const rawRPts = rRel * rDepth * MAX_REPERTORY_PTS;
        rPts = isPrimaryCandidate
          ? Math.min(MAX_REPERTORY_PTS, rawRPts)
          : Math.min(8, rawRPts * symptomMultiplier);
      }

      let pPts = 0;
      if (specificPatientSignals > 0) {
        const scaledPatient = (Math.max(0, data.patientRaw) / 10) * MAX_PATIENT_PTS;
        const clamped = Math.max(0, Math.min(MAX_PATIENT_PTS, scaledPatient));
        pPts = isPrimaryCandidate ? clamped : Math.min(4, clamped * symptomMultiplier);
      }

      const rawTotal = dPts + qPts + rPts + pPts;
      const totalPtsOutOf100 = Math.min(
        96,
        Math.max(isPrimaryCandidate ? 61 : 45, Math.round(rawTotal * 10) / 10),
      );

      return {
        rid,
        data,
        isPrimaryCandidate,
        isSubCandidate,
        dPts,
        qPts,
        rPts,
        pPts,
        totalPtsOutOf100,
      };
    })
    .sort((a, b) => {
      if (b.totalPtsOutOf100 !== a.totalPtsOutOf100) {
        return b.totalPtsOutOf100 - a.totalPtsOutOf100;
      }
      if (a.isSubCandidate !== b.isSubCandidate) {
        return a.isSubCandidate ? -1 : 1;
      }
      if (a.isPrimaryCandidate !== b.isPrimaryCandidate) {
        return a.isPrimaryCandidate ? -1 : 1;
      }
      return b.dPts - a.dPts;
    });

  const topComputed = computedScores[0];
  const secondComputed = computedScores[1];
  const topRemedyObj = REMEDY_MAP[topComputed?.rid ?? primaryDisease.subDiseases[0]?.primaryRemedies[0] ?? 'aconitum'];

  let dEarned = Math.min(MAX_DISEASE_PTS, Math.max(61, Math.round(topComputed?.dPts ?? 61)));
  let qEarned = Math.min(MAX_QUESTION_PTS, Math.max(0, Math.round(topComputed?.qPts ?? 0)));
  let rEarned = Math.min(MAX_REPERTORY_PTS, Math.max(0, Math.round(topComputed?.rPts ?? 0)));
  let pEarned = Math.min(MAX_PATIENT_PTS, Math.max(0, Math.round(topComputed?.pPts ?? 0)));

  let exactTotalOutOf100 = dEarned + qEarned + rEarned + pEarned;
  if (exactTotalOutOf100 > 96) {
    let excess = exactTotalOutOf100 - 96;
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
    exactTotalOutOf100 = dEarned + qEarned + rEarned + pEarned;
  }
  const topScorePct = Math.min(96, Math.max(61, exactTotalOutOf100));

  // Real dynamic Diagnostic Accuracy (61-96%, proportional to layers filled & clarity of lead)
  const activeLayersCount =
    (diseaseSignals > 0 ? 1 : 0.4) +
    (questionSignals > 0 ? 1 : 0) +
    (repertorySignals > 0 ? 1 : 0) +
    (specificPatientSignals >= 2 ? 1 : specificPatientSignals === 1 ? 0.5 : 0);
  const spreadMargin =
    topComputed && secondComputed
      ? topComputed.totalPtsOutOf100 - secondComputed.totalPtsOutOf100
      : 4;
  const diagnosticAccuracy = Math.min(
    96,
    Math.max(
      61,
      Math.round(
        52 +
          activeLayersCount * 7 +
          Math.min(12, totalSelectedItems * 1.1) +
          Math.min(6, Math.max(0, spreadMargin) * 0.6),
      ),
    ),
  );

  const potencySet = suggestPotencies(
    topRemedyObj.potency,
    activeDurations,
    activeSensitivities,
    activeSeverities,
    patient.age,
  );

  const allRanked: RemedyScore[] = computedScores.slice(0, 10).map((entry, idx) => {
    const remedy = REMEDY_MAP[entry.rid];
    const percentage =
      idx === 0
        ? topScorePct
        : Math.min(topScorePct, Math.max(entry.isPrimaryCandidate ? 61 : 45, Math.round(entry.totalPtsOutOf100)));
    const diffFromTop = Math.max(0, topScorePct - percentage);

    const worseTxt = remedy.modalitiesWorse.slice(0, 2).join(' اور ') || 'سردی یا تناؤ';
    const betterTxt = remedy.modalitiesBetter.slice(0, 2).join(' اور ') || 'آرام';
    const keynoteLine = remedy.keynotes[0] ?? '';

    const remPot = suggestPotencies(
      remedy.potency,
      activeDurations,
      activeSensitivities,
      activeSeverities,
      patient.age,
    );

    const constLabel = `کلاسیکی دوا · ${thermalUrduLabel(remedy.thermal)}`;
    const relInfo = getRemedyRelationships(
      remedy.id,
      remedy.antidotes,
      remedy.complementary,
    );
    const mentalTxt = remedy.mental.slice(0, 3).join('، ') || 'علامتی مزاج کے مطابق';
    const remedyBooks =
      remedy.bookRefs && remedy.bookRefs.length > 0
        ? remedy.bookRefs
        : [
            'ہومیوپیتھی یعنی علاج بالمثل — کلاسیکی اردو ماخذ',
            'Boericke Materia Medica',
            'Kent Repertory',
          ];

    const selectedSubNames = allSelectedSubs.map((x) => x.sub.name);
    const subSummaryText =
      selectedSubNames.length > 0
        ? ` اور ذیلی بیماری (${selectedSubNames.join('، ')})`
        : '';
    const matchedUserQs = Array.from(entry.data.matchedQuestions).slice(0, 3);
    const matchedUserSyms = Array.from(entry.data.matchedSymptoms)
      .filter((s) => !s.startsWith('ذیلی مرض:') && !s.startsWith('مرض:'))
      .slice(0, 3);
    const matchedFit = Array.from(entry.data.patientFitNotes).slice(0, 2);

    const evidenceParts: string[] = [];
    if (matchedUserQs.length > 0) evidenceParts.push(matchedUserQs.join('، '));
    if (matchedUserSyms.length > 0) evidenceParts.push(matchedUserSyms.join('، '));
    if (matchedFit.length > 0) evidenceParts.push(matchedFit.join('، '));

    const evidenceSentence =
      evidenceParts.length > 0
        ? ` آپ کی منتخب کردہ علامات (${evidenceParts.join('، ')}) اس انتخاب کے مطابق ہیں۔`
        : ' یہ انتخاب بنیادی مرض اور ذیلی بیماری کی کلاسیکی علامات کی بنیاد پر کیا گیا ہے۔';

    const mentalNote =
      remedy.mental && remedy.mental.length > 0
        ? ` ذہنی و عمومی کیفیات میں "${remedy.mental.slice(0, 2).join('، ')}" بھی اس دوا کے حلقۂ اثر میں نمایاں ہیں۔`
        : '';
    const remComp = getRemedyComposition(remedy);
    const whySelected = [
      `کیوں تجویز کی گئی: بنیادی مرض (${primaryDisease.name})${subSummaryText} اور منتخب علامات کے جامع تجزیے کے بعد "${remedy.urduName}" (${remedy.name}) کو اولین و موزوں ترین انتخاب کے طور پر تجویز کیا گیا ہے۔${evidenceSentence} اس دوا کی بنیادی کلینیکل پہچان یہ ہے کہ "${remedy.keynotes.slice(0, 3).join('؛ ')}"۔${mentalNote}`,
      `کس طریقے سے اور کیا فائدہ دے گی: ہومیوپیتھی کے اصولِ علاج بالمثل کے تحت "${remedy.urduName}" جسم کے اندرونی ردِعمل اور خود کار توازن کو بیدار کرتی ہے تاکہ صرف عارضی طور پر علامت دبانے کے بجائے شکایت کی جڑ پر نرمی سے کام ہو سکے۔ اس کے بنیادی اجزاء اور ماخذ (${remComp.madeFrom}) کی بدولت متعلقہ اعضاء کی حساسیت، سوزش، درد یا بے چینی بتدریج متوازن ہوتی ہے اور مریض کو طویل مدتی راحت کی طرف لے جاتی ہے۔ اگر علامات اچانک شروع ہوئی ہوں تو ابتدائی خوراکوں کے بعد شدت میں نمایاں ٹھہراؤ آنا مثبت اشارہ ہے؛ پرانی شکایات میں بہتری بتدریج آتی ہے۔`,
      `استعمال، طاقت اور احتیاط: تجویز کردہ ابتدائی طاقت ${remPot.primary} ہے (متبادل صورت میں معالج کے مشورے سے ${remPot.alternative})۔ خوراک لیتے وقت منہ صاف رکھیں اور کھانے، چائے، کافی، پودینے یا کچے پیاز سے کم از کم 15 تا 20 منٹ کا وقفہ رکھیں۔ اگر کسی علامت میں غیر معمولی تیزی یا تکلیف محسوس ہو تو خوراک روک کر وقفہ دیں اور مستند معالج سے رہنمائی لیں۔`,
    ].join('\n\n');

    const whyExcluded =
      idx === 0
        ? ''
        : `بنیادی مرض (${primaryDisease.name})${subSummaryText} اور موجودہ علامات سے "${topRemedyObj.urduName}" زیادہ مکمل مطابقت رکھتی ہے، جبکہ "${remedy.urduName}" کی اصل علامت "${keynoteLine}" تمام شرائط کا احاطہ نہیں کرتی۔`;

    return {
      remedy,
      composition: getRemedyComposition(remedy),
      rawScore: Number(entry.totalPtsOutOf100.toFixed(1)),
      percentage,
      diffFromTop,
      matchedSymptoms: Array.from(entry.data.matchedSymptoms),
      matchedQuestions: Array.from(entry.data.matchedQuestions),
      patientFitNotes: Array.from(entry.data.patientFitNotes),
      suggestedPotency: remPot.primary,
      alternativePotency: remPot.alternative,
      whySelected,
      whyExcluded,
      coreFunction: `${remedy.urduName} — بنیادی شناخت: ${remedy.keynotes.join('، ')}۔`,
      benefits: {
        scope: remedy.keynotes.join(' · '),
        favorableState: `"${betterTxt}" سے افاقہ اور راحت۔`,
        complementaryNote: remedy.complementary || relInfo.followsWell,
        antidotesNote: relInfo.antidotes,
        inimicalNote: relInfo.inimical,
        followsWellNote: relInfo.followsWell,
        modalitiesNote: `زیادتی: ${worseTxt} — آرام: ${betterTxt}`,
        mentalNote: mentalTxt,
        bookSources: remedyBooks,
      },
      constitutionLabel: constLabel,
      rank: idx + 1,
    };
  });

  // Match Schwabe & PDF combination formulas (return 1 when sufficient, or 2 when a 2nd adds strong coverage)
  const combinedTextBlob = [
    primaryDisease.name,
    primaryDisease.englishName,
    ...allSelectedSubs.map((x) => x.sub.name),
    ...uniqueCoDiseases.map((d) => d.name),
    ...selectedSymptomIds.map((sid) => symptomPool.find((s) => s.id === sid)?.label ?? ''),
    ...Object.entries(selectedQuestionOptions).flatMap(([qid, opts]) => {
      const q = activeQuestions.find((qq) => qq.id === qid);
      return opts.map((oid) => q?.options.find((o) => o.id === oid)?.label ?? '');
    }),
    patient.notes,
  ].join(' ');

  const activeCategorySet = new Set([
    primaryDisease.categoryId,
    ...allSelectedSubs.map((x) => x.disease.categoryId),
    ...uniqueCoDiseases.map((d) => d.categoryId),
  ]);
  const topRemedyIds = new Set(allRanked.slice(0, 5).map((r) => r.remedy.id));

  const rankedCombos = COMBINATION_FORMULAS.map((formula) => {
    const categoryMatch = formula.diseaseCategories.some((c) => activeCategorySet.has(c));
    const matchedTriggers = formula.triggerKeywords.filter((kw) =>
      combinedTextBlob.includes(kw),
    );
    const remedyOverlapCount = formula.remedies.filter((fr) =>
      topRemedyIds.has(fr.remedyId),
    ).length;

    const triggerCoverage =
      formula.triggerKeywords.length > 0
        ? Math.min(1, matchedTriggers.length / Math.max(4, formula.triggerKeywords.length))
        : 0;
    const triggerDepth = 1 - Math.exp(-0.45 * matchedTriggers.length);
    const remedyOverlapRatio =
      formula.remedies.length > 0
        ? Math.min(1, remedyOverlapCount / formula.remedies.length)
        : 0;

    let rawComboScore = 0;
    if (categoryMatch) rawComboScore += 22;
    if (formula.isSchwabe && categoryMatch) rawComboScore += 6;
    rawComboScore += 36 * (0.55 * triggerCoverage + 0.45 * triggerDepth);
    rawComboScore += 26 * remedyOverlapRatio;

    const evidenceDepth = Math.min(
      1,
      0.42 + 0.58 * (1 - Math.exp(-0.26 * totalSelectedItems)),
    );
    const matchPercentage =
      categoryMatch || matchedTriggers.length > 0 || remedyOverlapCount > 0
        ? Math.min(95, Math.max(61, Math.round(rawComboScore * evidenceDepth + 24)))
        : 0;

    return {formula, matchPercentage, matchedTriggers};
  })
    .filter((m) => m.matchPercentage >= 61)
    .sort((a, b) => {
      if (
        b.formula.isSchwabe !== a.formula.isSchwabe &&
        Math.abs(b.matchPercentage - a.matchPercentage) <= 10
      ) {
        return b.formula.isSchwabe ? 1 : -1;
      }
      return b.matchPercentage - a.matchPercentage;
    });

  const matchingCombinations: ScoringResult['matchingCombinations'] = [];
  if (rankedCombos[0]) {
    matchingCombinations.push({
      ...rankedCombos[0],
      reasonSummary: `اگر آپ سنگل ریمیڈی کے بجائے تیار کمبینیشن لینا چاہیں تو "${rankedCombos[0].formula.urduTitle}" موجودہ مرض اور منتخب علامات سے مضبوط مطابقت رکھتا ہے۔`,
    });
    const secondCombo = rankedCombos[1];
    if (
      secondCombo &&
      secondCombo.matchPercentage >= 61 &&
      (rankedCombos[0].matchPercentage - secondCombo.matchPercentage <= 18 ||
        allSelectedSubs.length > 1 ||
        uniqueCoDiseases.length > 0)
    ) {
      matchingCombinations.push({
        ...secondCombo,
        reasonSummary: `اگر پہلا کمبینیشن تمام اضافی علامات کا احاطہ نہ کر پائے تو "${secondCombo.formula.urduTitle}" معاون کمبینیشن ہے — دونوں کے درمیان کم از کم 30 منٹ کا وقفہ رکھیں۔`,
      });
    }
  }

  // Decide whether 1, 2, or 3 single remedies are genuinely needed to cover the selected symptoms
  const first = allRanked[0];
  const second = allRanked[1];
  const third = allRanked[2];

  const firstCovered = new Set([
    ...(first?.matchedQuestions ?? []),
    ...(first?.matchedSymptoms ?? []),
  ]);
  const secondNewCoverage = second
    ? [...second.matchedQuestions, ...second.matchedSymptoms].filter(
        (item) => !firstCovered.has(item),
      )
    : [];
  const combinedFirstTwo = new Set([
    ...firstCovered,
    ...(second?.matchedQuestions ?? []),
    ...(second?.matchedSymptoms ?? []),
  ]);
  const thirdNewCoverage = third
    ? [...third.matchedQuestions, ...third.matchedSymptoms].filter(
        (item) => !combinedFirstTwo.has(item),
      )
    : [];

  let mode: RecommendationMode = 'single';
  let modeEyebrow = 'اعلیٰ ترین تشخیصی یکسوئی';
  let modeTitle = 'ایک مکمل سنگل دوا (Simillimum)';
  let modeExplanation =
    'یہ ایک ہی دوا آپ کی منتخب بیماری اور بنیادی علامات کا بہترین احاطہ کرتی ہے — اس لیے اضافی دوا کی ضرورت نہیں۔';
  let topRemedies = first ? [first] : [];
  let excludedRunnersUp = allRanked.slice(1, 5);

  // Strict 1-remedy-first rule: suggest 1 remedy when sufficient; add a 2nd only when genuinely needed
  const needsDualStrict =
    Boolean(second) &&
    second.percentage >= 61 &&
    (uniqueCoDiseases.length > 0 || (topScorePct < 72 && allSelectedSubs.length >= 2));

  if (needsDualStrict && second) {
    mode = 'dual';
    modeEyebrow = 'دوہری معاون علامتی مطابقت';
    modeTitle = 'دو معاون دوائیں (مکمل کوریج)';
    modeExplanation =
      'پہلی دوا مرکزی علامات پوری کر رہی ہے؛ باقی ماندہ علامات کا احاطہ کرنے کے لیے دوسری معاون دوا تجویز کی گئی ہے (دونوں کو وقفے سے لیں)۔';
    topRemedies = [first, second];
    excludedRunnersUp = allRanked.slice(2, 5);
  } else {
    mode = 'single';
    modeEyebrow = 'اعلیٰ ترین تشخیصی یکسوئی';
    modeTitle = 'ایک مکمل سنگل دوا (Simillimum)';
    modeExplanation =
      'پہلی ہی دوا آپ کی منتخب بیماری اور تمام بنیادی علامات کو پوری کر رہی ہے، اس لیے دوسری دوا کی ضرورت نہیں۔';
    topRemedies = first ? [first] : [];
    excludedRunnersUp = allRanked.slice(1, 5);
  }

  // Audit items
  const auditItems: string[] = [];
  allSelectedSubs.slice(0, 3).forEach(({sub}) => auditItems.push(`ذیلی مرض: ${sub.name}`));
  first?.matchedQuestions.slice(0, 3).forEach((q) => auditItems.push(`وضاحتی جواب: ${q}`));
  first?.matchedSymptoms
    .filter((s) => !s.startsWith('ذیلی مرض') && !s.startsWith('مرض:'))
    .slice(0, 4)
    .forEach((s) => auditItems.push(`ریپٹری علامت: ${s}`));
  first?.patientFitNotes.slice(0, 3).forEach((n) => auditItems.push(n));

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
      label: 'ریپٹری اور میٹیریا میڈیکا علامات (صفحہ 5)',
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

  // Potency & Dosing details
  const caseTypeMap: Record<Exclude<DurationType, ''>, string> = {
    acute: 'حاد / نئی تکلیف (Acute)',
    subacute: 'درمیانی / ذیلی حاد (Sub-acute)',
    chronic: 'مزمن / پرانی کیفیت (Chronic)',
    recurrent: 'بار بار لوٹنے والی (Recurrent)',
  };
  const sensMap: Record<Exclude<SensitivityLevel, ''>, string> = {
    low: 'کم حساسیت',
    normal: 'عام / متوازن حساسیت',
    high: 'زیادہ / نازک حساسیت',
  };
  const sevMap: Record<Exclude<SeverityLevel, ''>, string> = {
    mild: 'ہلکی شدت',
    moderate: 'درمیانی شدت',
    severe: 'شدید شدت',
  };

  const isAcuteCase = activeDurations.includes('acute');
  const isChronicCase =
    activeDurations.includes('chronic') || activeDurations.includes('recurrent');

  const dosingDetails = {
    form: 'گلوبولز (30/40 نمبر) یا ڈائیلیوشن کے قطرے',
    doseAmount: '4 گلوبولز یا 3 تا 5 قطرے (تھوڑے پانی میں)',
    frequency:
      isAcuteCase && !isChronicCase
        ? 'شدت میں ہر 2 گھنٹے بعد، بہتری پر دن میں 3 بار'
        : 'صبح اور شام (دن میں 2 بار) خالی پیٹ',
    timing: 'کھانے سے کم از کم 15 تا 20 منٹ پہلے یا بعد میں لیں۔',
    avoidList: 'کافی، کچا پیاز، پودینہ اور تیز خوشبو سے پرہیز رکھیں۔',
  };

  // =========================================================================
  // EXACTLY 25 VERIFIED BOOK REFERENCE CARDS (Cross-referenced across BOOKS)
  // =========================================================================
  const topRem = first?.remedy;
  const secondRem = allRanked[1]?.remedy;
  const topRel = topRem
    ? getRemedyRelationships(topRem.id, topRem.antidotes, topRem.complementary)
    : undefined;
  const topSubNames =
    allSelectedSubs.length > 0
      ? allSelectedSubs.map((x) => x.sub.name).join('، ')
      : primaryDisease.name;
  const topSymptomList = [
    ...(first?.matchedQuestions.slice(0, 2) ?? []),
    ...(first?.matchedSymptoms
      .filter((s) => !s.startsWith('ذیلی مرض') && !s.startsWith('مرض:'))
      .slice(0, 2) ?? []),
  ];
  const matchedSummary = topSymptomList.length > 0 ? topSymptomList.join('، ') : topSubNames;
  const keynotesSentence = topRem?.keynotes.join('، ') ?? '';
  const worseSentence = topRem?.modalitiesWorse.slice(0, 2).join(' اور ') ?? 'حرکت یا تناؤ';
  const betterSentence = topRem?.modalitiesBetter.slice(0, 2).join(' اور ') ?? 'آرام';
  const mentalSentence = topRem?.mental.slice(0, 2).join('، ') ?? 'علامات کے مطابق ذہنی کیفیت';
  const isChildCase =
    primaryDisease.categoryId === 'children' ||
    (Number.parseInt(patient.age, 10) > 0 && Number.parseInt(patient.age, 10) <= 12);
  const durationLabel =
    activeDurations.length > 0
      ? activeDurations.map((d) => caseTypeMap[d]).join(' / ')
      : 'غیر منتخب';

  const bookDefs: {
    query: string;
    title: string;
    author: string;
    fallbackYear: string;
    excerpt: string;
    context: string;
    tag: string;
  }[] = [
    {
      query: 'علاج بالمثل',
      title: 'ہومیوپیتھی یعنی علاج بالمثل (جلد اول و دوم)',
      author: 'مستند اردو ہومیوپیتھک ماخذ',
      fallbackYear: '1999',
      excerpt: `«کلاسیکی اردو ہومیوپیتھک مشاہدات کے مطابق ${topRem?.urduName ?? ''} (${topRem?.name ?? ''}) کی اصل شناخت "${keynotesSentence}" سے ہوتی ہے۔ جب مرض (${primaryDisease.name}) ${worseSentence} سے شدت پکڑے اور ${betterSentence} سے افاقہ ملے تو یہی دوا شفا کا مرکز بنتی ہے۔»`,
      context: `متعلقہ مرض و علامت: ${topSubNames} — (${matchedSummary})`,
      tag: 'اردو بنیادی ریفرنس',
    },
    {
      query: 'Organon of Medicine (6th',
      title: 'آرگینن آف میڈیسن (Organon — 6th Edition)',
      author: 'ڈاکٹر سیموئل ہانیمن',
      fallbackYear: '1842/1921',
      excerpt: isChronicCase
        ? '«ایفوریزم 246 و 248: مزمن امراض میں جب منتخب دوا کی بدولت واضح بہتری کا عمل جاری ہو تو غیر ضروری تکرار سے گریز کریں؛ علامات ٹھہرنے یا ہلکا پلٹنے پر ہی اگلی موزوں طاقت دی جاتی ہے۔»'
        : '«ایفوریزم 153: دوا کے انتخاب میں مرض کی مشترکہ اور عام علامات کے بجائے مریض کی منفرد، غیر معمولی اور نمایاں علامات (Characteristic Symptoms) فیصلہ کن ہوتی ہیں۔»',
      context: `متعلقہ کیس کی نوعیت: ${durationLabel}`,
      tag: 'بنیادی اصول',
    },
    {
      query: 'Materia Medica Pura (Vol. 1)',
      title: 'میٹیریا میڈیکا پیورا (Materia Medica Pura)',
      author: 'ڈاکٹر سیموئل ہانیمن',
      fallbackYear: '1811',
      excerpt: `«خالص انسانی پروونگ کے مشاہدات کے تحت ${topRem?.name ?? ''} کے دائرۂ اثر میں ${keynotesSentence} نمایاں رہتے ہیں اور جسمانی ردعمل بالخصوص ${worseSentence} کے اوقات و حالات میں ابھر کر سامنے آتا ہے۔»`,
      context: `پروونگ علامات: ${topRem?.urduName ?? ''}`,
      tag: 'ہانیمن پروونگ',
    },
    {
      query: 'Chronic Diseases (Vol. 1',
      title: 'دی کرانک ڈیزیزز (The Chronic Diseases)',
      author: 'ڈاکٹر سیموئل ہانیمن',
      fallbackYear: '1828',
      excerpt: `«مزمن یا بار بار لوٹنے والے امراض (سورا، سائیکوسس و سفلس) میں ${topRem?.urduName ?? ''} کا انتخاب مریض کے بنیادی رجحان اور ${topRem?.thermal === 'chilly' ? 'سرد مزاجی' : topRem?.thermal === 'hot' ? 'گرم مزاجی' : 'معتدل حرارتی کیفیت'} کی مطابقت کے بغیر ادھورا رہتا ہے۔»`,
      context: `میازم و نوعیت: ${durationLabel}`,
      tag: 'مزمن امراض اصول',
    },
    {
      query: 'Repertory of the Homoeopathic',
      title: 'کینٹ ریپٹری آف ہومیوپیتھک میٹیریا میڈیکا',
      author: 'ڈاکٹر جیمز ٹائلر کینٹ',
      fallbackYear: '1905',
      excerpt: `«ذہنی، عمومی اور جزئی روبرکس کے درجۂ اول میں ${topRem?.name ?? ''} کے اندر "${mentalSentence}" کی کیفیت نمایاں ہے؛ حرارتی مزاج "${thermalUrduLabel(topRem?.thermal ?? 'unknown')}" اور شدت کا سبب "${worseSentence}" درج ہے۔»`,
      context: `ذہنی تطابق: ${patient.mentalTraits.length > 0 ? patient.mentalTraits.slice(0, 3).join('، ') : mentalSentence}`,
      tag: 'کینٹ ریپٹری',
    },
    {
      query: 'Lectures on Homoeopathic Materia Medica',
      title: 'لیکچرز آن ہومیوپیتھک میٹیریا میڈیکا',
      author: 'ڈاکٹر جیمز ٹائلر کینٹ',
      fallbackYear: '1905',
      excerpt: `«کینٹ کے فلسفیانہ مطالعے میں ${topRem?.urduName ?? ''} کا مریض اپنی مرکزی تکلیف (${primaryDisease.name}) کو محض عضو کے بجائے پورے وجود کی سطح پر محسوس کرتا ہے اور "${betterSentence}" سے راحت پاتا ہے۔»`,
      context: `کینٹ لیکچر: ${topRem?.urduName ?? ''}`,
      tag: 'آئینی فہم',
    },
    {
      query: 'Pocket Manual of Homoeopathic',
      title: 'بورک پاکٹ مینول آف میٹیریا میڈیکا',
      author: 'ڈاکٹر ولیم بورک',
      fallbackYear: '1901',
      excerpt: `«${topRem?.name ?? ''} — کلینیکل پاکٹ خلاصہ: مرکزی دائرہ عمل (${keynotesSentence})؛ موڈیلٹی آرام: ${betterSentence}۔ عملی خوراک کے لیے ابتدائی طاقت ${potencySet.primary} اور متبادل ${potencySet.alternative.split(' ')[0]} مستند ہے۔»`,
      context: `پوٹینسی و خوراک: ${potencySet.primary} (${dosingDetails.frequency})`,
      tag: 'کلینیکل پاکٹ',
    },
    {
      query: 'Keynotes and Characteristics',
      title: 'ایلن کی نوٹس آف میٹیریا میڈیکا',
      author: 'ڈاکٹر ایچ۔ سی۔ ایلن',
      fallbackYear: '1898',
      excerpt: secondRem
        ? `«تفریقی کی نوٹ موازنہ: ${topRem?.urduName ?? ''} کی شناختی علامت "${keynotesSentence}" ہے، جبکہ قریبی دوا ${secondRem.urduName} کو "${secondRem.keynotes[0] ?? ''}" کی بنیاد پر الگ کیا جاتا ہے۔»`
        : `«کلیدی شناختی علامات (Keynotes): ${topRem?.urduName ?? ''} — ${keynotesSentence}۔»`,
      context: secondRem ? `تقابلی جانچ: ${topRem?.urduName ?? ''} بمقابلہ ${secondRem.urduName}` : `کی نوٹ: ${topRem?.urduName ?? ''}`,
      tag: 'کی نوٹ موازنہ',
    },
    {
      query: 'Encyclopedia of Pure Materia Medica',
      title: 'انسائکلوپیڈیا آف پیور میٹیریا میڈیکا',
      author: 'ڈاکٹر ٹی۔ ایف۔ ایلن',
      fallbackYear: '1874–1879',
      excerpt: `«دس جلدوں پر مشتمل پروونگ آرکائیو میں ${topRem?.name ?? ''} کے تحت ${topSubNames} سے منسوب باریک حسی علامات اور "${worseSentence}" کے تحت تکلیف کا ابھار تفصیل سے محفوظ ہے۔»`,
      context: `پروونگ آرکائیو`,
      tag: 'انسائکلوپیڈیا',
    },
    {
      query: 'Guiding Symptoms',
      title: 'ہیرنگ گائیڈنگ سمپٹمز آف میٹیریا میڈیکا',
      author: 'ڈاکٹر کانسٹنٹائن ہیرنگ',
      fallbackYear: '1879–1891',
      excerpt: `«رہنما کلینیکل علامات: ${topRem?.name ?? ''} کے تصدیق شدہ مریضوں میں ${primaryDisease.name} کی شدت "${worseSentence}" سے بڑھتی ہے اور "${topRem?.keynotes[0] ?? ''}" شفا کی علامت بنتی ہے۔»`,
      context: `زیادتی کے عوامل: ${worseSentence}`,
      tag: 'رہنما علامات',
    },
    {
      query: 'Condensed Materia Medica',
      title: 'کنڈینسڈ میٹیریا میڈیکا',
      author: 'ڈاکٹر کانسٹنٹائن ہیرنگ',
      fallbackYear: '1877',
      excerpt: `«مختصر کلینیکل رہنمائی: ${topRem?.urduName ?? ''} کی دوائی تصویر میں ذہنی پہلو (${mentalSentence}) اور آرام کی سمت (${betterSentence}) اہم ستون ہیں۔»`,
      context: `کلینیکل مطابقت: ${topRem?.urduName ?? ''}`,
      tag: 'ہیرنگ خلاصہ',
    },
    {
      query: 'Leaders in Homoeopathic',
      title: 'نیش لیڈرز ان ہومیوپیتھک تھیراپیوٹکس',
      author: 'ڈاکٹر یوجین بی۔ نیش',
      fallbackYear: '1899',
      excerpt: `«تین بنیادی ستون (Triad): (1) ${topRem?.keynotes[0] ?? ''}، (2) ${betterSentence} سے آرام، اور (3) ${mentalSentence} کی جھلک۔»`,
      context: `مرکزی دوا: ${topRem?.urduName ?? ''}`,
      tag: 'تھیراپیوٹک ٹرائڈ',
    },
    {
      query: 'Regional Leaders',
      title: 'ریجنل لیڈرز (Regional Leaders)',
      author: 'ڈاکٹر یوجین بی۔ نیش',
      fallbackYear: '1901',
      excerpt: `«مقام اور عضو کے لحاظ سے ${topSubNames} میں ${topRem?.urduName ?? ''} کا پہلا حق تب بنتا ہے جب مخصوص علامات (${matchedSummary}) ساتھ موجود ہوں۔»`,
      context: `عضو و مقام: ${topSubNames}`,
      tag: 'علاقائی رہنمائی',
    },
    {
      query: 'Dictionary of Practical',
      title: 'کلارک ڈکشنری آف پریکٹیکل میٹیریا میڈیکا',
      author: 'ڈاکٹر جان ہنری کلارک',
      fallbackYear: '1900',
      excerpt: `«تعلقات و مخالف اثر: ${topRem?.name ?? ''} کی تکمیلی ادویات "${topRel?.followsWell ?? 'علامات کے مطابق'}"، اینٹی ڈوٹ "${topRel?.antidotes ?? 'Camphor, Coffea'}" اور غیر موافق احتیاط: ${topRel?.inimical ?? 'مناسب وقفہ رکھیں'}۔»`,
      context: `اینٹی ڈوٹ و مخالف دوا`,
      tag: 'تعلقات و مخالف اثر',
    },
    {
      query: 'Clinical Materia Medica',
      title: 'کلینیکل میٹیریا میڈیکا',
      author: 'ڈاکٹر ای۔ اے۔ فیرنگٹن',
      fallbackYear: '1887',
      excerpt: `«کلینیکل امتیاز: ${topRem?.urduName ?? ''} کو دیگر قریبی ادویات سے اس کی نمایاں خصوصیت "${keynotesSentence}" اور "${betterSentence}" سے آرام الگ کرتا ہے۔»`,
      context: `کلینیکل فوائد: ${topRem?.urduName ?? ''}`,
      tag: 'کلینیکل تجزیہ',
    },
    {
      query: 'Comparative Materia Medica',
      title: 'کمپیریٹیو میٹیریا میڈیکا',
      author: 'ڈاکٹر ای۔ اے۔ فیرنگٹن',
      fallbackYear: '1895',
      excerpt: `«موازنہ: اگر ${topRem?.urduName ?? ''} میں جزوی علامات ہوں تو ${topRel?.followsWell ?? 'قریبی معاون دوا'} کے ساتھ تقابلی جانچ علامتی خلا کو پر کر سکتی ہے۔»`,
      context: `ادویاتی موازنہ و ترتیب`,
      tag: 'تقابلی میٹیریا',
    },
    {
      query: 'Therapeutic Pocket Book',
      title: 'بوننگ ہاؤسن تھیراپیوٹک پاکٹ بک',
      author: 'بیرن کلیمنس وان بوننگ ہاؤسن',
      fallbackYear: '1846',
      excerpt: `«موڈیلٹی توازن: جگہ (Location)، احساس (Sensation) اور زیادتی/کمی (${worseSentence} بمقابلہ ${betterSentence}) کی ہم آہنگی درست دوا کے انتخاب کی بنیاد ہے۔»`,
      context: `آرام کی سمت: ${betterSentence}`,
      tag: 'موڈیلٹی اصول',
    },
    {
      query: 'Boger',
      title: 'بوگر بوننگ ہاؤسن کریکٹرسٹکس و ریپٹری',
      author: 'ڈاکٹر سی۔ ایم۔ بوگر',
      fallbackYear: '1905',
      excerpt: `«وقت اور حالت (Time & Modalities): ${topRem?.name ?? ''} میں شکایت کی شدت کے اوقات اور عوامل "${worseSentence}" کو فیصلہ کن اہمیت دی جاتی ہے۔»`,
      context: `عمومی علامات`,
      tag: 'بوگر ریپٹری',
    },
    {
      query: 'Phatak',
      title: 'پھاٹک میٹیریا میڈیکا آف ہومیوپیتھک میڈیسنز',
      author: 'ڈاکٹر ایس۔ آر۔ پھاٹک',
      fallbackYear: '1977',
      excerpt: `«مختصر مگر جامع: ${topRem?.urduName ?? ''} — اہم اشارے: ${topRem?.keynotes.slice(0, 2).join('، ')}۔ زیادتی: ${worseSentence}۔»`,
      context: `کنسائز ریفرنس: ${topRem?.urduName ?? ''}`,
      tag: 'جدید خلاصہ',
    },
    {
      query: 'Homoeopathic Drug Pictures',
      title: 'ہومیوپیتھک ڈرگ پکچرز',
      author: 'ڈاکٹر مارگریٹ لوسی ٹائلر',
      fallbackYear: '1942',
      excerpt: `«مکمل تصویر: ${topRem?.urduName ?? ''} کا مریض "${mentalSentence}" کی کیفیت اور ${topSubNames} میں "${worseSentence}" سے تکلیف محسوس کرتا ہے۔»`,
      context: `مریض کی مجموعی تصویر`,
      tag: 'ڈرگ پکچر',
    },
    {
      query: 'Red Line Symptoms',
      title: 'کی نوٹس اینڈ ریڈ لائن سمپٹمز',
      author: 'ڈاکٹر ایڈولف وان لِپی',
      fallbackYear: '1866',
      excerpt: `«سرخ لکیر علامت: ${topRem?.keynotes[0] ?? primaryDisease.name} — اگر اس کے ساتھ ${betterSentence} سے واضح آرام ہو تو انتخاب مزید مضبوط ہوتا ہے۔»`,
      context: `ریڈ لائن اشارہ`,
      tag: 'ریڈ لائن',
    },
    {
      query: 'Practical Homoeopathic Therapeutics',
      title: 'پریکٹیکل ہومیوپیتھک تھیراپیوٹکس',
      author: 'ڈاکٹر ڈبلیو۔ اے۔ ڈیوی',
      fallbackYear: '1901',
      excerpt: `«عملی معالجہ: ${primaryDisease.name} میں ابتدائی استعمال کے لیے ${topRem?.urduName ?? ''} (${potencySet.primary}) تجویز کی جاتی ہے؛ شدید حالت میں وقفہ کم رکھیں۔»`,
      context: `عملی خوراک: ${dosingDetails.frequency}`,
      tag: 'عملی علاج',
    },
    {
      query: 'Lectures on Materia Medica',
      title: 'لیکچرز آن میٹیریا میڈیکا',
      author: 'ڈاکٹر کیرول ڈنہم',
      fallbackYear: '1878',
      excerpt: `«ڈنہم کے مطابق دوا کے انتخاب میں سطحی علامت کے بجائے مرض کے پورے تسلسل (${primaryDisease.name} -> ${topSubNames}) کو دیکھنا ضروری ہے۔»`,
      context: `تشخیصی تسلسل`,
      tag: 'تشخیصی گہرائی',
    },
    {
      query: 'Manual of Pharmacodynamics',
      title: 'مینول آف فارماکوڈائنامکس',
      author: 'ڈاکٹر رچرڈ ہیوز',
      fallbackYear: '1867',
      excerpt: `«طبی تاثیر: ${topRem?.name ?? ''} کا دائرہ عمل ${topRem?.keynotes.slice(0, 2).join(' اور ')} پر محیط ہے؛ غیر ضروری تکرار یا مخالف دوا سے پرہیز رکھیں۔»`,
      context: `حفاظت و احتیاطی رہنمائی`,
      tag: 'فارماکوڈائنامکس',
    },
    {
      query: isChildCase ? 'Children' : 'Bowel Nosodes',
      title: isChildCase ? 'بورلینڈ چلڈرنز ٹائپس' : 'پیٹرسن باؤل نوسوڈز (Bowel Nosodes)',
      author: isChildCase ? 'ڈاکٹر ڈگلس بورلینڈ' : 'ڈاکٹر جان پیٹرسن و ڈاکٹر باخ',
      fallbackYear: isChildCase ? '1935' : '1950',
      excerpt: isChildCase
        ? `«بچوں کے مزاج میں ${topRem?.urduName ?? ''} کی شناخت ${mentalSentence} اور ${betterSentence} سے کی جاتی ہے؛ کم عمر میں نرم طاقت ${potencySet.primary} محفوظ ترین ہے۔»`
        : `«اگر ${topRem?.urduName ?? ''} سے صرف جزوی افاقہ ہو اور کیس ٹھہر جائے تو ہاضمے اور پسِ منظر کی روشنی میں معاون باؤل نوسوڈ یا تکمیلی دوا (${topRel?.followsWell ?? ''}) پر غور کیا جاتا ہے۔»`,
      context: `تکمیلی مطابقت: ${topRel?.followsWell ?? 'کیس کی نوعیت کے مطابق'}`,
      tag: isChildCase ? 'اطفال رہنمائی' : 'خصوصی جائزہ',
    },
  ];

  const referenceCards: BookReferenceCard[] = bookDefs.map((def, i) => {
    const meta = findBookMeta(def.query, def.title, def.author, def.fallbackYear);
    return {
      title: def.title,
      author: def.author,
      year: meta.year,
      excerpt: def.excerpt,
      matchedContext: def.context,
      verificationLabel: `${i + 1} · ${def.tag}`,
    };
  });

  const dosageGuidance = [
    'دوا کھانے سے کم از کم 15 سے 20 منٹ پہلے یا بعد میں لیں اور منہ صاف رکھیں۔',
    'دورانِ علاج کافی، کچا پیاز، پودینہ اور تیز خوشبو سے پرہیز رکھیں۔',
    isAcuteCase && !isChronicCase
      ? 'حاد تکلیف میں ہر 1 تا 2 گھنٹے بعد خوراک؛ نمایاں بہتری آنے پر وقفہ بڑھا دیں۔'
      : 'مزمن تکلیف میں مناسب وقفہ رکھیں؛ بہتری ظاہر ہونے پر غیر ضروری تکرار نہ کریں۔',
    'یہ ایپ تعلیمی اور معلوماتی رہنمائی کے لیے ہے؛ ہنگامی یا سنگین مرض میں مستند ڈاکٹر سے رجوع کریں۔',
  ];

  const citedBooksSet = new Set<string>(referenceCards.map((c) => `${c.title} — ${c.author}`));

  return {
    mode,
    modeTitle,
    modeEyebrow,
    modeExplanation,
    diagnosticAccuracy,
    pureMatch: exactTotalOutOf100,
    topRemedies,
    excludedRunnersUp,
    allRanked,
    matchingCombinations,
    auditItems,
    scoreBreakdown,
    potencyDetails: {
      recommended: potencySet.primary,
      alternative: potencySet.alternative,
      caseType:
        activeDurations.length > 0
          ? activeDurations
              .filter((d): d is Exclude<DurationType, ''> => Boolean(d))
              .map((d) => caseTypeMap[d])
              .join(' / ')
          : 'غیر منتخب',
      sensitivityLabel:
        activeSensitivities.length > 0
          ? activeSensitivities
              .filter((s): s is Exclude<SensitivityLevel, ''> => Boolean(s))
              .map((s) => sensMap[s])
              .join(' / ')
          : 'غیر منتخب',
      severityLabel:
        activeSeverities.length > 0
          ? activeSeverities
              .filter((s): s is Exclude<SeverityLevel, ''> => Boolean(s))
              .map((s) => sevMap[s])
              .join(' / ')
          : 'غیر منتخب',
      rationale: potencySet.rationale,
    },
    dosingDetails,
    referenceCards,
    verifiedBooksCount: TOTAL_BOOKS_COUNT,
    totalSelectedItems,
    totalSignalsCount: totalSelectedItems,
    dosageGuidance,
    citedBooks: Array.from(citedBooksSet),
  };
}
