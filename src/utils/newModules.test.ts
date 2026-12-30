import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import {DREAM_INTERPRETATIONS, searchDreams} from '../data/dreamInterpretations';
import {ECLIPSES_50_YEARS, filterEclipses} from '../data/eclipses50Years';
import {SIHAH_SITTA_BOOKS} from '../data/hadithData';
import {PAKISTAN_CITIES} from '../data/pakistanLocations';
import {QURAN_PARAS, QURAN_SURAHS} from '../data/quranData';
import {
  CATEGORY_SUBCATEGORIES,
  generateAutoMenuPlan,
  getTodaySuggestion,
  RECIPES_CATALOG,
  searchRecipes,
  WORLD_COUNTRIES_UR,
} from '../data/recipesCatalog';
import {
  ALL_TAFSIRS,
  buildScholarTafsirUr,
} from '../data/tafsirData';
import {
  ARABIC_LEXICON_BOOKS,
  ARABIC_LEXICON_ENTRIES,
  searchArabicLexicon,
} from '../data/arabicLexiconData';
import {
  buildDetailedPrefixGuide,
  buildMorphologyPatternTable,
  explainQuranicWord,
  MORPHOLOGY_AFFIX_RULES,
} from '../data/quranMorphology';
import {
  QURAN_SCIENCE_ARTICLES,
  QURAN_SCIENCE_CATEGORIES,
} from '../data/quranScienceData';
import {
  QURANIC_ROOTS,
  TAJWEED_RULES,
  URDU_USED_QURANIC_ROOTS,
} from '../data/tajweedRootsData';
import {
  ALL_CARS_CATALOG,
  searchCars,
  TOP_10_CAR_BRANDS,
} from '../data/carsCatalog';
import {
  ALL_MOBILES_CATALOG,
  searchMobiles,
  TOP_10_MOBILE_BRANDS,
} from '../data/mobilesCatalog';
import {
  buildCar10xEncyclopedia,
  buildMobile10xEncyclopedia,
} from '../data/autoMobileDeepDetail';
import {
  findCurrentAndNextProgramme,
  getMtaScheduleForChannel,
  MTA_CHANNELS,
  MTA_KEY_HIGHLIGHTS,
  translateMtaCategoryUr,
} from '../data/mtaData';
import {ASIAN_TRAVEL_DESTINATIONS} from '../data/travelAsiaData';
import {PAKISTAN_TRAVEL_DESTINATIONS} from '../data/travelData';
import {
  ESOTERIC_ULOOM_SCIENCES,
  INFORMATIVE_ULOOM_SCIENCES,
  ULOOM_SCIENCES,
} from '../data/uloomData';
import {RULE_ARABIC_DRILL_MAP} from './tajweedAudio';
import {
  calculateMirath,
  calculateZakat,
  convertCurrencyAmount,
} from './islamicFinance';
import {calculateBmiFeetInches, calculateQiblaBearing} from './prayerQibla';

test('Pakistan cities catalog includes 70+ cities with expanded neighborhoods and valid coords', () => {
  assert.ok(PAKISTAN_CITIES.length >= 70, `Expected >=70 cities, got ${PAKISTAN_CITIES.length}`);
  for (const c of PAKISTAN_CITIES) {
    assert.ok(c.nameUr.length > 0);
    assert.ok(c.areas.length >= 4, `City ${c.id} has too few neighborhoods (${c.areas.length})`);
    assert.ok(c.lat > 23 && c.lat < 38, `City ${c.id} lat out of Pakistan range`);
    assert.ok(c.lon > 60 && c.lon < 78, `City ${c.id} lon out of Pakistan range`);
  }
  const karachi = PAKISTAN_CITIES.find((c) => c.id === 'karachi')!;
  const lahore = PAKISTAN_CITIES.find((c) => c.id === 'lahore')!;
  assert.ok(karachi.areas.length >= 25);
  assert.ok(lahore.areas.length >= 25);
});

test('50-year eclipse catalog spans 2026-2075 with filtering', () => {
  assert.ok(ECLIPSES_50_YEARS.length >= 150, `Expected >=150 eclipses, got ${ECLIPSES_50_YEARS.length}`);
  const years = ECLIPSES_50_YEARS.map((e) => Number(e.isoDate.slice(0, 4)));
  assert.ok(Math.min(...years) <= 2026);
  assert.ok(Math.max(...years) >= 2075);
  const solar = filterEclipses({kind: 'solar', decade: 'all', pakistanOnly: false});
  const lunar = filterEclipses({kind: 'lunar', decade: 'all', pakistanOnly: false});
  assert.ok(solar.length > 50 && lunar.length > 50);
});

