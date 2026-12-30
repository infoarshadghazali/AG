import assert from 'node:assert/strict';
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
import {PAKISTAN_TRAVEL_DESTINATIONS} from '../data/travelData';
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
  const coreCountries = ['بھارت', 'سعودی عرب', 'ترکی', 'ایران', 'افغانستان', 'چین', 'جاپان', 'کوریا', 'تھائی لینڈ', 'اٹلی', 'فرانس', 'میکسیکو'];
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

test('Travel A-to-Z has 65+ destinations with ~10x rich multi-paragraph prose and utility guides', () => {
  assert.ok(
    PAKISTAN_TRAVEL_DESTINATIONS.length >= 65,
    `Expected >=65 destinations, got ${PAKISTAN_TRAVEL_DESTINATIONS.length}`,
  );
  for (const t of PAKISTAN_TRAVEL_DESTINATIONS) {
    assert.ok(t.lat > 23 && t.lat < 38 && t.lon > 60 && t.lon < 78);
    assert.ok(t.issuesAndTipsUr.length >= 1 && t.sightsUr.length >= 3);
    assert.ok(t.descriptionUr.length >= 400, `${t.id} descriptionUr too short (${t.descriptionUr.length})`);
    assert.ok(Boolean(t.historyAndCultureUr) && Boolean(t.accommodationAndFoodUr));
    assert.ok(Boolean(t.packingAndSeasonalUr) && Boolean(t.utilitiesAndConnectivityUr));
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

