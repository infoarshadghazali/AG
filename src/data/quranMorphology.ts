/**
 * Arabic/Quranic Root Morphology (علمِ صرف و اوزان)
 * Explains how prefixes (ا/أ، ی، ن، ت، م، استـ، انـ) and patterns transform a 3-letter root meaning.
 */

export interface MorphologyAffixRule {
  id: string;
  markerUr: string;
  positionUr: 'مادے سے پہلے (سابقہ)' | 'مادے کے درمیان / وزن' | 'مادے کے بعد (لاحقہ)';
  patternAr: string;
  meaningShiftUr: string;
  detailUr: string;
  examples: Array<{
    rootAr: string;
    wordAr: string;
    meaningUr: string;
  }>;
}

export interface RootDerivedForm {
  wordAr: string;
  meaningUr: string;
  formUr: string;
}

export const MORPHOLOGY_AFFIX_RULES: MorphologyAffixRule[] = [
  {
    id: 'aff_alif_verb',
    markerUr: 'الف / ہمزہ (أ / ا)',
    positionUr: 'مادے سے پہلے (سابقہ)',
    patternAr: 'أَفْعَلُ / أَفْعَلَ',
    meaningShiftUr: 'متکلم («میں») یا متعدی / کروانے کا مفہوم (بابِ افعال)',
    detailUr:
      'اگر فعلِ مضارع کے شروع میں «أَ» آئے تو مطلب «میں» ہوتا ہے (جیسے: أَعْلَمُ = میں جانتا ہوں)۔ اگر مادے پر بابِ افعال (أَفْعَلَ) بنے تو یہ عموماً کسی دوسرے میں وہ کام پیدا کرنے یا کروانے کا معنی دیتا ہے (جیسے: أَنْزَلَ = اس نے اتارا، أَخْرَجَ = اس نے نکالا، أَعْلَمَ = اس نے خبر دی)۔ اسم میں «أَفْعَلُ» سب سے زیادہ / بہتر کا معنی بھی دیتا ہے (أَكْبَرُ = سب سے بڑا، أَرْحَمُ = سب سے زیادہ رحم والا)۔',
    examples: [
      {rootAr: 'ع ل م', wordAr: 'أَعْلَمُ', meaningUr: 'میں جانتا ہوں / سب سے زیادہ جاننے والا'},
      {rootAr: 'ن ز ل', wordAr: 'أَنْزَلَ', meaningUr: 'اس نے (خود) اتارا'},
      {rootAr: 'ر ح م', wordAr: 'أَرْحَمُ', meaningUr: 'سب سے زیادہ رحم کرنے والا'},
      {rootAr: 'ک ب ر', wordAr: 'أَكْبَرُ', meaningUr: 'سب سے بڑا'},
    ],
  },
  {
    id: 'aff_ya',
    markerUr: 'یا (ي)',
    positionUr: 'مادے سے پہلے (سابقہ)',
    patternAr: 'يَفْعَلُ / يَفْعَلُونَ',
    meaningShiftUr: 'غائب مذکر («وہ / وہ سب») — حال یا مستقبل',
    detailUr:
      'مادے سے پہلے «يَ» لگانے سے فعلِ مضارع بنتا ہے جس کا مطلب «وہ کرتا ہے / وہ کرے گا» ہوتا ہے (واحد مذکر غائب)۔ آخر میں «ون» لگ جائے تو جمع «وہ سب کرتے ہیں» بن جاتا ہے۔',
    examples: [
      {rootAr: 'ع ل م', wordAr: 'يَعْلَمُ', meaningUr: 'وہ جانتا ہے / جانے گا'},
      {rootAr: 'ع ق ل', wordAr: 'يَعْقِلُونَ', meaningUr: 'وہ سب عقل سے کام لیتے ہیں'},
      {rootAr: 'ف ک ر', wordAr: 'يَتَفَكَّرُونَ', meaningUr: 'وہ سب غور و فکر کرتے ہیں'},
      {rootAr: 'ک ت ب', wordAr: 'يَكْتُبُ', meaningUr: 'وہ لکھتا ہے'},
    ],
  },
  {
    id: 'aff_nun',
    markerUr: 'نون (ن)',
    positionUr: 'مادے سے پہلے (سابقہ)',
    patternAr: 'نَفْعَلُ',
    meaningShiftUr: 'جمع متکلم («ہم») — حال یا مستقبل',
    detailUr:
      'مادے کے شروع میں «نَ» لگانے سے «ہم» کا مفہوم پیدا ہوتا ہے، خواہ وہ بندوں کی طرف سے دعا ہو یا اللہ تعالیٰ کی طرف سے عظمت و شان کے اظہار کے لیے استعمال ہو۔',
    examples: [
      {rootAr: 'ع ب د', wordAr: 'نَعْبُدُ', meaningUr: 'ہم عبادت کرتے ہیں'},
      {rootAr: 'ع و ن', wordAr: 'نَسْتَعِينُ', meaningUr: 'ہم مدد مانگتے ہیں'},
      {rootAr: 'ع ل م', wordAr: 'نَعْلَمُ', meaningUr: 'ہم جانتے ہیں'},
      {rootAr: 'ن ز ل', wordAr: 'نَزَّلْنَا', meaningUr: 'ہم نے بتدریج اتارا'},
    ],
  },
  {
    id: 'aff_ta',
    markerUr: 'تاء (ت)',
    positionUr: 'مادے سے پہلے (سابقہ)',
    patternAr: 'تَفْعَلُ / تَفَعَّلَ / تَفَاعَلَ',
    meaningShiftUr: 'مخاطب («تم / آپ») یا غائب مؤنث، نیز بتدریج / باہمی عمل',
    detailUr:
      'فعل کے آغاز میں «تَ» ہو تو «تم/آپ کرتے ہیں» (تَعْلَمُونَ = تم سب جانتے ہو) یا مؤنث غائب کا معنی آتا ہے۔ اگر «تَفَعَّلَ» ہو تو کام کا کوشش اور تدریج کے ساتھ ہونا (تَعَلَّمَ = اس نے سیکھا، تَدَبَّرَ = اس نے گہرائی سے غور کیا) اور «تَفَاعَلَ» میں دو فریقوں کا باہمی عمل ظاہر ہوتا ہے۔',
    examples: [
      {rootAr: 'ع ل م', wordAr: 'تَعْلَمُونَ', meaningUr: 'تم سب جانتے ہو'},
      {rootAr: 'ع ل م', wordAr: 'تَعَلَّمَ', meaningUr: 'اس نے کوشش کر کے سیکھا'},
      {rootAr: 'ش ک ر', wordAr: 'تَشْكُرُونَ', meaningUr: 'تم سب شکر ادا کرتے ہو'},
      {rootAr: 'د ب ر', wordAr: 'يَتَدَبَّرُونَ', meaningUr: 'وہ گہرا غور و فکر کرتے ہیں'},
    ],
  },
  {
    id: 'aff_mim',
    markerUr: 'میم (م)',
    positionUr: 'مادے سے پہلے (سابقہ)',
    patternAr: 'مَفْعُول / مُفَعِّل / مَفْعَل',
    meaningShiftUr: 'جس پر کام ہو (مفعول)، کرنے والا (مُفَعِّل)، یا جگہ/وقت/ذریعہ',
    detailUr:
      'مادے کے شروع میں «مَ» یا «مُ» قرآن اور اردو میں سب سے زیادہ اسم بناتا ہے: (1) «مَفْعُول» یعنی جس پر کام واقع ہوا (مَعْلُوم = جانا ہوا، مَکْتُوب = لکھا ہوا)۔ (2) «مُفَعِّل / مُفْعِل» یعنی کام کرنے والا (مُعَلِّم = سکھانے والا، مُؤْمِن = ایمان لانے والا)۔ (3) «مَفْعَل / مِفْعَل» یعنی جگہ، وقت یا آلہ (مَکْتَب = لکھنے کی جگہ، مِفْتَاح = کھولنے کا آلہ/چابی)۔',
    examples: [
      {rootAr: 'ع ل م', wordAr: 'مَعْلُومٌ', meaningUr: 'جانا ہوا (اسمِ مفعول)'},
      {rootAr: 'ع ل م', wordAr: 'مُعَلِّمٌ', meaningUr: 'سکھانے والا / استاد'},
      {rootAr: 'ک ت ب', wordAr: 'مَكْتُوبٌ', meaningUr: 'لکھا ہوا'},
      {rootAr: 'ف ت ح', wordAr: 'مِفْتَاحٌ', meaningUr: 'کھولنے کا آلہ / کنجی'},
    ],
  },
  {
    id: 'aff_ist',
    markerUr: 'استـ (ا س ت)',
    positionUr: 'مادے سے پہلے (سابقہ)',
    patternAr: 'اِسْتَفْعَلَ / یَسْتَفْعِلُ / اِسْتِفْعَال',
    meaningShiftUr: 'طلب کرنا، مانگنا یا کسی صفت کی تلاش (بابِ استفعال)',
    detailUr:
      'جب مادے سے پہلے «اِسْتـ / یَسْتـ» لگے تو اس کا سب سے نمایاں معنی «طلب کرنا / مانگنا» ہوتا ہے (جیسے: اِسْتَغْفَرَ = اس نے بخشش مانگی، اِسْتَعَانَ = اس نے مدد مانگی، اِسْتَعْلَمَ = اس نے معلومات طلب کیں، اِسْتَقَامَ = اس نے سیدھی راہ اختیار کی)۔',
    examples: [
      {rootAr: 'غ ف ر', wordAr: 'اِسْتَغْفَرَ', meaningUr: 'اس نے بخشش مانگی'},
      {rootAr: 'ع و ن', wordAr: 'اِسْتَعَانَ', meaningUr: 'اس نے مدد مانگی'},
      {rootAr: 'ع ل م', wordAr: 'اِسْتَعْلَمَ', meaningUr: 'اس نے جاننا / معلومات چاہیں'},
      {rootAr: 'ق ب ل', wordAr: 'اِسْتِقْبَالٌ', meaningUr: 'سامنے آنا / خوش آمدید کہنا'},
    ],
  },
  {
    id: 'aff_in',
    markerUr: 'انـ (ا ن)',
    positionUr: 'مادے سے پہلے (سابقہ)',
    patternAr: 'اِنْفَعَلَ / اِنْفِعَال',
    meaningShiftUr: 'خود بخود ہو جانا / اثر قبول کرنا (مطاوعت)',
    detailUr:
      'مادے کے شروع میں «انـ» لگانے سے کام کسی بیرونی کوشش کے بغیر واقع ہونے یا ٹوٹنے/بدلنے کی کیفیت بیان کرتا ہے (مثلاً: اِنْقَلَبَ = پلٹ گیا، اِنْفَطَرَ = پھٹ پڑا، اِنْشَقَّ = شق ہو گیا)۔',
    examples: [
      {rootAr: 'ق ل ب', wordAr: 'اِنْقِلَابٌ', meaningUr: 'پلٹ جانا / بڑی تبدیلی'},
      {rootAr: 'ف ط ر', wordAr: 'اِنْفَطَرَتْ', meaningUr: 'پھٹ پڑا (آسمان)'},
      {rootAr: 'ش ق ق', wordAr: 'اِنْشَقَّتْ', meaningUr: 'پھٹ گیا / دو حصے ہوا'},
      {rootAr: 'ش ر ح', wordAr: 'مُنْشَرِحٌ', meaningUr: 'کھلا ہوا / خوش دل'},
    ],
  },
  {
    id: 'aff_faail_faeil',
    markerUr: 'الف کا اضافہ / یاء مدّہ',
    positionUr: 'مادے کے درمیان / وزن',
    patternAr: 'فَاعِل / فَعِيل / فَعَّال',
    meaningShiftUr: 'کرنے والا (فَاعِل)، دائمی صفت (فَعِیل)، مبالغہ/کثرت (فَعَّال)',
    detailUr:
      'پہلے حرف کے بعد الف لگے تو «فَاعِل» (کام کرنے والا، عَالِم = جاننے والا)۔ دوسرے حرف کے بعد «ی» ہو تو «فَعِیل» مستقل اور گہری صفت ظاہر کرتا ہے (عَلِیم = ہمیشہ خوب جاننے والا، رَحِیم = نہایت رحم والا)۔ درمیانی حرف پر تشدید و الف ہو تو «فَعَّال» کثرت و مبالغہ دکھاتا ہے (غَفَّار = بہت معاف کرنے والا)۔',
    examples: [
      {rootAr: 'ع ل م', wordAr: 'عَالِمٌ', meaningUr: 'جاننے والا (اسمِ فاعل)'},
      {rootAr: 'ع ل م', wordAr: 'عَلِيمٌ', meaningUr: 'ہمیشہ اور بہت جاننے والا'},
      {rootAr: 'غ ف ر', wordAr: 'غَفَّارٌ', meaningUr: 'بہت زیادہ بخشنے والا'},
      {rootAr: 'ش ک ر', wordAr: 'شَكُورٌ', meaningUr: 'نہایت قدردان / شکر گزار'},
    ],
  },
  {
    id: 'aff_suffixes',
    markerUr: 'ون / ین / ات / ہ / ۃ',
    positionUr: 'مادے کے بعد (لاحقہ)',
    patternAr: 'مُسْلِمُونَ / رَحْمَةً / آيَاتٌ',
    meaningShiftUr: 'جمع مذکر، جمع مؤنث، واحد اسم یا تانیث',
    detailUr:
      'آخر میں «ون / ین» جمع مذکر بناتا ہے (صَابِرُونَ = صبر کرنے والے)۔ «ات» جمع مؤنث بناتا ہے (آیَات = نشانیاں، حَسَنَات = نیکیاں)۔ «ۃ» اسمِ وحدت یا صفت کو مؤنث/مصدر بناتی ہے (رَحْمَة = رحمت/مہربانی)۔ ضمیر لاحقے: «هُ» = اس کا، «هُمْ» = ان کا، «کَ» = تیرا، «کُمْ» = تمہارا، «نَا» = ہمارا۔',
    examples: [
      {rootAr: 'ص ب ر', wordAr: 'الصَّابِرِينَ', meaningUr: 'صبر کرنے والے (جمع)'},
      {rootAr: 'ا ی ی', wordAr: 'آيَاتٌ', meaningUr: 'نشانیاں / آیات (جمع)'},
      {rootAr: 'ر ح م', wordAr: 'رَحْمَةٌ', meaningUr: 'مہربانی اور شفقت'},
      {rootAr: 'ر ب ب', wordAr: 'رَبَّنَا', meaningUr: 'ہمارے رب'},
    ],
  },
];