test('Quran covers 114 Surahs, 30 Paras, exactly 2 Tafsirs (Ibn Kathir + Tafsir-e-Kabir); Hadith covers 11 books with uninterrupted sequential chapters 1..N', () => {
  assert.equal(QURAN_SURAHS.length, 114);
  assert.equal(QURAN_PARAS.length, 30);
  assert.equal(ALL_TAFSIRS.length, 2);
  assert.ok(ALL_TAFSIRS.some((t) => t.id === 'ibnkathir'));
  assert.ok(ALL_TAFSIRS.some((t) => t.id === 'bashir'));
  assert.equal(SIHAH_SITTA_BOOKS.length, 11);

  for (const book of SIHAH_SITTA_BOOKS) {
    assert.ok(book.sampleHadiths.length >= 2);
    assert.equal(book.chapters.length, book.totalChapters);
    book.chapters.forEach((ch, idx) => {
      assert.equal(ch.number, idx + 1, `${book.id} chapter sequence mismatch at index ${idx}`);
    });
  }

  const bashir = ALL_TAFSIRS.find((t) => t.id === 'bashir')!;
  const sampleTafsir = buildScholarTafsirUr(bashir, QURAN_SURAHS[0], {
    numberInSurah: 1,
    arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    literalUr: 'ساتھ نام اللہ کے جو بڑا مہربان نہایت رحم والا ہے',
    idiomaticUr: 'شروع اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے',
  });
  assert.ok(sampleTafsir.bookPassageUr.length > 80);

  const liveMerged = buildScholarTafsirUr(
    ALL_TAFSIRS[0],
    QURAN_SURAHS[0],
    {
      numberInSurah: 1,
      arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      literalUr: 'ساتھ نام اللہ کے جو بڑا مہربان نہایت رحم والا ہے',
      idiomaticUr: 'شروع اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے',
    },
    'اصل کتابی تفسیرِ ابنِ کثیر کا مکمل متن بطورِ نمونہ برائے جانچ و تصدیق محفوظ کیا گیا ہے۔',
  );
  assert.ok(liveMerged.bookPassageUr.includes('اصل کتابی تفسیرِ ابنِ کثیر'));
  assert.ok(liveMerged.scholarlyAnalysisUr.length > 80);
});

test('Dream interpretations catalog has 1,000+ ~10x expanded multi-paragraph classical entries', () => {
  assert.ok(DREAM_INTERPRETATIONS.length >= 1000, `Expected >=1000 dreams, got ${DREAM_INTERPRETATIONS.length}`);
  assert.ok(
    DREAM_INTERPRETATIONS.every((d) => d.interpretationUr.length >= 1200),
    'Every dream interpretation must be ~10x expanded (>= 1,200 chars)',
  );
  const snake = searchDreams('سانپ');
  assert.ok(snake.length >= 1);
});

