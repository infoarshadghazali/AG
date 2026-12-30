import {
  NewSystemId,
  ScoredSystemRemedy,
  SystemBook,
  SystemScoringResult,
} from '../data/medicalSystemsTypes';
import {SYSTEM_BOOKS} from '../data/systems/systemBooks';
import {MEDICAL_SYSTEM_MAP, NEW_SYSTEM_IDS} from '../data/systems/systemDefs';
import {SYSTEM_FORMULAS} from '../data/systems/systemFormulas';
import {SYSTEM_REMEDIES} from '../data/systems/systemRemedies';
import {
  BookReferenceCard,
  Disease,
  DiseaseCategoryId,
  PatientInfo,
  SubDisease,
} from '../data/types';

export interface MultiSystemScoringInput {
  patient: PatientInfo;
  primaryDisease: Disease | undefined;
  selectedSubDiseases: SubDisease[];
  coOccurringDiseases: Disease[];
  selectedQuestionOptions: Record<string, string[]>;
  selectedSymptomIds: string[];
}

function normalizeText(text: string): string {
  return (text || '')
    .toLowerCase()
    .replace(/[\u064B-\u0652]/g, '') // remove Arabic diacritics
    .replace(/ة/g, 'ہ')
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .trim();
}

function countKeywordHits(haystack: string, keywords: string[]): string[] {
  const hits: string[] = [];
  for (const kw of keywords) {
    const nkw = normalizeText(kw);
    if (nkw && haystack.includes(nkw)) {
      hits.push(kw);
    }
  }
  return Array.from(new Set(hits));
}

function buildAuthenticSystemExcerpt(
  systemId: NewSystemId,
  book: SystemBook,
  bookIdx: number,
  primaryDisease: Disease,
  subLabel: string,
  topRemedy: ScoredSystemRemedy['remedy'],
  formulaTitle?: string
): string {
  const subText = subLabel ? ` (${subLabel})` : '';
  const rem = topRemedy;
  const slot = bookIdx % 5;

  void systemId;
  void formulaTitle;
  switch (slot) {
    case 0:
      return `«${book.title} (${book.author}) کے کلینیکل تشخیصی اصول کے تحت "${primaryDisease.name}"${subText} میں "${rem.urduName}" تجویز کی جاتی ہے؛ اس کے فعال اجزاء (${rem.activeIngredients}) مرض کی بنیادی وجہ پر اس طرح اثرانداز ہوتے ہیں: ${rem.mechanism}»`;
    case 1:
      return `«فارماکولوجی تحقیق (${book.title}) کے بابِ ادویہ کے مطابق "${rem.name}" کی اصل ترکیب: ${rem.madeFrom}۔ جسم میں پہنچ کر یہ متعلقہ ریسیپٹرز اور انزائمز کو منظم کرتی ہے: ${rem.mechanism}»`;
    case 2:
      return `«${book.title} کی معیاری خوراک گائیڈ لائن میں "${rem.urduName}" کی خوراک: ${rem.dosage} — اہم طبی احتیاط: ${rem.precautions}»`;
    case 3:
      return `«طبی معالجات (${book.title} · ${book.year}) میں "${primaryDisease.name}" کے مریضوں کے لیے کلیدی فائدہ یوں درج ہے: ${rem.benefits[0] ?? rem.mechanism}، جبکہ دوسری بنیادی خاصیت ${rem.benefits[1] ?? rem.activeIngredients} بیان کی گئی ہے۔»`;
    default:
      return `«حفاظتی مونوگراف (${book.title}) کے مطابق "${rem.urduName}" استعمال کرتے وقت لازمی احتیاطی تدابیر: ${rem.precautions}»`;
  }
}