// Curated word-by-word meanings for major Quranic derived forms (normalized diacritic-free lookup)
export function stripArabicDiacritics(input: string): string {
  return input
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ی')
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/ة/g, 'ہ')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ی')
    .trim();
}

function normalizeKeepDiacritics(input: string): string {
  return input
    .replace(/[\u0640\u06D6-\u06ED]/g, '')
    .replace(/[ىي]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/ة/g, 'ۃ')
    .trim();
}

// Strip only trailing case vowel (tanween/fatha/damma/kasra) while preserving internal vowels, shadda, and hamza
function normalizeKeepCoreDiacritics(input: string): string {
  return normalizeKeepDiacritics(input).replace(/[\u064B-\u0650\u0652]+$/g, '');
}

// Exact diacritized entries (preserves shadda, hamza أ/إ/آ/ٱ, and internal vowels so عَلِمَ ≠ عَلَّمَ, آمَنَ ≠ أَمْنٌ, كَتَبَ ≠ كُتِبَ)
const RAW_EXACT_DIACRITIC_MEANINGS: Record<string, {meaningUr: string; formUr: string}> = {
  // 1. ع ل م
  'عَلِمَ': {meaningUr: 'اس نے جانا', formUr: 'فعل ماضی (مجرد)'},
  'الْعَلِيمُ': {meaningUr: 'بہت زیادہ اور ہر چیز جاننے والا (صفتِ الٰہی)', formUr: 'فَعِيل (مبالغہ)'},
  'عَالِمٌ': {meaningUr: 'جاننے والا', formUr: 'اسمِ فاعل'},
  'مَعْلُومٌ': {meaningUr: 'جانا ہوا / متعین', formUr: 'اسمِ مفعول'},
  'عَلَّمَ': {meaningUr: 'اس نے سکھایا', formUr: 'فعل ماضی (بابِ تفعیل)'},

  // 2. ک ت ب
  'كِتَابٌ': {meaningUr: 'لکھی ہوئی کتاب / صحیفۂ الٰہی', formUr: 'فِعَال (اسم)'},
  'كَتَبَ': {meaningUr: 'اس نے لکھا / مقرر کیا', formUr: 'فعل ماضی (معروف)'},
  'كَاتِبٌ': {meaningUr: 'لکھنے والا / منشی', formUr: 'اسمِ فاعل'},
  'مَكْتُوبٌ': {meaningUr: 'لکھا ہوا / تحریر شدہ', formUr: 'اسمِ مفعول'},
  'كُتِبَ': {meaningUr: 'لکھا گیا / فرض کیا گیا', formUr: 'فعل ماضی (مجہول)'},

  // 3. ح م د
  'الْحَمْدُ': {meaningUr: 'تمام تعریف اور شکر', formUr: 'مصدر (معرف باللام)'},
  'حَمِيدٌ': {meaningUr: 'قابلِ تعریف / ستودہ', formUr: 'فَعِيل'},
  'مُحَمَّدٌ': {meaningUr: 'جس کی بار بار اور خوب تعریف کی جائے', formUr: 'اسمِ مفعول (تفعیل)'},
  'أَحْمَدُ': {meaningUr: 'سب سے زیادہ تعریف کرنے والا', formUr: 'اسمِ تفضیل'},
  'مَحْمُودًا': {meaningUr: 'پسندیدہ و ستودہ مقام', formUr: 'اسمِ مفعول'},

  // 4. ر ح م
  'الرَّحْمَٰنِ': {meaningUr: 'بے حد اور عام مہربان (صفتِ الٰہی)', formUr: 'فَعْلَان (مبالغہ)'},
  'الرَّحِيمِ': {meaningUr: 'ہمیشہ اور خاص رحم فرمانے والا', formUr: 'فَعِيل (مبالغہ)'},
  'رَحْمَةٌ': {meaningUr: 'رحمت، مہربانی اور شفقت', formUr: 'مصدر / اسم'},
  'أَرْحَمُ': {meaningUr: 'سب سے زیادہ رحم کرنے والا', formUr: 'اسمِ تفضیل'},

  // 5. س ل م
  'سَلَامٌ': {meaningUr: 'سلامتی، امن و سکون', formUr: 'مصدر / اسم'},
  'إِسْلَامٌ': {meaningUr: 'خدا کے آگے سپردگی / دینِ اسلام', formUr: 'مصدر (بابِ افعال)'},
  'مُسْلِمٌ': {meaningUr: 'فرمانبردار / ایمان و امن والا', formUr: 'اسمِ فاعل (افعال)'},
  'سَلِيمٌ': {meaningUr: 'بے عیب، سالم اور پاک دل', formUr: 'فَعِيل'},

  // 6. ا م ن
  'إِيمَانٌ': {meaningUr: 'سچا یقین اور دل سے تصدیق', formUr: 'مصدر (بابِ افعال)'},
  'آمَنَ': {meaningUr: 'وہ ایمان لایا / اس نے تصدیق کی', formUr: 'فعل ماضی (بابِ افعال)'},
  'مُؤْمِنٌ': {meaningUr: 'ایمان لانے والا / امن دینے والا', formUr: 'اسمِ فاعل (افعال)'},
  'أَمَانَةٌ': {meaningUr: 'دیانت داری اور سپرد کی گئی ذمہ داری', formUr: 'اسم / مصدر'},
  'أَمْنٌ': {meaningUr: 'بے خوفی، سکون اور تحفظ', formUr: 'مصدر / اسم'},

  // 7–14
  'صَبْرٌ': {meaningUr: 'ثابت قدمی، برداشت اور حوصلہ', formUr: 'مصدر'},
  'الصَّابِرِينَ': {meaningUr: 'صبر کرنے والے (جمع)', formUr: 'اسمِ فاعل جمع'},
  'اصْبِرُوا': {meaningUr: 'تم سب صبر کرو', formUr: 'فعل امر جمع'},
  'صَبُورٌ': {meaningUr: 'نہایت صبر کرنے والا', formUr: 'فَعُول (مبالغہ)'},
  'شُكْرٌ': {meaningUr: 'قدردانی اور احسان مندی', formUr: 'مصدر'},
  'شَاكِرًا': {meaningUr: 'شکر ادا کرنے والا', formUr: 'اسمِ فاعل'},
  'شَكُورٌ': {meaningUr: 'بہت قدردان / شکر گزار', formUr: 'فَعُول (مبالغہ)'},
  'اشْكُرُوا': {meaningUr: 'تم سب شکر ادا کرو', formUr: 'فعل امر جمع'},
  'ذِكْرٌ': {meaningUr: 'یاد، نصیحت اور تذکرہ', formUr: 'مصدر'},
  'ذِكْرَىٰ': {meaningUr: 'باعثِ عبرت یاددہانی', formUr: 'اسمِ مصدر'},
  'تَذَكَّرُونَ': {meaningUr: 'تم سب نصیحت پکڑتے ہو', formUr: 'مضارع جمع مخاطب (تفعل)'},
  'مُذَكِّرٌ': {meaningUr: 'نصیحت و یاددہانی کرنے والا', formUr: 'اسمِ فاعل (تفعیل)'},
  'يَتَفَكَّرُونَ': {meaningUr: 'وہ سب غور و فکر کرتے ہیں', formUr: 'مضارع جمع (تفعل)'},
  'تَتَفَكَّرُوا': {meaningUr: 'تاکہ تم سب غور و فکر کرو', formUr: 'مضارع مخاطب (تفعل)'},
  'فَكَّرَ': {meaningUr: 'اس نے سوچا اور غور کیا', formUr: 'فعل ماضی (تفعیل)'},
  'يَعْقِلُونَ': {meaningUr: 'وہ سب سمجھتے اور عقل استعمال کرتے ہیں', formUr: 'مضارع جمع غائب'},
  'تَعْقِلُونَ': {meaningUr: 'تم سب عقل سے کام لیتے ہو', formUr: 'مضارع جمع مخاطب'},
  'نَعْقِلُ': {meaningUr: 'ہم سمجھتے ہیں', formUr: 'مضارع متکلم (ہم)'},
  'قَلْبٌ': {meaningUr: 'دل / پلٹنا', formUr: 'اسم / مصدر'},
  'قُلُوبٌ': {meaningUr: 'دل (جمع)', formUr: 'جمع مکسر'},
  'يَتَقَلَّبُ': {meaningUr: 'وہ پلٹتا اور گھومتا ہے', formUr: 'فعل مضارع (تفعل)'},
  'مُنْقَلَبٌ': {meaningUr: 'لوٹنے کی جگہ / انجام', formUr: 'اسمِ ظرف'},
  'نَفْسٌ': {meaningUr: 'جان، ذات، روح، انسان خود', formUr: 'اسم'},
  'أَنْفُسٌ': {meaningUr: 'جانیں / نفس (جمع)', formUr: 'جمع مکسر'},
  'يَتَنَافَسِ': {meaningUr: 'وہ آپس میں مقابلہ کریں', formUr: 'مضارع (تفاعل)'},
  'تَنَفَّسَ': {meaningUr: 'جب (صبح) سانس لے / نمودار ہو', formUr: 'فعل ماضی (تفعل)'},
  'الْحَقُّ': {meaningUr: 'ثابت شدہ سچائی / عدل و حق', formUr: 'اسم / صفت'},
  'حَقِيقٌ': {meaningUr: 'لائق اور سزاوار', formUr: 'فَعِيل'},
  'أَحَقُّ': {meaningUr: 'زیادہ حقدار', formUr: 'اسمِ تفضیل'},
  'تَحِقُّ': {meaningUr: 'لازم اور ثابت ہوتی ہے', formUr: 'فعل مضارع'},

  // 15–35 (top page cards)
  'عَدْلٌ': {meaningUr: 'انصاف اور برابری', formUr: 'مصدر / اسم'},
  'اعْدِلُوا': {meaningUr: 'تم سب انصاف کرو', formUr: 'فعل امر جمع'},
  'تَعْدِلُوا': {meaningUr: 'تم سب عدل کرو / انصاف سے کام لو', formUr: 'مضارع جمع مخاطب'},
  'ظُلْمٌ': {meaningUr: 'ناانصافی، زیادتی اور اندھیرا', formUr: 'مصدر / اسم'},
  'ظَالِمِينَ': {meaningUr: 'ظلم اور زیادتی کرنے والے', formUr: 'اسمِ فاعل جمع'},
  'الظُّلُمَاتِ': {meaningUr: 'تاریکیاں / اندھیرے (جمع)', formUr: 'جمع مؤنث'},
  'مَظْلُومًا': {meaningUr: 'جس پر ظلم کیا گیا ہو / مظلوم', formUr: 'اسمِ مفعول'},
  'خَلَقَ': {meaningUr: 'اس نے پیدا کیا', formUr: 'فعل ماضی'},
  'الْخَالِقُ': {meaningUr: 'پیدا کرنے والا (صفتِ الٰہی)', formUr: 'اسمِ فاعل'},
  'خُلُقٌ': {meaningUr: 'اخلاق، عادت اور کردار', formUr: 'اسم'},
  'مَخْلُوقٍ': {meaningUr: 'پیدا کی گئی چیز / مخلوق', formUr: 'اسمِ مفعول'},
  'مَلِكٌ': {meaningUr: 'بادشاہ / فرمانروا', formUr: 'صفت / اسم'},
  'مَالِكِ': {meaningUr: 'مالک اور اختیار رکھنے والا', formUr: 'اسمِ فاعل'},
  'مُلْكٌ': {meaningUr: 'بادشاہت اور اقتدار', formUr: 'مصدر / اسم'},
  'مَلَكُوتُ': {meaningUr: 'مکمل اختیار اور عالمِ غیب کی سلطنت', formUr: 'اسمِ مبالغہ'},
  'الْحَكِيمُ': {meaningUr: 'کامل دانائی والا (صفتِ الٰہی)', formUr: 'فَعِيل (مبالغہ)'},
  'حُكْمٌ': {meaningUr: 'فیصلہ، حکم اور قانون', formUr: 'مصدر / اسم'},
  'حِكْمَةٌ': {meaningUr: 'دانائی، بصیرت اور گہرا علم', formUr: 'مصدر / اسم'},
  'أَحْكَمُ': {meaningUr: 'سب سے بڑا فیصلہ کرنے والا', formUr: 'اسمِ تفضیل'},
  'صَالِحٌ': {meaningUr: 'نیک، درست اور کارآمد', formUr: 'اسمِ فاعل'},
  'أَصْلَحَ': {meaningUr: 'اس نے درستگی اور اصلاح کی', formUr: 'فعل ماضی (افعال)'},
  'إِصْلَاحٌ': {meaningUr: 'درست کرنا اور سنوارنا', formUr: 'مصدر (افعال)'},
  'صُلْحٌ': {meaningUr: 'باہمی میل ملاپ اور سمجھوتہ', formUr: 'مصدر / اسم'},
  'فَسَادٌ': {meaningUr: 'بگاڑ، خرابی اور بدامنی', formUr: 'مصدر / اسم'},
  'مُفْسِدُونَ': {meaningUr: 'فساد اور بگاڑ پھیلانے والے', formUr: 'اسمِ فاعل جمع (افعال)'},
  'يُفْسِدُ': {meaningUr: 'وہ بگاڑ اور خرابی پیدا کرتا ہے', formUr: 'فعل مضارع (افعال)'},
  'نَصْرٌ': {meaningUr: 'مدد، نصرت اور فتح', formUr: 'مصدر'},
  'نَصِيرٌ': {meaningUr: 'بہترین مددگار / حمایت کرنے والا', formUr: 'فَعِيل'},
  'الْأَنْصَارُ': {meaningUr: 'مددگار لوگ (جمع)', formUr: 'جمع مکسر'},
  'مَنْصُورًا': {meaningUr: 'جس کی مدد کی گئی ہو', formUr: 'اسمِ مفعول'},
  'الْغَفُورُ': {meaningUr: 'بہت زیادہ بخشنے والا (صفتِ الٰہی)', formUr: 'فَعُول (مبالغہ)'},
  'مَغْفِرَةٌ': {meaningUr: 'بخشش اور درگزر', formUr: 'مصدرِ میمی'},
  'اسْتَغْفِرُوا': {meaningUr: 'تم سب بخشش اور معافی مانگو', formUr: 'فعل امر جمع (استفعال)'},
  'غَافِرِ': {meaningUr: 'معاف فرمانے اور ڈھانپنے والا', formUr: 'اسمِ فاعل'},
  'تَوْبَةٌ': {meaningUr: 'توبہ / معافی کے ساتھ پلٹنا', formUr: 'مصدر'},
  'تَوَّابُ': {meaningUr: 'بہت زیادہ توبہ قبول کرنے والا', formUr: 'فَعَّال (مبالغہ)'},
  'التَّائِبُونَ': {meaningUr: 'توبہ کرنے والے (جمع)', formUr: 'اسمِ فاعل جمع'},
  'تَابَ': {meaningUr: 'اس نے توبہ کی / رجوع فرمایا', formUr: 'فعل ماضی'},
  'عَبْدٌ': {meaningUr: 'بندہ اور فرمانبردار', formUr: 'اسم'},
  'عِبَادَةٌ': {meaningUr: 'بندگی اور عاجزی کے ساتھ اطاعت', formUr: 'مصدر'},
  'نَعْبُدُ': {meaningUr: 'ہم عبادت اور بندگی کرتے ہیں', formUr: 'مضارع متکلم (ہم)'},
  'مَعْبُودٌ': {meaningUr: 'جس کی عبادت کی جائے', formUr: 'اسمِ مفعول'},
  'دُعَاءٌ': {meaningUr: 'پکار، دعا اور التجا', formUr: 'مصدر / اسم'},
  'ادْعُوا': {meaningUr: 'تم سب پکارو / دعا کرو', formUr: 'فعل امر جمع'},
  'الدَّاعِ': {meaningUr: 'پکارنے والا / دعوت دینے والا', formUr: 'اسمِ فاعل'},
  'دَعْوَةٌ': {meaningUr: 'پکار، بلاوا اور دعوت', formUr: 'مصدر / اسم'},
  'سُجُودٌ': {meaningUr: 'سجدہ کرنا اور جھکنا', formUr: 'مصدر'},
  'مَسْجِدٌ': {meaningUr: 'سجدے کی جگہ / مسجد', formUr: 'اسمِ ظرف'},
  'سَاجِدِينَ': {meaningUr: 'سجدہ کرنے والے (جمع)', formUr: 'اسمِ فاعل جمع'},
  'الصَّلَاةَ': {meaningUr: 'نماز اور دعا', formUr: 'اسم / مصدر'},
  'مُصَلِّينَ': {meaningUr: 'نماز پڑھنے والے (جمع)', formUr: 'اسمِ فاعل جمع (تفعیل)'},
  'صَلَّىٰ': {meaningUr: 'اس نے نماز پڑھی / درود بھیجا', formUr: 'فعل ماضی (تفعیل)'},
  'الزَّكَاةَ': {meaningUr: 'پاکیزگی اور فرض صدقہ (زکوٰۃ)', formUr: 'اسم / مصدر'},
  'تَزَكَّىٰ': {meaningUr: 'اس نے خود کو پاک و صاف کیا', formUr: 'فعل ماضی (تفعل)'},
  'زَكِيًّا': {meaningUr: 'پاکیزہ اور بابرکت', formUr: 'فَعِيل'},
  'الصِّيَامُ': {meaningUr: 'روزے رکھنا / نفس کو روکنا', formUr: 'مصدر'},
  'صَوْمًا': {meaningUr: 'روزہ / پرہیز اور خاموشی', formUr: 'مصدر'},
  'الصَّائِمِينَ': {meaningUr: 'روزہ رکھنے والے (جمع)', formUr: 'اسمِ فاعل جمع'},
  'الْحَجِّ': {meaningUr: 'بیت اللہ کے قصد اور زیارت (حج)', formUr: 'مصدر'},
  'حُجَّةٌ': {meaningUr: 'ٹھوس دلیل اور برہان', formUr: 'اسم'},
  'يُحَاجُّونَ': {meaningUr: 'وہ سب بحث و تکرار کرتے ہیں', formUr: 'مضارع جمع (مفاعلہ)'},
  'النُّورُ': {meaningUr: 'روشنی، اجالا اور ہدایت کا نور', formUr: 'اسم'},
  'مُنِيرًا': {meaningUr: 'چمکنے والا اور روشنی پھیلانے والا', formUr: 'اسمِ فاعل (افعال)'},
  'أَنَارَ': {meaningUr: 'اس نے روشن کیا', formUr: 'فعل ماضی (افعال)'},
  'الْهُدَىٰ': {meaningUr: 'سیدھی راہ اور رہنمائی', formUr: 'مصدر / اسم'},
  'اهْدِنَا': {meaningUr: 'ہمیں سیدھی راہ دکھا', formUr: 'فعل امر + ضمیر'},
  'هَادٍ': {meaningUr: 'راہ دکھانے والا / ہادی', formUr: 'اسمِ فاعل'},
  'هَدِيَّةٌ': {meaningUr: 'تحفہ اور نذرانہ', formUr: 'اسم'},
  'بَصِيرٌ': {meaningUr: 'ہر چیز دیکھنے والا / بینا', formUr: 'فَعِيل (مبالغہ)'},
  'أَبْصَارٌ': {meaningUr: 'آنکھیں اور بصیرتیں (جمع)', formUr: 'جمع مکسر'},
  'بَصَائِرُ': {meaningUr: 'روشن دلائل اور بصیرتیں', formUr: 'جمع مکسر'},
  'سَمِيعٌ': {meaningUr: 'ہر بات سننے والا / سمیع', formUr: 'فَعِيل (مبالغہ)'},
  'سَمِعُوا': {meaningUr: 'ان سب نے سنا', formUr: 'فعل ماضی جمع'},
  'الْمُسْتَمِعِينَ': {meaningUr: 'غور سے سننے والے (جمع)', formUr: 'اسمِ فاعل جمع (افتعال)'},

  // 36–50 (completing first 50 cards cleanly)
  'قَالَ': {meaningUr: 'اس نے کہا', formUr: 'فعل ماضی'},
  'قَوْلٌ': {meaningUr: 'بات اور فرمان', formUr: 'مصدر / اسم'},
  'يَقُولُونَ': {meaningUr: 'وہ سب کہتے ہیں', formUr: 'مضارع جمع غائب'},
  'مَقَالٌ': {meaningUr: 'کہی ہوئی بات / خطاب', formUr: 'مصدرِ میمی'},
  'بَيِّنَةٌ': {meaningUr: 'واضح نشانی اور کھلی دلیل', formUr: 'اسم / صفت مؤنث'},
  'الْبَيَانُ': {meaningUr: 'کھلا بیان اور وضاحت', formUr: 'مصدر'},
  'مُبِينٌ': {meaningUr: 'واضح اور کھل کر بیان کرنے والا', formUr: 'اسمِ فاعل (افعال)'},
  'بَيْنَهُمْ': {meaningUr: 'ان کے درمیان', formUr: 'ظرف + ضمیر'},
  'كَلِمَةٌ': {meaningUr: 'لفظ، بات اور حکمِ الٰہی', formUr: 'اسم'},
  'كَلَامٌ': {meaningUr: 'گفتگو اور کلام', formUr: 'مصدر / اسم'},
  'كَلَّمَ': {meaningUr: 'اس نے براہِ راست گفتگو کی', formUr: 'فعل ماضی (تفعیل)'},
  'اقْرَأْ': {meaningUr: 'پڑھیے / تلاوت کیجیے', formUr: 'فعل امر'},
  'الْقُرْآنُ': {meaningUr: 'بار بار پڑھی جانے والی کتابِ الٰہی', formUr: 'فُعْلَان (اسم)'},
  'قُرْآنًا': {meaningUr: 'قرآن / پڑھا جانے والا کلام', formUr: 'فُعْلَان (مصدر)'},
  'قِرَاءَةٌ': {meaningUr: 'پڑھنا اور تلاوت', formUr: 'مصدر'},
  'أَنْزَلَ': {meaningUr: 'اس نے اتارا / نازل فرمایا', formUr: 'فعل ماضی (بابِ افعال)'},
  'تَنْزِيلٌ': {meaningUr: 'بتدریج اتارنا / وحی کا نزول', formUr: 'مصدر (بابِ تفعیل)'},
  'نُزُولٌ': {meaningUr: 'اترنا اور ٹھہرنا', formUr: 'مصدر'},
  'مَنْزِلٌ': {meaningUr: 'اترنے کی جگہ / ٹھکانہ / منزل', formUr: 'اسمِ ظرف'},
  'قَدِيرٌ': {meaningUr: 'کامل قدرت رکھنے والا', formUr: 'فَعِيل (مبالغہ)'},
  'الْقَدْرِ': {meaningUr: 'عظمت، اندازہ اور فیصلے کی رات', formUr: 'مصدر / اسم'},
  'تَقْدِيرٌ': {meaningUr: 'صحیح اندازہ مقرر کرنا / تقدیر', formUr: 'مصدر (بابِ تفعیل)'},
  'مِقْدَارٍ': {meaningUr: 'مقررہ اندازہ اور پیمانہ', formUr: 'اسمِ آلہ / مقدار'},
  'رِزْقٌ': {meaningUr: 'روزی اور عطا شدہ سامان', formUr: 'مصدر / اسم'},
  'الرَّازِقِينَ': {meaningUr: 'روزی فراہم کرنے والے', formUr: 'اسمِ فاعل جمع'},
  'الرَّزَّاقُ': {meaningUr: 'بہت زیادہ روزی دینے والا (صفتِ الٰہی)', formUr: 'فَعَّال (مبالغہ)'},
  'نِعْمَةٌ': {meaningUr: 'نعمت، احسان اور انعام', formUr: 'اسم / مصدر'},
  'الْنَّعِيمِ': {meaningUr: 'مسلسل نعمتیں اور خوشحالی', formUr: 'فَعِيل (اسم)'},
  'النَّعِيمِ': {meaningUr: 'مسلسل نعمتیں اور خوشحالی', formUr: 'فَعِيل (اسم)'},
  'أَنْعَمْتَ': {meaningUr: 'تو نے انعام اور نعمت عطا کی', formUr: 'فعل ماضی مخاطب (بابِ افعال)'},
  'جَمِيعًا': {meaningUr: 'سب کے سب اکٹھے', formUr: 'فَعِيل (حال)'},
  'الْجُمُعَةِ': {meaningUr: 'اجتماع اور جمعہ کا دن', formUr: 'اسم'},
  'جَمَعَ': {meaningUr: 'اس نے اکٹھا کیا / جمع کیا', formUr: 'فعل ماضی'},
  'مَجْمَعَ': {meaningUr: 'ملنے اور جمع ہونے کی جگہ', formUr: 'اسمِ ظرف'},
  'الْفُرْقَانُ': {meaningUr: 'حق و باطل میں فرق کرنے والی کسوٹی', formUr: 'فُعْلَان (اسم)'},
  'فَرِيقٌ': {meaningUr: 'ایک گروہ اور جماعت', formUr: 'فَعِيل (اسم)'},
  'فُرِقَ': {meaningUr: 'فیصلہ اور جدا کر دیا گیا', formUr: 'فعل ماضی (مجہول)'},
  'فَصْلٌ': {meaningUr: 'فیصلہ اور جدائی کا دن', formUr: 'مصدر / اسم'},
  'تَفْصِيلًا': {meaningUr: 'کھول کھول کر وضاحت کرنا', formUr: 'مصدر (بابِ تفعیل)'},
  'فُصِّلَتْ': {meaningUr: 'خوب کھول کر بیان کی گئیں', formUr: 'فعل ماضی مجہول (تفعیل)'},
  'قَرِيبٌ': {meaningUr: 'نزدیک اور قریب', formUr: 'فَعِيل (صفت)'},
  'أَقْرَبُ': {meaningUr: 'سب سے زیادہ نزدیک', formUr: 'اسمِ تفضیل'},
  'قُرْبَانًا': {meaningUr: 'قربِ الٰہی کا ذریعہ / قربانی', formUr: 'فُعْلَان (مصدر)'},
  'قُرْبَىٰ': {meaningUr: 'قرابت داری اور نزدیکی', formUr: 'اسم / مصدر'},
  'بَعِيدٌ': {meaningUr: 'بہت دور', formUr: 'فَعِيل (صفت)'},
  'بَعْدَ': {meaningUr: 'بعد میں / اس کے پیچھے', formUr: 'ظرفِ زمان'},
  'يَبْعُدُ': {meaningUr: 'وہ دور ہوتا ہے', formUr: 'فعل مضارع'},
  'وَقْتٌ': {meaningUr: 'مقررہ وقت اور مدت', formUr: 'اسم'},
  'مَوْقُوتًا': {meaningUr: 'وقت پر مقرر اور لازم', formUr: 'اسمِ مفعول'},
  'مِيقَاتِ': {meaningUr: 'مقرر کیا ہوا وقت اور جگہ', formUr: 'اسمِ ظرف / میعاد'},
  'نَظْمٌ': {meaningUr: 'ترتیب، تناسب اور لڑی', formUr: 'مصدر / اسم'},
  'مُنَظَّمٌ': {meaningUr: 'خوب ترتیب دیا ہوا / منظم', formUr: 'اسمِ مفعول (تفعیل)'},
};