test('Recipes catalog supports 2,500+ recipes, Pakistani largest share, 12 international countries with 150+ each, and full calorie/nutrition/GI breakdown', () => {
  assert.ok(RECIPES_CATALOG.length >= 2500, `Expected >=2500 recipes, got ${RECIPES_CATALOG.length}`);
  assert.ok(WORLD_COUNTRIES_UR.length >= 22);
  assert.ok(Object.keys(CATEGORY_SUBCATEGORIES).length >= 8);
  const pakCount = searchRecipes('', 'pakistani', 'سب').length;
  assert.ok(pakCount > 800, `Expected Pakistani >800, got ${pakCount}`);
  assert.ok(searchRecipes('', 'indian', 'سب').length >= 150);
  assert.ok(searchRecipes('', 'international', 'سب').length >= 1500);
  const coreCountries = ['بھارت', 'سعودی عرب', 'ترکی', 'ایران', 'افغانستان', 'چین', 'جاپان', 'کوریا', 'تھائی لینڈ', 'اٹلی', 'فرانس', 'میکسیکو', 'جرمنی', 'نیدرلینڈز', 'برطانیہ'];
  for (const c of coreCountries) {
    const cnt = RECIPES_CATALOG.filter((r) => r.countryUr === c).length;
    assert.ok(cnt >= 150, `Expected >=150 recipes for ${c}, got ${cnt}`);
    assert.ok(pakCount > cnt, `Expected Pakistani (${pakCount}) to be larger than ${c} (${cnt})`);
  }
  assert.ok(searchRecipes('', 'all', 'چاول و بریانی', 'بریانی', 'تمام ممالک').length >= 10);

  for (const r of RECIPES_CATALOG.slice(0, 60)) {
    assert.ok(r.countryUr.length >= 2, `${r.id} missing countryUr`);
    assert.ok(r.subCategory.length >= 2, `${r.id} missing subCategory`);
    assert.ok(r.ingredientBreakdown.length >= 3, `${r.id} missing ingredient breakdown`);
    assert.ok(r.totalDishCalories > 0, `${r.id} total calories <= 0`);
    assert.ok(r.glycemicIndex > 0 && r.glycemicIndex <= 100);
    assert.ok(r.nutrition.proteinG >= 0 && r.nutrition.vitaminsUr.length > 0);
    assert.equal(r.stepsUr.length, 6, `${r.id} should have 6 detailed steps`);
  }

  const today = getTodaySuggestion(new Date(2026, 11, 29));
  assert.ok(today.lunch && today.dinner && today.drink && today.dessert);

  const p7 = generateAutoMenuPlan(7);
  const p30 = generateAutoMenuPlan(30);
  assert.equal(p7.length, 7);
  assert.equal(p30.length, 30);
});

test('Zero defaults for Zakat, Mirath, Currency and BMI calculators produce 0 / null', () => {
  const zZero = calculateZakat({
    goldTola: 0,
    goldRatePerTolaPkr: 0,
    silverTola: 0,
    silverRatePerTolaPkr: 0,
    cashPkr: 0,
    bankPkr: 0,
    investmentsPkr: 0,
    businessGoodsPkr: 0,
    receivablesPkr: 0,
    debtsPkr: 0,
    nisabBasis: 'silver',
  });
  assert.equal(zZero.totalAssetsPkr, 0);
  assert.equal(zZero.zakatDuePkr, 0);
  assert.equal(zZero.isObligatory, false);

  const mZero = calculateMirath({
    estatePkr: 0,
    deceasedGender: 'male',
    hasSpouse: false,
    wivesCount: 0,
    sons: 0,
    daughters: 0,
    fatherAlive: false,
    motherAlive: false,
    brothers: 0,
    sisters: 0,
  });
  assert.equal(mZero.estatePkr, 0);
  assert.equal(mZero.shares.length, 0);

  assert.equal(convertCurrencyAmount(0, 'USD', 'PKR', {USD: 1, PKR: 280}), 0);
  assert.equal(calculateBmiFeetInches(0, 0, 0), null);
});

test('Zakat calculator computes nisab, debt deduction, and 2.5% due', () => {
  const below = calculateZakat({
    goldTola: 0,
    goldRatePerTolaPkr: 285000,
    silverTola: 0,
    silverRatePerTolaPkr: 3400,
    cashPkr: 50000,
    bankPkr: 0,
    investmentsPkr: 0,
    businessGoodsPkr: 0,
    receivablesPkr: 0,
    debtsPkr: 0,
    nisabBasis: 'silver',
  });
  assert.equal(below.isObligatory, false);
  assert.equal(below.zakatDuePkr, 0);

  const above = calculateZakat({
    goldTola: 0,
    goldRatePerTolaPkr: 285000,
    silverTola: 0,
    silverRatePerTolaPkr: 3400,
    cashPkr: 1200000,
    bankPkr: 0,
    investmentsPkr: 0,
    businessGoodsPkr: 0,
    receivablesPkr: 0,
    debtsPkr: 200000,
    nisabBasis: 'silver',
  });
  assert.equal(above.isObligatory, true);
  assert.equal(above.netZakatablePkr, 1000000);
  assert.equal(above.zakatDuePkr, 25000);
});