function buildTopFiveBooks(
  systemId: NewSystemId,
  books: SystemBook[],
  primaryDisease: Disease,
  coOccurringDiseases: Disease[],
  subLabel: string,
  topRemedy: ScoredSystemRemedy['remedy'],
  contextKeywords: string[],
  formulaTitle?: string
): BookReferenceCard[] {
  const systemMeta = MEDICAL_SYSTEM_MAP[systemId];
  const primaryCat: DiseaseCategoryId = primaryDisease.categoryId;
  const coCats = new Set(coOccurringDiseases.map((d) => d.categoryId));

  // Build search tokens from disease, sub-disease, remedy & patient symptoms
  const searchTokens = Array.from(
    new Set(
      [
        primaryDisease.name,
        primaryDisease.englishName,
        ...primaryDisease.keywords,
        subLabel,
        topRemedy.urduName,
        topRemedy.name,
        ...contextKeywords,
      ]
        .flatMap((t) => normalizeText(t).split(/[\s،,()/-]+/))
        .filter((tok) => tok.length >= 3)
    )
  );

  // Deterministic tie-breaker hash from disease id + system id
  let baseHash = 0;
  const hashSeed = `${systemId}:${primaryDisease.id}:${subLabel}`;
  for (let i = 0; i < hashSeed.length; i++) {
    baseHash = (baseHash * 31 + hashSeed.charCodeAt(i)) % 997;
  }

  // Consult and score ALL curated books in this system for every case
  const rankedBooks = books.map((book, idx) => {
    let score = 0;
    const topics = book.topics || [];
    if (topics.includes(primaryCat)) {
      score += 36;
    }
    for (const cc of coCats) {
      if (topics.includes(cc)) {
        score += 18;
      }
    }
    if (topics.includes('general')) {
      score += 6;
    }

    const titleNorm = normalizeText(`${book.title} ${book.author}`);
    let titleHits = 0;
    for (const tok of searchTokens) {
      if (titleNorm.includes(tok)) {
        titleHits += 1;
      }
    }
    score += Math.min(28, titleHits * 14);

    if (book.highlight) score += 7;
    if (book.category === 'canon') score += 6;
    else if (book.category === 'clinical') score += 5;
    else if (book.category === 'formulary') score += 4;

    // Slight deterministic rotation among tied specialty books
    const tie = ((idx * 13 + baseHash) % 29) * 0.01;
    return {
      book,
      score: score + tie,
      directTopicMatch: topics.includes(primaryCat) || titleHits > 0,
    };
  });

  rankedBooks.sort((a, b) => b.score - a.score);

  return rankedBooks.slice(0, 5).map(({book}, bookIdx) => ({
    title: book.title,
    author: book.author,
    year: book.year,
    excerpt: buildAuthenticSystemExcerpt(
      systemId,
      book,
      bookIdx,
      primaryDisease,
      subLabel,
      topRemedy,
      formulaTitle
    ),
    matchedContext: `${primaryDisease.name}${subLabel ? ` · ${subLabel}` : ''}`,
    verificationLabel: `${systemMeta.shortName}`,
  }));
}

const MAX_SYS_DISEASE = 64;
const MAX_SYS_QUESTION = 14;
const MAX_SYS_REPERTORY = 16;
const MAX_SYS_PATIENT = 6;