const RAW_FORM_MEANINGS: Record<string, {meaningUr: string; formUr: string}> = {
  // ع ل م
  علم: {meaningUr: 'اس نے جانا / علم', formUr: 'فعل ماضی / مصدر'},
  العلیم: {meaningUr: 'بہت زیادہ جاننے والا (صفتِ الٰہی)', formUr: 'فَعِيل (مبالغہ)'},
  علیم: {meaningUr: 'خوب جاننے والا', formUr: 'فَعِيل'},
  عالم: {meaningUr: 'جاننے والا / جہاں', formUr: 'اسمِ فاعل'},
  معلوم: {meaningUr: 'جانا ہوا / متعین', formUr: 'اسمِ مفعول'},
  یعلم: {meaningUr: 'وہ جانتا ہے', formUr: 'فعل مضارع'},
  یعلمون: {meaningUr: 'وہ سب جانتے ہیں', formUr: 'فعل مضارع جمع'},
  تعلمون: {meaningUr: 'تم سب جانتے ہو', formUr: 'فعل مضارع مخاطب'},
  اعلم: {meaningUr: 'سب سے زیادہ جاننے والا / میں جانتا ہوں', formUr: 'اسمِ تفضیل / مضارع'},
  معلم: {meaningUr: 'سکھانے والا / استاد', formUr: 'اسمِ فاعل (بابِ تفعیل)'},
  تعلیم: {meaningUr: 'سکھانا / تربیت دینا', formUr: 'مصدر (بابِ تفعیل)'},

  // ک ت ب
  کتاب: {meaningUr: 'لکھی ہوئی چیز / کتابِ الٰہی', formUr: 'فِعَال (اسم)'},
  کتب: {meaningUr: 'اس نے لکھا / مقرر کیا', formUr: 'فعل ماضی'},
  کاتب: {meaningUr: 'لکھنے والا / منشی', formUr: 'اسمِ فاعل'},
  مکتوب: {meaningUr: 'لکھا ہوا / تحریر شدہ', formUr: 'اسمِ مفعول'},
  یکتب: {meaningUr: 'وہ لکھتا ہے', formUr: 'فعل مضارع'},

  // ح م د
  الحمد: {meaningUr: 'تمام تعریف اور شکر', formUr: 'مصدر (معرف باللام)'},
  حمد: {meaningUr: 'تعریف و ثنا کرنا', formUr: 'مصدر'},
  حمید: {meaningUr: 'قابلِ تعریف / ستودہ', formUr: 'فَعِيل'},
  محمد: {meaningUr: 'جس کی بار بار اور خوب تعریف کی جائے', formUr: 'اسمِ مفعول (تفعیل)'},
  احمد: {meaningUr: 'سب سے زیادہ تعریف کرنے والا', formUr: 'اسمِ تفضیل'},
  محمودا: {meaningUr: 'پسندیدہ و ستودہ مقام', formUr: 'اسمِ مفعول'},

  // ر ح م
  الرحمن: {meaningUr: 'بے حد اور عام مہربان (صفتِ الٰہی)', formUr: 'فَعْلَان (مبالغہ)'},
  الرحیم: {meaningUr: 'ہمیشہ اور خاص رحم فرمانے والا', formUr: 'فَعِيل (مبالغہ)'},
  رحمہ: {meaningUr: 'رحمت، مہربانی، شفقت', formUr: 'مصدر / اسم'},
  ارحم: {meaningUr: 'سب سے زیادہ رحم کرنے والا', formUr: 'اسمِ تفضیل'},

  // س ل م
  سلام: {meaningUr: 'سلامتی، امن و سکون', formUr: 'مصدر / اسم'},
  اسلام: {meaningUr: 'خدا کے آگے سپردگی / دینِ اسلام', formUr: 'مصدر (افعال)'},
  مسلم: {meaningUr: 'فرمانبردار / امن والا', formUr: 'اسمِ فاعل (افعال)'},
  سلیم: {meaningUr: 'بے عیب، سالم اور پاک دل', formUr: 'فَعِيل'},

  // ا م ن
  ایمان: {meaningUr: 'سچا یقین اور دل سے تصدیق', formUr: 'مصدر (افعال)'},
  مومن: {meaningUr: 'ایمان لانے والا / امن دینے والا', formUr: 'اسمِ فاعل (افعال)'},
  امانہ: {meaningUr: 'دیانت داری اور سپرد کی گئی ذمہ داری', formUr: 'اسم / مصدر'},

  // ص ب ر / ش ک ر / ذ ک ر
  صبر: {meaningUr: 'ثابت قدمی، برداشت اور حوصلہ', formUr: 'مصدر'},
  الصابرین: {meaningUr: 'صبر کرنے والے (جمع)', formUr: 'اسمِ فاعل جمع'},
  اصبروا: {meaningUr: 'تم سب صبر کرو', formUr: 'فعل امر جمع'},
  صبور: {meaningUr: 'نہایت صبر کرنے والا', formUr: 'فَعُول (مبالغہ)'},
  شکر: {meaningUr: 'قدردانی اور احسان مندی', formUr: 'مصدر'},
  شاکرا: {meaningUr: 'شکر ادا کرنے والا', formUr: 'اسمِ فاعل'},
  شکور: {meaningUr: 'بہت قدردان / شکر گزار', formUr: 'فَعُول (مبالغہ)'},
  اشکروا: {meaningUr: 'تم سب شکر کرو', formUr: 'فعل امر جمع'},
  ذکر: {meaningUr: 'یاد، نصیحت، تذکرہ', formUr: 'مصدر'},
  ذکری: {meaningUr: 'باعثِ عبرت یاددہانی', formUr: 'اسمِ مصدر'},
  تذکرون: {meaningUr: 'تم سب نصیحت پکڑتے ہو', formUr: 'فعل مضارع جمع'},
  مذکر: {meaningUr: 'نصیحت کرنے والا', formUr: 'اسمِ فاعل (تفعیل)'},

  // Common extra forms
  فتح: {meaningUr: 'کھلنا، کامیابی اور فیصلہ', formUr: 'مصدر'},
  الفاتحہ: {meaningUr: 'کھولنے والی / آغاز کرنے والی', formUr: 'اسمِ فاعل مؤنث'},
  الفتاح: {meaningUr: 'مشکلیں کھولنے اور فیصلہ کرنے والا', formUr: 'فَعَّال (مبالغہ)'},
  قبلہ: {meaningUr: 'عبادت کا رخ / قبلہ', formUr: 'اسم'},
  تقبل: {meaningUr: 'قبول فرما لے', formUr: 'فعل امر (تفعل)'},
  قبل: {meaningUr: 'پہلے / آگے', formUr: 'ظرف'},
  متقابلین: {meaningUr: 'آمنے سامنے بیٹھے ہوئے', formUr: 'اسمِ فاعل جمع (تفاعل)'},
  اطیعوا: {meaningUr: 'تم سب فرمانبرداری کرو', formUr: 'فعل امر (افعال)'},
  مطاع: {meaningUr: 'جس کی اطاعت کی جائے', formUr: 'اسمِ مفعول (افعال)'},
  تطوع: {meaningUr: 'خوشی سے نفلی نیکی کرے', formUr: 'فعل ماضی (تفعل)'},
  غالب: {meaningUr: 'چھا جانے والا / جیتنے والا', formUr: 'اسمِ فاعل'},
  تغلب: {meaningUr: 'وہ غالب آتی ہے', formUr: 'فعل مضارع'},
  الغالبون: {meaningUr: 'کامیاب و غالب لوگ', formUr: 'اسمِ فاعل جمع'},
  عفو: {meaningUr: 'بہت معاف کرنے والا / درگزر', formUr: 'فَعُول / مصدر'},
  اعفوا: {meaningUr: 'تم معاف کر دو', formUr: 'فعل امر جمع'},
  العفو: {meaningUr: 'معافی اور ضرورت سے زائد مال', formUr: 'مصدر / اسم'},
  یرفع: {meaningUr: 'وہ بلند کرتا ہے', formUr: 'فعل مضارع'},
  مرفوعہ: {meaningUr: 'بلند کی گئی / باعزت', formUr: 'اسمِ مفعول مؤنث'},
  رفیع: {meaningUr: 'بلند درجے والا', formUr: 'فَعِيل'},
  یتدبرون: {meaningUr: 'وہ گہرا غور و تدبر کرتے ہیں', formUr: 'فعل مضارع (تفعل)'},
  یدبر: {meaningUr: 'وہ انتظام و تدبیر فرماتا ہے', formUr: 'فعل مضارع (تفعیل)'},
  دبرا: {meaningUr: 'پیٹھ / پیچھے کی طرف', formUr: 'اسم / ظرف'},
  یسرا: {meaningUr: 'آسانی اور سہولت', formUr: 'مصدر'},
  یسر: {meaningUr: 'آسان فرما دے', formUr: 'فعل امر (تفعیل)'},
  تیسر: {meaningUr: 'آسان ہو جائے', formUr: 'فعل ماضی (تفعل)'},
  عسر: {meaningUr: 'مشکل اور تنگی', formUr: 'مصدر'},
  عسیر: {meaningUr: 'نہایت سخت / دشوار', formUr: 'فَعِيل'},
  یقین: {meaningUr: 'بے شک و پختہ اعتماد', formUr: 'مصدر'},
  یوقنون: {meaningUr: 'وہ مکمل یقین رکھتے ہیں', formUr: 'فعل مضارع (افعال)'},
};