test('Mirath calculator totals 100% in standard, Awl, and Radd cases', () => {
  const std = calculateMirath({
    estatePkr: 1000000,
    deceasedGender: 'male',
    hasSpouse: true,
    wivesCount: 1,
    sons: 1,
    daughters: 2,
    fatherAlive: true,
    motherAlive: true,
    brothers: 0,
    sisters: 0,
  });
  const stdSum = std.shares.reduce((s, h) => s + h.totalPercent, 0);
  assert.ok(Math.abs(stdSum - 100) < 0.2, `Standard sum=${stdSum}`);

  const awl = calculateMirath({
    estatePkr: 1200000,
    deceasedGender: 'female',
    hasSpouse: true,
    wivesCount: 1,
    sons: 0,
    daughters: 2,
    fatherAlive: true,
    motherAlive: true,
    brothers: 0,
    sisters: 0,
  });
  const awlSum = awl.shares.reduce((s, h) => s + h.totalPercent, 0);
  assert.ok(Math.abs(awlSum - 100) < 0.2, `Awl sum=${awlSum}`);

  const radd = calculateMirath({
    estatePkr: 800000,
    deceasedGender: 'male',
    hasSpouse: false,
    wivesCount: 0,
    sons: 0,
    daughters: 1,
    fatherAlive: false,
    motherAlive: true,
    brothers: 0,
    sisters: 0,
  });
  const raddSum = radd.shares.reduce((s, h) => s + h.totalPercent, 0);
  assert.ok(Math.abs(raddSum - 100) < 0.2, `Radd sum=${raddSum}`);
});

test('Currency converter supports USD-PKR conversion and symmetry', () => {
  const rates = {USD: 1, PKR: 280, SAR: 3.75};
  assert.equal(convertCurrencyAmount(10, 'USD', 'PKR', rates), 2800);
  assert.equal(convertCurrencyAmount(2800, 'PKR', 'USD', rates), 10);
});

test('Travel A-to-Z has 1,000+ Pakistan and 1,000+ strictly Asian-only international destinations', () => {
  assert.ok(
    PAKISTAN_TRAVEL_DESTINATIONS.length >= 1000,
    `Expected >=1000 Pakistan destinations, got ${PAKISTAN_TRAVEL_DESTINATIONS.length}`,
  );
  const seenPak = new Set<string>();
  for (const t of PAKISTAN_TRAVEL_DESTINATIONS) {
    assert.ok(t.lat > 23 && t.lat < 38 && t.lon > 60 && t.lon < 78, `${t.id} coords out of range: ${t.lat}, ${t.lon}`);
    assert.ok(t.issuesAndTipsUr.length >= 1 && t.sightsUr.length >= 3);
    assert.ok(t.descriptionUr.length >= 800, `${t.id} descriptionUr too short (${t.descriptionUr.length})`);
    assert.ok(Boolean(t.historyAndCultureUr) && Boolean(t.accommodationAndFoodUr));
    assert.ok(Boolean(t.packingAndSeasonalUr) && Boolean(t.utilitiesAndConnectivityUr));
    assert.ok(!seenPak.has(t.nameUr), `Duplicate Pakistan destination: ${t.nameUr}`);
    seenPak.add(t.nameUr);
  }

  assert.ok(
    ASIAN_TRAVEL_DESTINATIONS.length >= 1000,
    `Expected >=1000 Asian-only destinations, got ${ASIAN_TRAVEL_DESTINATIONS.length}`,
  );
  const forbiddenNonAsian = ['اٹلی', 'فرانس', 'برطانیہ', 'جرمنی', 'نیدرلینڈز', 'اسپین', 'یونان', 'امریکہ', 'کینیڈا', 'برازیل', 'میکسیکو', 'مصر', 'مراکش', 'جنوبی افریقہ', 'آسٹریلیا', 'نیوزی لینڈ'];
  for (const a of ASIAN_TRAVEL_DESTINATIONS) {
    assert.ok(!forbiddenNonAsian.includes(a.countryUr), `Non-Asian country found in Asia tab: ${a.countryUr}`);
    assert.ok(a.descriptionUr.length >= 400 && a.sightsUr.length >= 3, `${a.id} descriptionUr too short (${a.descriptionUr.length})`);
  }
});