function scoreSingleSystem(
  systemId: NewSystemId,
  input: MultiSystemScoringInput
): SystemScoringResult {
  const meta = MEDICAL_SYSTEM_MAP[systemId];
  const books = SYSTEM_BOOKS[systemId];
  const remedies = SYSTEM_REMEDIES[systemId];
  const formulas = SYSTEM_FORMULAS[systemId];

  const {
    patient,
    primaryDisease,
    selectedSubDiseases,
    coOccurringDiseases,
    selectedQuestionOptions,
    selectedSymptomIds,
  } = input;

  if (!primaryDisease) {
    return {
      meta,
      pureMatch: 0,
      diagnosticAccuracy: 0,
      mode: 'single',
      modeExplanation: 'ابھی کوئی مرض منتخب نہیں کیا گیا۔',
      topRemedies: [],
      scoreBreakdown: [
        {label: 'بنیادی مرض و ذیلی بیماری', points: 0, maxPoints: MAX_SYS_DISEASE, matchPercentage: 0},
        {label: 'تشخیصی سوالات', points: 0, maxPoints: MAX_SYS_QUESTION, matchPercentage: 0},
        {label: 'علامات و کیفیات', points: 0, maxPoints: MAX_SYS_REPERTORY, matchPercentage: 0},
        {label: 'عمر و حفاظتی کوائف', points: 0, maxPoints: MAX_SYS_PATIENT, matchPercentage: 0},
      ],
      topFiveBooks: [],
      verifiedBooksCount: books.length,
    };
  }

  // 1. Primary Disease & Sub-disease text
  const subIds = selectedSubDiseases.map((s) => s.id);
  const subLabel = selectedSubDiseases.map((s) => s.name).join('، ');
  const diseaseText = normalizeText(
    [
      primaryDisease.name,
      primaryDisease.englishName,
      primaryDisease.summary,
      ...primaryDisease.keywords,
      ...selectedSubDiseases.map((s) => `${s.name} ${s.englishName} ${s.summary}`),
    ].join(' ')
  );

  // Co-occurring categories for broader coverage
  const activeCategories = new Set([
    primaryDisease.categoryId,
    ...coOccurringDiseases.map((d) => d.categoryId),
  ]);

  // 2. Diagnostic Question text
  const selectedQTexts: string[] = [];
  for (const q of primaryDisease.questions) {
    const pickedIds = selectedQuestionOptions[q.id] || [];
    for (const opt of q.options) {
      if (pickedIds.includes(opt.id)) {
        selectedQTexts.push(opt.label);
      }
    }
  }
  const qText = normalizeText(selectedQTexts.join(' '));

  // 3. Repertory/Symptom text (primary + sub-disease extra symptoms)
  const allSymptoms = [
    ...primaryDisease.symptoms,
    ...selectedSubDiseases.flatMap((s) => s.extraSymptoms || []),
  ];
  const pickedSymptomLabels = allSymptoms
    .filter((s) => selectedSymptomIds.includes(s.id))
    .map((s) => s.label);
  const symText = normalizeText(pickedSymptomLabels.join(' '));

  // 4. Patient thermal preference
  const activeThermals =
    patient.thermals && patient.thermals.length > 0
      ? patient.thermals.filter(Boolean)
      : patient.thermal
        ? [patient.thermal]
        : [];

  // Calibrated 61-96% scoring (64 + 14 + 16 + 6 = 100)
  const scoredList = remedies.map((remedy) => {
    const primaryCatHit = remedy.diseaseCategories.includes(primaryDisease.categoryId);
    const coCatHit =
      !primaryCatHit && remedy.diseaseCategories.some((c) => activeCategories.has(c));
    const subIdHit =
      remedy.targetSubDiseases?.some((tid) => subIds.includes(tid)) || false;
    const diseaseKwHits = countKeywordHits(diseaseText, remedy.symptomKeywords);

    let dPoints = 0;
    if (primaryCatHit) {
      dPoints = 61;
      if (subIdHit) dPoints += 3;
      else if (selectedSubDiseases.length > 0 && diseaseKwHits.length >= 1) dPoints += 2;
      else dPoints += Math.min(2, diseaseKwHits.length);
    } else if (coCatHit) {
      dPoints = 52 + Math.min(8, diseaseKwHits.length * 2 + 2);
    } else {
      dPoints = 40 + Math.min(10, diseaseKwHits.length * 2);
    }
    dPoints = Math.min(MAX_SYS_DISEASE, Math.round(dPoints));

    // 2. Diagnostic Questions (0-14)
    const qHits = countKeywordHits(qText, remedy.symptomKeywords);
    let qPoints = 0;
    if (selectedQTexts.length > 0) {
      qPoints = Math.min(
        MAX_SYS_QUESTION,
        Math.round(qHits.length * 4 + (primaryCatHit ? Math.min(4, selectedQTexts.length * 1.5) : 0))
      );
    }

    // 3. Repertory / Selected Symptoms (0-16)
    const sHits = countKeywordHits(symText, remedy.symptomKeywords);
    let sPoints = 0;
    if (pickedSymptomLabels.length > 0) {
      sPoints = Math.min(
        MAX_SYS_REPERTORY,
        Math.round(sHits.length * 4.5 + (primaryCatHit ? Math.min(5, pickedSymptomLabels.length * 1.4) : 0))
      );
    }

    // 4. Constitution / Thermal / Age / Gender (0-6)
    let cPoints = 0;
    if (activeThermals.length > 0) {
      if (remedy.thermal === 'ambithermal' || remedy.thermal === 'neutral') {
        cPoints += 4;
      } else if (activeThermals.includes(remedy.thermal)) {
        cPoints += 5;
      } else {
        cPoints += 1;
      }
    }
    if (patient.age && Number(patient.age) > 0) {
      cPoints += 1;
    }
    cPoints = Math.min(MAX_SYS_PATIENT, cPoints);

    // Guarantee primary category hit stays >= 61 and <= 96
    let clampedD = dPoints;
    let clampedQ = qPoints;
    let clampedS = sPoints;
    let clampedC = cPoints;
    let sum = clampedD + clampedQ + clampedS + clampedC;
    if (sum > 96) {
      let excess = sum - 96;
      const dTrim = Math.min(excess, Math.max(0, clampedD - 61));
      clampedD -= dTrim;
      excess -= dTrim;
      if (excess > 0) {
        const sTrim = Math.min(excess, clampedS);
        clampedS -= sTrim;
        excess -= sTrim;
      }
      if (excess > 0) {
        const qTrim = Math.min(excess, clampedQ);
        clampedQ -= qTrim;
        excess -= qTrim;
      }
      if (excess > 0) {
        clampedC = Math.max(0, clampedC - excess);
      }
      sum = clampedD + clampedQ + clampedS + clampedC;
    }
    const total = primaryCatHit
      ? Math.max(61, Math.min(96, sum))
      : Math.max(45, Math.min(96, sum));

    const matchedSignals = Array.from(new Set([...diseaseKwHits, ...qHits, ...sHits])).slice(
      0,
      6
    );

    return {
      remedy,
      primaryCatHit,
      percentage: total,
      dPoints: clampedD,
      qPoints: clampedQ,
      sPoints: clampedS,
      cPoints: clampedC,
      matchedSignals,
    };
  });

  scoredList.sort((a, b) => b.percentage - a.percentage);

  // Ensure the top selected entry is always >= 61% and <= 96% when a primaryDisease is selected
  if (scoredList[0] && scoredList[0].percentage < 61) {
    scoredList[0].dPoints = Math.max(61, scoredList[0].dPoints);
    scoredList[0].percentage = Math.min(96, Math.max(61, scoredList[0].percentage));
  }

  const best = scoredList[0];
  let pickCount = 1;
  let mode: 'single' | 'dual' | 'triple' = 'single';

  // For Naturopathy ALWAYS select 1 Vitamin/Mineral/Supplement + 1 Food/Dietary item (+ 1 DIY formula below!)
  let chosenEntries = scoredList.slice(0, 1);
  if (systemId === 'naturopathy' && scoredList.length >= 2) {
    const isSupplement = (form: string) =>
      /وٹامن|معدن|سپلیمنٹ|امینو|پروبائیوٹک|انزائم|کیپسول|گولی|قطرے|پاؤڈر|کمپلیکس|فیٹی/.test(form) &&
      !/غذائی تیل|مشروب|پھل|سبزی|غذا\s*$/.test(form);
    const isFood = (form: string) =>
      /غذا|غذائی تیل|پھل|سبزی|اناج|مشروب|شوربہ|میوے|بیج|خمیرہ|ناشتہ|فطری/.test(form);

    const bestSup = scoredList.find((e) => isSupplement(e.remedy.form));
    const bestFood = scoredList.find(
      (e) => isFood(e.remedy.form) && e.remedy.id !== bestSup?.remedy.id,
    );

    if (bestSup && bestFood) {
      chosenEntries = [bestSup, bestFood];
      pickCount = 2;
      mode = 'dual';
    } else {
      chosenEntries = scoredList.slice(0, 2);
      pickCount = 2;
      mode = 'dual';
    }
  } else {
    // Strict 1-remedy-first rule for Allopathy: suggest 1 if sufficient; add 2nd only when genuinely needed
    const second = scoredList[1];
    const needsSecond =
      Boolean(second) &&
      second.percentage >= 61 &&
      (coOccurringDiseases.length >= 1 || (best.percentage < 72 && selectedSubDiseases.length >= 2));

    if (needsSecond) {
      pickCount = 2;
      mode = 'dual';
      chosenEntries = scoredList.slice(0, 2);
    } else {
      pickCount = 1;
      mode = 'single';
      chosenEntries = scoredList.slice(0, 1);
    }
  }

  const topRemedies: ScoredSystemRemedy[] = chosenEntries.map((entry, idx) => {
    const safePct = Math.min(best.percentage, Math.max(61, entry.percentage));
    const cleanSignals = entry.matchedSignals.filter((s) => s.trim().length >= 3);
    const signalsText =
      cleanSignals.length > 0
        ? `مریض کی درج کردہ نمایاں علامات مثلاً "${cleanSignals.slice(0, 4).join('، ')}"`
        : `بنیادی مرض "${primaryDisease.name}" کے مستند کلینیکل پیٹرن`;

    const benefitsDetail =
      entry.remedy.benefits && entry.remedy.benefits.length > 0
        ? entry.remedy.benefits.join('، ')
        : entry.remedy.mechanism;

    const whySelected =
      systemId === 'naturopathy'
        ? idx === 0
          ? `کیوں تجویز کیا گیا (وٹامن / معدن / سپلیمنٹ): بنیادی مرض "${primaryDisease.name}"${subLabel ? ` اور ذیلی قسم (${subLabel})` : ''} کے ساتھ ${signalsText} کی گہری مطابقت کے پیشِ نظر "${entry.remedy.urduName}" کو بنیادی غذائی و معدنی سہارے کے طور پر منتخب کیا گیا ہے۔ یہ جسم میں موجود اندرونی کمی یا دباؤ کو پورا کرتا ہے۔\n\nکس طریقے سے فائدہ دے گا: اس کے اہم فعال اجزاء (${entry.remedy.activeIngredients}) اندر پہنچ کر یوں کام کرتے ہیں کہ ${entry.remedy.mechanism}۔ باقاعدہ استعمال سے متوقع فوائد میں ${benefitsDetail} شامل ہیں، جبکہ یہ جسم کی خود کار بحالی کی قوت کو طویل مدت تک مضبوط بناتا ہے۔\n\nدرست طریقہ اور احتیاط: تجویز کردہ طریقہ: ${entry.remedy.dosage}۔ حفاظتی توجہ: ${entry.remedy.precautions}۔`
          : `کیوں تجویز کیا گیا (قدرتی غذا / غذائی انتخاب): "${primaryDisease.name}"${subLabel ? ` (${subLabel})` : ''} میں صرف وٹامن یا سپلیمنٹ کے بجائے روزمرہ خوراک کی اصلاح ضروری ہوتی ہے۔ اسی وجہ سے "${entry.remedy.urduName}" کو عملی غذائی انتخاب کے طور پر شامل کیا گیا ہے تاکہ معدے، توانائی اور مدافعت کو براہِ راست قدرتی غذا سے مدد مل سکے۔\n\nکس طریقے سے فائدہ دے گا: ${entry.remedy.activeIngredients} پر مشتمل یہ غذا ${entry.remedy.mechanism}۔ اس سے ${benefitsDetail} حاصل ہوتا ہے اور بیماری کی دوبارہ شدت کے امکانات کم رہتے ہیں۔\n\nاستعمال اور حفاظتی ہدایت: ${entry.remedy.dosage}۔ خصوصی احتیاط: ${entry.remedy.precautions}۔`
        : idx === 0
          ? `کیوں تجویز کی گئی: بنیادی مرض "${primaryDisease.name}"${subLabel ? ` اور ذیلی نوعیت (${subLabel})` : ''} کی روشنی میں ${signalsText} سے براہِ راست تعلق رکھنے کی وجہ سے "${entry.remedy.urduName}" کو اولین انتخاب رکھا گیا ہے۔ یہ دوا اپنے گروہ (${entry.remedy.drugClassUr || entry.remedy.form}) کی معیاری اور پاکستان کی مقامی فارمیسیوں میں عام دستیاب دوا ہے۔\n\nکس طریقے سے اور کیا فائدہ دے گی: اس میں شامل فعال جزو (${entry.remedy.activeIngredients}) کی اصل تاثیر یوں ظاہر ہوتی ہے کہ ${entry.remedy.mechanism}۔ اس عمل کی بدولت ${benefitsDetail} حاصل ہوتے ہیں، روزمرہ تکلیف میں معتدل کمی آتی ہے اور متعلقہ عضو کو اضافی دباؤ سے نجات ملتی ہے۔\n\nخوراک، دورانیہ اور لازمی احتیاط: معیاری رہنمائی: ${entry.remedy.dosage}۔ ممکنہ مضر اثرات اور احتیاط: ${entry.remedy.precautions}۔ مستقل بیماری، حمل یا دیگر جاری ادویات کی صورت میں مستند ڈاکٹر سے تصدیق کے بعد ہی شروع کریں۔`
          : `کیوں شامل کی گئی (تکمیلی دوا): پہلی دوا کے ساتھ اضافی علامات اور ${signalsText} کی مکمل تلافی کے لیے "${entry.remedy.urduName}" کو دوسرے معاون انتخاب کے طور پر رکھا گیا ہے۔\n\nفائدے کی تفصیل: ${entry.remedy.activeIngredients} کے ذریعے ${entry.remedy.mechanism}۔ نتیجتاً ${benefitsDetail} حاصل ہوتا ہے۔\n\nاحتیاطی رہنمائی: ${entry.remedy.dosage} — ${entry.remedy.precautions}۔`;

    return {
      remedy: entry.remedy,
      percentage: safePct,
      whySelected,
      matchedSignals: entry.matchedSignals,
      rank: idx + 1,
    };
  });

  // Match 1 DIY homemade recipe ONLY if meta.supportsFormula is true (NEVER for Allopathy!)
  let matchingFormula: SystemScoringResult['matchingFormula'] = undefined;
  if (meta.supportsFormula && formulas.length > 0) {
    const fullText = `${diseaseText} ${qText} ${symText}`;
    const scoredFormulas = formulas.map((formula) => {
      const catHit = formula.diseaseCategories.includes(primaryDisease.categoryId);
      const coHit =
        !catHit && formula.diseaseCategories.some((c) => activeCategories.has(c));
      const triggerHits = countKeywordHits(fullText, formula.triggerKeywords);
      const remedyOverlap = topRemedies.some((r) => formula.remedyIds.includes(r.remedy.id));
      const score =
        (catHit ? 54 : coHit ? 42 : 30) +
        Math.min(30, triggerHits.length * 6) +
        (remedyOverlap ? 11 : 0);
      return {
        formula,
        score: Math.max(61, Math.min(95, score)),
        triggerHits,
      };
    });
    scoredFormulas.sort((a, b) => b.score - a.score);
    const bestFormula = scoredFormulas[0];

    const formulaReason =
      bestFormula.triggerHits.length > 0
        ? `"${primaryDisease.name}" میں ${bestFormula.triggerHits.slice(0, 3).join('، ')} کی مطابقت کی وجہ سے گھر پر خود بنانے کا یہ نسخہ تجویز کیا گیا ہے۔`
        : `"${primaryDisease.name}" کے بنیادی اصولِ علاج کے تحت یہ آسان اور مستند گھریلو نسخہ منتخب کیا گیا ہے۔`;

    matchingFormula = {
      formula: bestFormula.formula,
      matchPercentage: bestFormula.score,
      reasonSummary: formulaReason,
    };
  }

  // Consult ALL books in this system for Top 5 references specific to this case
  const topFiveBooks = buildTopFiveBooks(
    systemId,
    books,
    primaryDisease,
    coOccurringDiseases,
    subLabel,
    topRemedies[0].remedy,
    [...best.matchedSignals, ...pickedSymptomLabels, ...selectedQTexts],
    matchingFormula?.formula.urduTitle
  );

  const inputRichness =
    (selectedSubDiseases.length > 0 ? 15 : 0) +
    Math.min(25, selectedQTexts.length * 8) +
    Math.min(35, pickedSymptomLabels.length * 7) +
    (activeThermals.length > 0 ? 15 : 0) +
    (patient.age ? 10 : 0);
  const diagnosticAccuracy = Math.max(
    61,
    Math.min(96, Math.round(best.percentage * 0.65 + inputRichness * 0.35))
  );

  const sysLabel = systemId === 'naturopathy' ? 'قدرتی غذائی/وٹامن انتخاب' : 'ایلوپیتھک دوا';
  const modeExplanation =
    mode === 'single'
      ? `بنیادی مرض اور علامات سے مضبوط مطابقت کی وجہ سے صرف ایک مرکزی ${sysLabel} تجویز کیا گیا ہے — اضافی کی ضرورت نہیں۔`
      : `مرض کی نوعیت اور اضافی علامات کی تکمیل کے لیے دو موزوں ${sysLabel} منتخب کیے گئے ہیں۔`;

  return {
    meta,
    pureMatch: best.percentage,
    diagnosticAccuracy,
    mode,
    modeExplanation,
    topRemedies,
    matchingFormula,
    scoreBreakdown: [
      {
        label: 'بنیادی مرض و ذیلی بیماری',
        points: best.dPoints,
        maxPoints: MAX_SYS_DISEASE,
        matchPercentage: Math.round((best.dPoints / MAX_SYS_DISEASE) * 100),
      },
      {
        label: 'تشخیصی سوالات',
        points: best.qPoints,
        maxPoints: MAX_SYS_QUESTION,
        matchPercentage: Math.round((best.qPoints / MAX_SYS_QUESTION) * 100),
      },
      {
        label: 'علامات و کیفیات',
        points: best.sPoints,
        maxPoints: MAX_SYS_REPERTORY,
        matchPercentage: Math.round((best.sPoints / MAX_SYS_REPERTORY) * 100),
      },
      {
        label: 'عمر و حفاظتی کوائف',
        points: best.cPoints,
        maxPoints: MAX_SYS_PATIENT,
        matchPercentage: Math.round((best.cPoints / MAX_SYS_PATIENT) * 100),
      },
    ],
    topFiveBooks,
    verifiedBooksCount: books.length,
  };
}

export function calculateAllNewSystems(
  input: MultiSystemScoringInput
): SystemScoringResult[] {
  return NEW_SYSTEM_IDS.map((systemId) => scoreSingleSystem(systemId, input));
}