const EXACT_DIACRITIC_MAP = new Map<string, {meaningUr: string; formUr: string}>();
for (const [k, v] of Object.entries(RAW_EXACT_DIACRITIC_MEANINGS)) {
  const fullKey = normalizeKeepDiacritics(k);
  const coreKey = normalizeKeepCoreDiacritics(k);
  if (!EXACT_DIACRITIC_MAP.has(fullKey)) EXACT_DIACRITIC_MAP.set(fullKey, v);
  if (!EXACT_DIACRITIC_MAP.has(coreKey)) EXACT_DIACRITIC_MAP.set(coreKey, v);
}

const NORMALIZED_FORM_MAP = new Map<string, {meaningUr: string; formUr: string}>();
for (const [k, v] of Object.entries(RAW_FORM_MEANINGS)) {
  const key = stripArabicDiacritics(k);
  if (!NORMALIZED_FORM_MAP.has(key)) {
    NORMALIZED_FORM_MAP.set(key, v);
  }
}

/**
 * Infers a clear grammatical form label & Urdu meaning for ANY Quranic word derived from a root.
 * Checks diacritic/hamza/shadda-exact entries first to prevent collisions like عَلِمَ vs عَلَّمَ or آمَنَ vs أَمْنٌ.
 */
export function explainQuranicWord(wordAr: string, rootMeaningShort: string): RootDerivedForm {
  const trimmed = wordAr.trim();

  // 1) Exact diacritic + hamza + shadda match (prevents عَلِمَ/عَلَّمَ, آمَنَ/أَمْنٌ, كَتَبَ/كُتِبَ collisions)
  const exactDia =
    EXACT_DIACRITIC_MAP.get(normalizeKeepDiacritics(trimmed)) ||
    EXACT_DIACRITIC_MAP.get(normalizeKeepCoreDiacritics(trimmed));
  if (exactDia) {
    return {wordAr, meaningUr: exactDia.meaningUr, formUr: exactDia.formUr};
  }

  // Also check unprefixed (without leading ال) in diacritic-exact map
  const noAlDia = trimmed.replace(/^الْ?/, '');
  if (noAlDia !== trimmed) {
    const exactNoAl =
      EXACT_DIACRITIC_MAP.get(normalizeKeepDiacritics(noAlDia)) ||
      EXACT_DIACRITIC_MAP.get(normalizeKeepCoreDiacritics(noAlDia));
    if (exactNoAl) {
      return {wordAr, meaningUr: exactNoAl.meaningUr, formUr: exactNoAl.formUr};
    }
  }

  // 2) Diacritic-free match ONLY when input has no ambiguous shadda/hamza conflict
  const hasShadda = /\u0651/.test(trimmed);
  const hasMaddaAlif = /آ/.test(trimmed);
  const hasDammaFirst = /^.\u064F/.test(trimmed);
  const clean = stripArabicDiacritics(trimmed).replace(/^و|^ف/, '');
  const noAl = clean.replace(/^ال/, '');
  if (!hasShadda && !hasMaddaAlif && !hasDammaFirst) {
    const exact =
      NORMALIZED_FORM_MAP.get(stripArabicDiacritics(trimmed)) ||
      NORMALIZED_FORM_MAP.get(clean) ||
      NORMALIZED_FORM_MAP.get(noAl);
    if (exact) {
      return {wordAr, meaningUr: exact.meaningUr, formUr: exact.formUr};
    }
  }

  const base = rootMeaningShort.split(/[،,]/)[0].trim();

  // Inspect original hamza & noun markers BEFORE stripping diacritics
  const rawNoAl = trimmed.replace(/^الْ?/, '');
  const startsWithHamzaFathaOrKasra = /^[أإآ]/.test(rawNoAl);
  const endsWithTaaMarbuta = /[ةۃ][\u064B-\u0652]*$/.test(rawNoAl);
  const hasTanween = /[\u064B\u064C\u064D]/.test(rawNoAl);
  const startsWithDammaMim = /^م\u064F/.test(rawNoAl);

  // 3) High-precision Arabic morphological pattern rules (order matters!)
  // Form X: استفعال / يستفعل / تستفعل
  if (/^است/.test(noAl) && !startsWithHamzaFathaOrKasra && noAl.length >= 6) {
    return {wordAr, meaningUr: `${base} طلب کرنا / چاہنا`, formUr: 'بابِ استفعال'};
  }
  if (/^یست/.test(noAl) && noAl.length >= 6) {
    return {wordAr, meaningUr: `وہ ${base} طلب کرتا ہے`, formUr: 'مضارع (استفعال)'};
  }
  if (/^تست/.test(noAl) && noAl.length >= 6) {
    return {wordAr, meaningUr: `تم ${base} طلب کرتے ہو`, formUr: 'مضارع مخاطب (استفعال)'};
  }

  // Form VII (اِنْفَعَلَ / اِنْفِعَال): ONLY when NOT starting with hamza أ/إ/آ (prevents أَنْعَمْتَ / الْأَنْصَارُ)
  if (
    /^ان/.test(noAl) &&
    !startsWithHamzaFathaOrKasra &&
    !hasTanween &&
    !/[ون|ین]$/.test(noAl) &&
    noAl.length >= 5
  ) {
    return {wordAr, meaningUr: `خود بخود ${base} ہو جانا`, formUr: 'بابِ انفعال'};
  }

  // Form IV verb with hamza أَ + ن/م/ف... + تَ / ـوا
  if (/^أ/.test(rawNoAl) && /ت[\u064E\u0650\u064F]?$/.test(rawNoAl)) {
    return {wordAr, meaningUr: `بابِ افعال: ${base} عطا کرنا / کرنا`, formUr: 'فعل ماضی (بابِ افعال)'};
  }

  // Form II masdar on تَفْعِيل (تَنْزِيلٌ، تَقْدِيرٌ، تَفْصِيلًا) — MUST precede /^ت/ verb rule!
  if (
    /^ت/.test(noAl) &&
    (noAl.length === 5 || (noAl.length === 6 && noAl.endsWith('ا'))) &&
    noAl[3] === 'ی'
  ) {
    return {wordAr, meaningUr: `${base} کی تفصیل / عمل (بابِ تفعیل)`, formUr: 'مصدر (بابِ تفعیل)'};
  }

  // Intensive adjective فَعَّال (شَدّہ + الف before final radical, e.g. تَوَّاب، غَفَّار)
  if (hasShadda && noAl.length === 4 && noAl[2] === 'ا') {
    return {wordAr, meaningUr: `نہایت اور بار بار ${base} والا`, formUr: 'مبالغہ (فَعَّال)'};
  }

  // Active participle فَاعِل (e.g. مَالِكِ، تَائِب، نَاصِر) — MUST precede /^م/, /^ن/, /^ت/ rules!
  if (noAl.length === 4 && noAl[1] === 'ا' && !hasTanween && !endsWithTaaMarbuta) {
    return {wordAr, meaningUr: `${base} کرنے والا`, formUr: 'اسمِ فاعل (فَاعِل)'};
  }
  if (noAl.length === 4 && noAl[1] === 'ا') {
    return {wordAr, meaningUr: `${base} کرنے والا`, formUr: 'اسمِ فاعل (فَاعِل)'};
  }

  // فَعِيل (e.g. نَصِيرٌ، نَعِيمٌ، بَصِيرٌ، سَمِيعٌ) — MUST precede /^ن/, /^ت/, /^م/ rules!
  if (noAl.length === 4 && noAl[2] === 'ی') {
    return {wordAr, meaningUr: `${base} والا / دائمی صفت`, formUr: 'صفت (فَعِيل)'};
  }

  // Nouns ending in taa marbuta (ة / ۃ): NEVER classify as imperfect verbs (fixes نِعْمَةٌ، تَوْبَةٌ، دَعْوَةٌ)
  if (endsWithTaaMarbuta) {
    if (/^م/.test(noAl) && noAl.length >= 4) {
      return {wordAr, meaningUr: `${base} (مصدرِ میمی / کیفیت)`, formUr: 'مصدرِ میمی / اسم'};
    }
    return {wordAr, meaningUr: `${base} (اسم / مصدر)`, formUr: 'اسم / مصدر مؤنث'};
  }

  // Plural active/passive participles
  if (startsWithDammaMim && /(ون|ین)$/.test(noAl)) {
    return {wordAr, meaningUr: `${base} کرنے والے (جمع)`, formUr: 'اسمِ فاعل جمع'};
  }
  if (/^م/.test(noAl) && /و.$/.test(noAl) && noAl.length >= 5) {
    return {wordAr, meaningUr: `جس کے ساتھ ${base} کیا گیا ہو`, formUr: 'اسمِ مفعول'};
  }
  if (/^م/.test(noAl) && noAl.length >= 4 && !hasTanween && noAl[1] !== 'ا') {
    return {wordAr, meaningUr: `${base} کی جگہ / ذریعہ یا فاعل`, formUr: 'اسمِ ظرف / فاعل'};
  }

  // Imperfect verbs (only when NOT carrying noun tanween!)
  if (!hasTanween) {
    if (/^یت/.test(noAl)) {
      return {wordAr, meaningUr: `وہ ${base} کی طرف متوجہ ہوتا ہے`, formUr: 'مضارع (تفعل/تفاعل)'};
    }
    if (/^ی/.test(noAl) && /(ون|وا)$/.test(noAl)) {
      return {wordAr, meaningUr: `وہ سب ${base} کرتے ہیں / کریں`, formUr: 'مضارع جمع غائب'};
    }
    if (/^ی/.test(noAl) && noAl.length >= 4) {
      return {wordAr, meaningUr: `وہ ${base} کرتا ہے / کرے گا`, formUr: 'فعل مضارع غائب'};
    }
    if (/^ت/.test(noAl) && /(ون|وا)$/.test(noAl)) {
      return {wordAr, meaningUr: `تم سب ${base} کرتے ہو / کرو`, formUr: 'مضارع جمع مخاطب'};
    }
    if (/^ت/.test(noAl) && noAl.length >= 4 && !hasShadda) {
      return {wordAr, meaningUr: `تم / وہ (مؤنث) ${base} کرتی ہے`, formUr: 'فعل مضارع'};
    }
    if (/^ن/.test(noAl) && noAl.length >= 4) {
      return {wordAr, meaningUr: `ہم ${base} کرتے ہیں`, formUr: 'مضارع متکلم (ہم)'};
    }
  }

  // Imperatives, comparatives, plurals, فَعُول
  if (/^ا/.test(noAl) && !startsWithHamzaFathaOrKasra && /وا$/.test(noAl)) {
    return {wordAr, meaningUr: `تم سب ${base} کرو`, formUr: 'فعل امر جمع'};
  }
  if (/^[أا]/.test(rawNoAl) && noAl.length === 4 && !hasTanween) {
    return {wordAr, meaningUr: `زیادہ ${base} والا / بابِ افعال`, formUr: 'اسمِ تفضیل / افعال'};
  }
  if (/^(?!ان)/.test(noAl) && (/(ون|ین)$/.test(noAl))) {
    return {wordAr, meaningUr: `${base} والے (جمع)`, formUr: 'اسم جمع'};
  }
  if (/ات$/.test(noAl)) {
    return {wordAr, meaningUr: `${base} کی کثرت / جمع`, formUr: 'جمع مؤنث'};
  }
  if (noAl.length === 4 && noAl[2] === 'و' && !endsWithTaaMarbuta) {
    return {wordAr, meaningUr: `نہایت ${base} والا / مصدر`, formUr: 'فَعُول / فُعُول'};
  }
  return {
    wordAr,
    meaningUr: `${base} کا قرآنی مفہوم`,
    formUr: 'مشتق قرآنی کلمہ',
  };
}