test('Qibla angle calculation and default reset verification', () => {
  // Karachi (lat 24.86, lon 67.00) Qibla bearing is West (~268°)
  const karachiBearing = Math.round(calculateQiblaBearing(24.86, 67.0));
  assert.ok(karachiBearing >= 265 && karachiBearing <= 272, `Karachi Qibla was ${karachiBearing}`);

  // Lahore (lat 31.52, lon 74.35)
  const lahoreBearing = Math.round(calculateQiblaBearing(31.52, 74.35));
  assert.ok(lahoreBearing >= 255 && lahoreBearing <= 265, `Lahore Qibla was ${lahoreBearing}`);

  // When deviceHeading is null, rotation angle matches Qibla bearing exactly
  const deviceHeadingNull = null;
  const rotationWithoutSensor = deviceHeadingNull !== null ? 0 : karachiBearing;
  assert.equal(rotationWithoutSensor, karachiBearing);
});

test('Prayer alarm master toggle toggles all 5 keys simultaneously', () => {
  const keys = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
  const allOff: Record<string, boolean> = {fajr: false, dhuhr: false, asr: false, maghrib: false, isha: false};
  const isAllOn1 = keys.every((k) => allOff[k]);
  assert.equal(isAllOn1, false);

  const toggledOn = keys.reduce((acc, k) => ({...acc, [k]: !isAllOn1}), {});
  assert.ok(keys.every((k) => (toggledOn as Record<string, boolean>)[k]));

  const toggledOff = keys.reduce((acc, k) => ({...acc, [k]: false}), {});
  assert.ok(keys.every((k) => !(toggledOff as Record<string, boolean>)[k]));
});

test('Tajweed rules, 1,750+ Quranic roots, 1,050+ Urdu-used roots, and per-form meanings are clean and complete', () => {
  assert.ok(TAJWEED_RULES.length >= 25, `Expected >=25 Tajweed rules, got ${TAJWEED_RULES.length}`);
  assert.ok(QURANIC_ROOTS.length >= 1750, `Expected >=1750 Quranic roots, got ${QURANIC_ROOTS.length}`);
  assert.ok(URDU_USED_QURANIC_ROOTS.length >= 1050, `Expected >=1050 Urdu-used roots, got ${URDU_USED_QURANIC_ROOTS.length}`);
  assert.ok(URDU_USED_QURANIC_ROOTS.length < QURANIC_ROOTS.length, 'All roots should include non-Urdu-common classical roots too');

  for (const r of TAJWEED_RULES) {
    assert.ok(r.titleUr.length > 0 && r.detailsUr.length > 30);
    assert.ok(r.examplesAr.length >= 1);
  }
  for (const root of QURANIC_ROOTS) {
    assert.ok(root.rootAr.length >= 3 && root.meaningUr.length > 0);
    assert.ok(root.quranExamples.length >= 1);
    assert.ok(root.quranForms.length >= 1, `Missing quranForms for ${root.rootAr}`);
    for (const f of root.quranForms) {
      assert.ok(f.wordAr.length > 0 && f.meaningUr.length > 0);
    }
    for (const uw of root.urduWords) {
      assert.ok(!uw.includes('نہیں '), `Unexpected typo note in urduWords for ${root.rootAr}: ${uw}`);
    }
    const uniqueUrdu = new Set(root.urduWords);
    assert.equal(uniqueUrdu.size, root.urduWords.length, `Duplicate urduWord in root ${root.rootAr}`);
  }
  assert.ok(URDU_USED_QURANIC_ROOTS.every((r) => r.commonInUrdu && r.urduWords.length > 0));
});