/**
 * Generates a structured prefix/pattern table for ANY 3-letter root (for interactive root study).
 */
export function buildMorphologyPatternTable(
  rootAr: string,
  meaningUr: string,
): Array<{labelUr: string; prefixUr: string; patternAr: string; sampleAr: string; meaningUr: string}> {
  const letters = rootAr.replace(/[\-\s]+/g, ' ').trim().split(' ').filter(Boolean);
  const f = letters[0] || 'ف';
  const a = letters[1] || 'ع';
  const l = letters[2] || 'ل';
  const base = meaningUr.split(/[،,]/)[0].trim();

  return [
    {labelUr: 'مادہ / ماضی (بنیادی)', prefixUr: 'بغیر سابقہ', patternAr: 'فَعَلَ', sampleAr: `${f}َ${a}َ${l}َ`, meaningUr: `بنیادی مفہوم: ${base} (اس نے یہ عمل کیا)`},
    {labelUr: 'فعل مضارع (غائب)', prefixUr: 'شروع میں «ي»', patternAr: 'يَفْعَلُ', sampleAr: `يَ${f}ْ${a}َ${l}ُ`, meaningUr: `وہ ${base} کرتا ہے یا کرے گا`},
    {labelUr: 'فعل مضارع (ہم)', prefixUr: 'شروع میں «ن»', patternAr: 'نَفْعَلُ', sampleAr: `نَ${f}ْ${a}َ${l}ُ`, meaningUr: `ہم ${base} کرتے ہیں یا کریں گے`},
    {labelUr: 'فعل مضارع (تم)', prefixUr: 'شروع میں «ت»', patternAr: 'تَفْعَلُ', sampleAr: `تَ${f}ْ${a}َ${l}ُ`, meaningUr: `تم / آپ ${base} کرتے ہیں`},
    {labelUr: 'فعل مضارع (میں) / تفضیل', prefixUr: 'شروع میں «أ / ا»', patternAr: 'أَفْعَلُ', sampleAr: `أَ${f}ْ${a}َ${l}ُ`, meaningUr: `میں ${base} کرتا ہوں — یا سب سے زیادہ ${base}`},
    {labelUr: 'اسمِ فاعل (کرنے والا)', prefixUr: 'الف کا اضافہ', patternAr: 'فَاعِلٌ', sampleAr: `${f}َا${a}ِ${l}ٌ`, meaningUr: `${base} کرنے والا شخص یا چیز`},
    {labelUr: 'اسمِ مفعول (جس پر کام ہو)', prefixUr: 'شروع میں «م»', patternAr: 'مَفْعُولٌ', sampleAr: `مَ${f}ْ${a}ُو${l}ٌ`, meaningUr: `جس کے ساتھ ${base} کیا گیا ہو`},
    {labelUr: 'صفتِ مشبہ / مبالغہ', prefixUr: 'درمیان میں «ی»', patternAr: 'فَعِيلٌ', sampleAr: `${f}َ${a}ِي${l}ٌ`, meaningUr: `ہمیشہ اور گہرے طور پر ${base}`},
    {labelUr: 'بابِ تفعیل (کثرت / سکھانا)', prefixUr: 'وسطی حرف پر تشدید', patternAr: 'فَعَّلَ', sampleAr: `${f}َ${a}ّ${a}َ${l}َ`, meaningUr: `${base} کو خوب، بار بار یا کسی اور میں پیدا کرنا`},
    {labelUr: 'بابِ استفعال (طلب کرنا)', prefixUr: 'شروع میں «استـ»', patternAr: 'اِسْتَفْعَلَ', sampleAr: `اِسْتَ${f}ْ${a}َ${l}َ`, meaningUr: `${base} مانگنا، طلب کرنا یا تلاش کرنا`},
    {labelUr: 'اسمِ ظرف / آلہ', prefixUr: 'شروع میں «مَ / مِ»', patternAr: 'مَفْعَلٌ', sampleAr: `مَ${f}ْ${a}َ${l}ٌ`, meaningUr: `${base} کی جگہ، وقت یا ذریعہ`},
  ];
}

export interface DetailedPrefixItem {
  affixLabelUr: string;
  wordAr: string;
  meaningUr: string;
  explanationUr: string;
}

/**
 * Produces an explicit, beginner-friendly explanation of how prefixes/suffixes
 * (ا/أ، ي، ن، ت، م، استـ، انـ، ون/ین/ات/ۃ) change THIS specific root's word & meaning.
 */
export function buildDetailedPrefixGuide(
  rootAr: string,
  meaningUr: string,
): DetailedPrefixItem[] {
  const letters = rootAr.replace(/[\-\s]+/g, ' ').trim().split(' ').filter(Boolean);
  const f = letters[0] || 'ف';
  const a = letters[1] || 'ع';
  const l = letters[2] || 'ل';
  const base = meaningUr.split(/[،,]/)[0].trim();

  return [
    {
      affixLabelUr: 'شروع میں الف / ہمزہ (أ / ا)',
      wordAr: `أَ${f}ْ${a}َ${l}ُ / أَ${f}ْ${a}َ${l}َ`,
      meaningUr: `میں ${base} کرتا ہوں — یا سب سے زیادہ ${base}`,
      explanationUr: `اگر اس مادے (${rootAr}) سے پہلے «أ» لگے تو مضارع میں «میں» کا مطلب دیتا ہے، اسمِ تفضیل میں «سب سے زیادہ ${base}»، اور بابِ افعال (أَ${f}ْ${a}َ${l}َ) میں کسی دوسرے میں ${base} پیدا کرنے یا کروانے کا مفہوم بنتا ہے۔`,
    },
    {
      affixLabelUr: 'شروع میں «ي» (یا)',
      wordAr: `يَ${f}ْ${a}َ${l}ُ / يَ${f}ْ${a}َ${l}ُونَ`,
      meaningUr: `وہ ${base} کرتا ہے / وہ سب ${base} کرتے ہیں`,
      explanationUr: `مادے سے پہلے «يَ» لگانے سے کام حال یا مستقبل میں کسی غائب مذکر («وہ») کی طرف منسوب ہو جاتا ہے۔ آخر میں «ون» لگ جائے تو جمع «وہ سب» کا معنی بن جاتا ہے۔`,
    },
    {
      affixLabelUr: 'شروع میں «ن» (نون)',
      wordAr: `نَ${f}ْ${a}َ${l}ُ`,
      meaningUr: `ہم ${base} کرتے ہیں یا کریں گے`,
      explanationUr: `مادے سے پہلے «نَ» لگانے سے «ہم» کا مفہوم پیدا ہوتا ہے (جمع متکلم)؛ قرآن میں یہ دعا، عہد یا اللہ کی شان و عظمت کے بیان کے لیے بکثرت آتا ہے۔`,
    },
    {
      affixLabelUr: 'شروع میں «ت» (تاء)',
      wordAr: `تَ${f}ْ${a}َ${l}ُ / تَ${f}َ${a}ّ${a}َ${l}َ`,
      meaningUr: `تم ${base} کرتے ہو — یا کوشش سے ${base} کرنا`,
      explanationUr: `«تَ» سے مخاطب («تم / آپ») یا مؤنث غائب بنتا ہے، اور اگر بابِ تفعل (تَ${f}َ${a}ّ${a}َ${l}َ) ہو تو بتدریج، توجہ اور کوشش کے ساتھ ${base} اپنانے کا مفہوم ظاہر ہوتا ہے۔`,
    },
    {
      affixLabelUr: 'شروع میں «م» (میم)',
      wordAr: `مَ${f}ْ${a}ُو${l}ٌ / مُ${f}َ${a}ِّ${l}ٌ / مَ${f}ْ${a}َ${l}ٌ`,
      meaningUr: `مفعول، فاعل یا ${base} کی جگہ / ذریعہ`,
      explanationUr: `«مَ» یا «مُ» سے تین اہم اسم بنتے ہیں: (1) «مَ${f}ْ${a}ُو${l}ٌ» جس پر ${base} واقع ہو، (2) «مُ${f}َ${a}ِّ${l}ٌ» جو ${base} کرے یا کرائے، (3) «مَ${f}ْ${a}َ${l}ٌ» جو ${base} کی جگہ یا وقت بتائے۔`,
    },
    {
      affixLabelUr: 'شروع میں «استـ»',
      wordAr: `اِسْتَ${f}ْ${a}َ${l}َ / یَسْتَ${f}ْ${a}ِ${l}ُ`,
      meaningUr: `${base} طلب کرنا یا مانگنا`,
      explanationUr: `جب مادے سے پہلے «استـ» آ جائے تو معنی «خود ${base} مانگنا، چاہنا یا تلاش کرنا» ہو جاتا ہے (بابِ استفعال)۔`,
    },
    {
      affixLabelUr: 'شروع میں «انـ»',
      wordAr: `اِنْ${f}َ${a}َ${l}َ / اِنْ${f}ِ${a}َا${l}ٌ`,
      meaningUr: `خود بخود ${base} ہو جانا / اثر لینا`,
      explanationUr: `«انـ» لگانے سے فعل میں قبولِ اثر اور خود بخود واقع ہونے کی کیفیت (مطاوعت) پیدا ہو جاتی ہے۔`,
    },
    {
      affixLabelUr: 'آخر میں «ون / ین / ات / ۃ»',
      wordAr: `${f}َا${a}ِ${l}ُونَ / ${f}َ${a}َ${l}َاتٌ / ${f}َ${a}ْ${l}َةٌ`,
      meaningUr: `جمع مذکر، جمع مؤنث یا اسمِ وحدت`,
      explanationUr: `آخر میں «ون / ین» جمع مذکر (${base} والے)، «ات» جمع مؤنث اور «ۃ» واحد اسم یا کیفیت (${base} کی ایک صورت / مصدر) بناتی ہے۔`,
    },
  ];
}