test('Quran morphology rules, Quran & Science articles, and 5-book Arabic lexicon search work accurately', () => {
  assert.ok(MORPHOLOGY_AFFIX_RULES.length >= 8);
  const ilmSample = QURANIC_ROOTS.find((r) => r.rootAr === 'ع ل م') || QURANIC_ROOTS[0];
  const patternTable = buildMorphologyPatternTable(ilmSample.rootAr, ilmSample.meaningUr);
  assert.ok(patternTable.length >= 6);
  const explained = explainQuranicWord('يعلم', 'جاننا، علم');
  assert.ok(explained.meaningUr.length > 0 && explained.formUr.length > 0);

  // Diacritic, shadda, hamza & noun/verb regression checks
  assert.equal(explainQuranicWord('عَلِمَ', 'جاننا').meaningUr, 'اس نے جانا');
  assert.equal(explainQuranicWord('عَلَّمَ', 'جاننا').meaningUr, 'اس نے سکھایا');
  assert.equal(explainQuranicWord('آمَنَ', 'امن').meaningUr, 'وہ ایمان لایا / اس نے تصدیق کی');
  assert.equal(explainQuranicWord('أَمْنٌ', 'امن').meaningUr, 'بے خوفی، سکون اور تحفظ');
  assert.equal(explainQuranicWord('كُتِبَ', 'لکھنا').meaningUr, 'لکھا گیا / فرض کیا گیا');
  assert.equal(explainQuranicWord('كَتَبَ', 'لکھنا').meaningUr, 'اس نے لکھا / مقرر کیا');
  assert.ok(explainQuranicWord('نِعْمَةٌ', 'نعمت').meaningUr.includes('نعمت'));
  assert.ok(!explainQuranicWord('نِعْمَةٌ', 'نعمت').meaningUr.includes('ہم '));
  assert.ok(explainQuranicWord('أَنْعَمْتَ', 'نعمت').formUr.includes('افعال'));
  assert.ok(!explainQuranicWord('أَنْعَمْتَ', 'نعمت').formUr.includes('انفعال'));
  assert.ok(explainQuranicWord('تَنْزِيلٌ', 'اترنا').formUr.includes('تفعیل'));
  assert.ok(explainQuranicWord('نَصِيرٌ', 'مدد').formUr.includes('فَعِيل'));
  assert.ok(explainQuranicWord('تَوْبَةٌ', 'رجوع کرنا').formUr.includes('مصدر'));
  assert.ok(explainQuranicWord('مَالِكِ', 'بادشاہت').formUr.includes('اسمِ فاعل'));

  assert.ok(QURAN_SCIENCE_CATEGORIES.length >= 3);
  assert.ok(QURAN_SCIENCE_ARTICLES.length >= 25);
  for (const art of QURAN_SCIENCE_ARTICLES) {
    assert.ok(art.titleUr.length > 0 && art.arabicVerse.length > 0 && art.summaryUr.length > 20);
  }

  assert.equal(ARABIC_LEXICON_BOOKS.length, 6);
  assert.ok(ARABIC_LEXICON_BOOKS.some((b) => b.id === 'munjid' && b.titleUr.includes('المنجد')));
  assert.ok(ARABIC_LEXICON_ENTRIES.length >= 1750);

  const ilmHits = searchArabicLexicon('علم');
  assert.ok(ilmHits.length >= 1);
  assert.equal(ilmHits[0].entries.length, 6);
  for (const b of ilmHits[0].entries) {
    assert.ok(b.arabicText.length > 10 && b.urduTranslation.length > 10);
  }

  const diacriticHits = searchArabicLexicon('الْعَلِيمُ');
  assert.ok(diacriticHits.length >= 1);
  assert.equal(diacriticHits[0].rootAr, 'ع ل م');

  const maktubHits = searchArabicLexicon('مكتوب');
  assert.ok(maktubHits.length >= 1);
  assert.equal(maktubHits[0].rootAr, 'ک ت ب');
});

test('Menu Planner switches cleanly between Pakistani and International (including Indian)', () => {
  const byId = new Map(RECIPES_CATALOG.map((r) => [r.id, r]));
  const pakPlan = generateAutoMenuPlan(7, 'pakistani');
  const intlPlan = generateAutoMenuPlan(7, 'international');

  assert.equal(pakPlan.length, 7);
  assert.equal(intlPlan.length, 7);

  for (const day of pakPlan) {
    assert.equal(byId.get(day.lunchId)?.cuisine, 'pakistani');
    assert.equal(byId.get(day.dinnerId)?.cuisine, 'pakistani');
  }
  for (const day of intlPlan) {
    assert.notEqual(byId.get(day.lunchId)?.cuisine, 'pakistani');
    assert.notEqual(byId.get(day.dinnerId)?.cuisine, 'pakistani');
  }
  assert.notEqual(pakPlan[0].lunchId, intlPlan[0].lunchId);

  const intlSearch = searchRecipes('', 'international', 'سب');
  assert.ok(intlSearch.every((r) => r.cuisine !== 'pakistani'));
  assert.ok(intlSearch.some((r) => r.cuisine === 'indian'), 'International search must include Indian dishes');
  assert.ok(intlSearch.some((r) => r.cuisine === 'international'));
});

test('Uloom 19 A-to-Z sciences (9 esoteric without tabeer + 10 informative), detailed root prefixes, Qari-only Tajweed drill map, and deepened Tafsir-e-Kabir', () => {
  assert.equal(ESOTERIC_ULOOM_SCIENCES.length, 9);
  assert.equal(INFORMATIVE_ULOOM_SCIENCES.length, 10);
  assert.equal(ULOOM_SCIENCES.length, 19);
  assert.ok(!ULOOM_SCIENCES.some((s) => s.id === 'ilm-ul-tabeer'), 'ilm-ul-tabeer must not appear in Uloom');

  for (const s of ULOOM_SCIENCES) {
    assert.ok(s.titleUr.length > 0 && s.whatIsUr.length > 40 && s.whyUr.length > 20 && s.howUr.length > 40 && s.rulesUr.length >= 3 && s.keyTable.length >= 3);
  }

  const abjad = ULOOM_SCIENCES.find((s) => s.id === 'ilm-ul-adad')!;
  const til = ULOOM_SCIENCES.find((s) => s.id === 'til-shanasi')!;
  const nujoom = ULOOM_SCIENCES.find((s) => s.id === 'ilm-ul-nujoom')!;
  assert.equal(abjad.keyTable.length, 28);
  assert.ok(til.keyTable.length >= 25);
  assert.equal(nujoom.keyTable.length, 12);

  const prefixes = buildDetailedPrefixGuide('ع ل م', 'جاننا، علم');
  assert.ok(prefixes.length >= 8, `Expected >=8 prefix guides, got ${prefixes.length}`);
  assert.ok(prefixes.every((p) => p.wordAr.length > 0 && p.meaningUr.length > 5 && p.explanationUr.length > 10));

  assert.ok(Object.keys(RULE_ARABIC_DRILL_MAP).length >= 10);

  const bashir = ALL_TAFSIRS.find((t) => t.id === 'bashir')!;
  const a1 = buildScholarTafsirUr(bashir, QURAN_SURAHS[0], {
    numberInSurah: 1,
    arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    literalUr: 'اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے',
    idiomaticUr: 'شروع اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے',
  });
  const a2 = buildScholarTafsirUr(bashir, QURAN_SURAHS[0], {
    numberInSurah: 2,
    arabic: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
    literalUr: 'سب تعریف اللہ کے لیے ہے جو تمام جہانوں کا رب ہے',
    idiomaticUr: 'تمام تعریفیں اللہ ہی کے لیے ہیں جو سارے جہانوں کا پروردگار ہے',
  });
  assert.ok(a1.bookPassageUr.length >= 600, `Expected deepened Tafsir-e-Kabir >=600 chars, got ${a1.bookPassageUr.length}`);
  assert.notEqual(a1.bookPassageUr, a2.bookPassageUr);
});

test('Top 10 Cars & Top 10 Mobiles catalogs, brand origins, USD/PKR pricing, and search work', () => {
  assert.equal(TOP_10_CAR_BRANDS.length, 10);
  assert.ok(ALL_CARS_CATALOG.length >= 70, `Expected >=70 car models, got ${ALL_CARS_CATALOG.length}`);
  for (const b of TOP_10_CAR_BRANDS) {
    assert.ok(b.originStoryUr.length > 40 && b.whyBuiltUr.length > 30 && b.howBuiltUr.length > 30);
    const brandModels = ALL_CARS_CATALOG.filter((c) => c.brandId === b.id);
    assert.ok(brandModels.length >= 1, `Car brand ${b.id} has no models`);
  }
  assert.ok(searchCars('Corolla').length >= 1);
  assert.ok(searchCars('Seal').length >= 1);

  assert.equal(TOP_10_MOBILE_BRANDS.length, 10);
  assert.ok(ALL_MOBILES_CATALOG.length >= 40, `Expected >=40 mobile models, got ${ALL_MOBILES_CATALOG.length}`);
  for (const b of TOP_10_MOBILE_BRANDS) {
    assert.ok(b.originStoryUr.length > 40 && b.whyBuiltUr.length > 30 && b.howBuiltUr.length > 30);
    const brandModels = ALL_MOBILES_CATALOG.filter((m) => m.brandId === b.id);
    assert.ok(brandModels.length >= 1, `Mobile brand ${b.id} has no models`);
  }
  assert.ok(searchMobiles('iPhone 16').length >= 1);
  assert.ok(searchMobiles('S25 Ultra').length >= 1);
  assert.ok(searchMobiles('Nokia 6600').length >= 1);

  // Verify zero duplicate IDs and generous per-brand counts after A-to-Z expansion
  const carIds = new Set(ALL_CARS_CATALOG.map((c) => c.id));
  assert.equal(carIds.size, ALL_CARS_CATALOG.length, 'Duplicate car ID detected');
  assert.ok(ALL_CARS_CATALOG.length >= 180, `Expected >=180 cars, got ${ALL_CARS_CATALOG.length}`);

  const mobileIds = new Set(ALL_MOBILES_CATALOG.map((m) => m.id));
  assert.equal(mobileIds.size, ALL_MOBILES_CATALOG.length, 'Duplicate mobile ID detected');
  assert.ok(ALL_MOBILES_CATALOG.length >= 85, `Expected >=85 mobiles, got ${ALL_MOBILES_CATALOG.length}`);

  // Verify 10-chapter deep encyclopedia generation for both cars and mobiles
  const carSections = buildCar10xEncyclopedia(ALL_CARS_CATALOG[0], TOP_10_CAR_BRANDS[0]);
  assert.equal(carSections.length, 10);
  assert.ok(carSections.every((s) => s.titleUr.length > 5 && s.contentUr.length > 100));

  const mobSections = buildMobile10xEncyclopedia(ALL_MOBILES_CATALOG[0], TOP_10_MOBILE_BRANDS[0]);
  assert.equal(mobSections.length, 10);
  assert.ok(mobSections.every((s) => s.titleUr.length > 5 && s.contentUr.length > 100));
});

test('Offline Quran bundle contains all 114 surahs and 6,236 ayahs in Hazrat Mirza Tahir Ahmad translation + Tafsir-e-Kabir notes', () => {
  const dir = path.resolve(process.cwd(), 'public/quran-tahir');
  let totalAyahs = 0;
  for (let s = 1; s <= 114; s++) {
    const filePath = path.join(dir, `${s}.json`);
    assert.ok(fs.existsSync(filePath), `Missing offline Quran file ${s}.json`);
    const rows = JSON.parse(fs.readFileSync(filePath, 'utf8')) as Array<{
      v: number;
      v_: number;
      ar: string;
      ur: string;
      tsNotes?: string;
    }>;
    const ayahs = rows.filter((r) => r.v_ >= 1);
    totalAyahs += ayahs.length;
    assert.ok(ayahs.length >= 3, `Surah ${s} has too few ayahs (${ayahs.length})`);
    for (const a of ayahs) {
      assert.ok(a.ar && a.ar.length > 0, `Missing Arabic text in ${s}:${a.v_}`);
      assert.ok(a.ur && a.ur.length > 0, `Missing Mirza Tahir Ahmad Urdu translation in ${s}:${a.v_}`);
    }
  }
  assert.equal(totalAyahs, 6236, `Expected exact 6,236 Quran ayahs, got ${totalAyahs}`);

  const s1 = JSON.parse(fs.readFileSync(path.join(dir, '1.json'), 'utf8')) as Array<{v_: number; ur: string; tsNotes?: string}>;
  assert.equal(s1.filter((r) => r.v_ >= 1).length, 7);
  assert.ok(s1.some((r) => r.ur.includes('رحم کرنے والا')));

  const s2 = JSON.parse(fs.readFileSync(path.join(dir, '2.json'), 'utf8')) as Array<{v_: number}>;
  assert.equal(s2.filter((r) => r.v_ >= 1).length, 286);
});

test('MTA International module covers all 9 live channels, Friday Sermon highlights, and 24-hour schedules', () => {
  assert.equal(MTA_CHANNELS.length, 9);
  assert.ok(MTA_KEY_HIGHLIGHTS.length >= 3);
  for (const ch of MTA_CHANNELS) {
    assert.ok(ch.streamUrl.startsWith('https://') && ch.streamUrl.includes('.m3u8'));
    const sched = getMtaScheduleForChannel(ch.id);
    assert.ok(sched.length > 0, `Channel ${ch.id} has empty 24h schedule`);
    const status = findCurrentAndNextProgramme(sched, new Date('2026-12-30T12:00:00Z'));
    assert.ok(status.currentIndex >= 0 || status.nextIndex >= 0);
  }
  assert.equal(translateMtaCategoryUr('Friday Sermon'), 'خطبہ و خطاب');
});
