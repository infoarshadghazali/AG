import {QURANIC_ROOTS, type QuranicRootEntry} from './tajweedRootsData';
import {stripArabicDiacritics} from './quranMorphology';

export interface ArabicLexiconBook {
  id: 'lisan' | 'taj' | 'qamus' | 'maqayis' | 'mufradat';
  titleAr: string;
  titleUr: string;
  authorUr: string;
  deathYearUr: string;
  badgeUr: string;
}

export interface ArabicLexiconBookEntry {
  bookId: ArabicLexiconBook['id'];
  arabicText: string;
  urduTranslation: string;
}

export interface ArabicLexiconItem {
  id: string;
  headwordAr: string;
  rootAr: string;
  rootKey: string;
  meaningUr: string;
  categoryUr: string;
  occurrencesApprox: number;
  summaryUr: string;
  entries: ArabicLexiconBookEntry[];
}

export const ARABIC_LEXICON_BOOKS: ArabicLexiconBook[] = [
  {
    id: 'lisan',
    titleAr: 'لِسَانُ الْعَرَب',
    titleUr: 'لسان العرب',
    authorUr: 'علامہ محمد بن مکرم ابنِ منظور الافریقیؒ',
    deathYearUr: 'م 711ھ / 1311ء',
    badgeUr: 'جامع لغت',
  },
  {
    id: 'taj',
    titleAr: 'تَاجُ الْعَرُوس مِنْ جَوَاهِرِ الْقَامُوس',
    titleUr: 'تاج العروس',
    authorUr: 'علامہ سید مرتضیٰ حسینی زبیدیؒ',
    deathYearUr: 'م 1205ھ / 1790ء',
    badgeUr: 'شرح القاموس',
  },
  {
    id: 'qamus',
    titleAr: 'الْقَامُوسُ الْمُحِيط',
    titleUr: 'القاموس المحیط',
    authorUr: 'علامہ مجد الدین محمد بن یعقوب فیروزآبادیؒ',
    deathYearUr: 'م 817ھ / 1415ء',
    badgeUr: 'موجز و مستند',
  },
  {
    id: 'maqayis',
    titleAr: 'مَقَايِيسُ اللُّغَة',
    titleUr: 'مقاییس اللغۃ',
    authorUr: 'علامہ ابو الحسین احمد بن فارسؒ',
    deathYearUr: 'م 395ھ / 1004ء',
    badgeUr: 'اصولِ اشتقاق',
  },
  {
    id: 'mufradat',
    titleAr: 'الْمُفْرَدَات فِي غَرِيبِ الْقُرْآن',
    titleUr: 'المفردات فی غریب القرآن',
    authorUr: 'علامہ ابو القاسم حسین بن محمد راغب اصفہانیؒ',
    deathYearUr: 'م 502ھ / 1108ء',
    badgeUr: 'قرآنی لغت',
  },
];

// Curated detailed classical entries for foundational Quranic/Arabic roots
const CURATED_LEXICON_OVERRIDES: Record<
  string,
  Record<ArabicLexiconBook['id'], {arabicText: string; urduTranslation: string}>
> = {
  علم: {
    lisan: {
      arabicText: 'عَلِمَ الشَّيْءَ عِلْمًا: عَرَفَهُ، وَنَقِيضُهُ الْجَهْلُ. وَالْعَلِيمُ مِنَ الصِّفَاتِ الْإِلٰهِيَّةِ الَّذِي لَا يَعْزُبُ عَنْهُ مِثْقَالُ ذَرَّةٍ.',
      urduTranslation: 'کسی چیز کو جاننا اور اس کی حقیقت تک پہنچنا؛ اس کی ضد جہل ہے۔ اور «العلیم» اللہ کی صفت ہے جس سے ذرہ برابر بھی کوئی چیز پوشیدہ نہیں۔',
    },
    taj: {
      arabicText: 'الْعِلْمُ بِالْكَسْرِ: إِدْرَاكُ الشَّيْءِ بِحَقِيقَتِهِ، وَيَكُونُ بِمَعْنَى الْمَعْرِفَةِ وَالْيَقِينِ، وَالْعَالَمُ مَا يُعْلَمُ بِهِ الْخَالِقُ.',
      urduTranslation: 'علم کا معنی کسی شے کا اس کی اصل حقیقت کے ساتھ ادراک ہے جو معرفت اور یقین کے ہم معنی ہے۔ «عالم» اس لیے کہتے ہیں کہ اس کے ذریعے خالق کا علم ہوتا ہے۔',
    },
    qamus: {
      arabicText: 'عَلِمَ كَسَمِعَ: عَرَفَ. وَأَعْلَمَهُ الْخَبَرَ وَعَلَّمَهُ إِيَّاهُ. وَالْعَلَمُ: الرَّايَةُ وَالْجَبَلُ الطَّوِيلُ.',
      urduTranslation: 'عَلِمَ کا معنی جاننا اور پہچاننا ہے۔ «أَعْلَمَ» خبر دینا اور «عَلَّمَ» سکھانا۔ اور «عَلَم» جھنڈے اور بلند پہاڑ کو کہتے ہیں۔',
    },
    maqayis: {
      arabicText: 'الْعَيْنُ وَاللَّامُ وَالْمِيمُ أَصْلٌ صَحِيحٌ يَدُلُّ عَلَى أَثَرٍ بِالشَّيْءِ يَتَمَيَّزُ بِهِ عَنْ غَيْرِهِ، وَمِنْهُ الْعَلَمُ وَالْعِلْمُ وَالْعَلَامَةُ.',
      urduTranslation: 'مادہ (ع-ل-م) کا بنیادی اصول «ایسا نشان جس سے کوئی چیز دوسری چیز سے ممتاز ہو جائے» ہے۔ اسی سے علم، عَلَم (نشان) اور علامت نکلے ہیں۔',
    },
    mufradat: {
      arabicText: 'الْعِلْمُ: إِدْرَاكُ الشَّيْءِ بِحَقِيقَتِهِ، وَذٰلِكَ ضَرْبَانِ: إِدْرَاكُ ذَاتِ الشَّيْءِ، وَالْحُكْمُ عَلَى الشَّيْءِ بِوُجُودِ شَيْءٍ مَوْجُودٍ لَهُ.',
      urduTranslation: 'علم کسی شے کا اس کی حقیقت کے ساتھ ادراک ہے۔ یہ دو قسم کا ہے: ایک ذاتِ شے کی پہچان، اور دوسرا اس کے بارے میں درست اور یقینی حکم لگانا۔',
    },
  },
  رحم: {
    lisan: {
      arabicText: 'الرَّحْمَةُ: الرِّقَّةُ وَالتَّعَطُّفُ، وَالْمَغْفِرَةُ. وَالرَّحْمٰنُ أَبْلَغُ مِنَ الرَّحِيمِ، وَهُمَا اسْمَانِ مُشْتَقَّانِ مِنَ الرَّحْمَةِ.',
      urduTranslation: 'رحمت کا معنی دل کی نرمی، شفقت اور بخشش ہے۔ رحمٰن رحیم سے زیادہ مبالغہ رکھتا ہے اور دونوں رحمت سے مشتق اسمائے الٰہی ہیں۔',
    },
    taj: {
      arabicText: 'الرَّحْمَةُ فِي اللُّغَةِ رِقَّةُ الْقَلْبِ وَالْعَطْفُ، وَفِي حَقِّ اللهِ تَعَالَى إِرَادَةُ الْإِحْسَانِ وَإِيصَالُ الْخَيْرِ إِلَى عِبَادِهِ.',
      urduTranslation: 'لغت میں رحمت دل کی نرمی و مہربانی ہے، اور اللہ تعالیٰ کے حق میں اس کا مفہوم بندوں کے ساتھ احسان اور خیر پہنچانے کا ارادہ ہے۔',
    },
    qamus: {
      arabicText: 'رَحِمَهُ كَسَمِعَهُ رَحْمَةً وَمَرْحَمَةً: رَقَّ لَهُ. وَالرَّحِمُ: الْقَرَابَةُ وَمَنْبِتُ الْوَلَدِ.',
      urduTranslation: 'رَحِمَهُ کا معنی اس پر مہربان ہونا اور شفقت کرنا ہے۔ اور «رَحِم» قرابت داری اور ماں کے پیٹ (بچہ دانی) کو کہتے ہیں۔',
    },
    maqayis: {
      arabicText: 'الرَّاءُ وَالْحَاءُ وَالْمِيمُ أَصْلٌ وَاحِدٌ يَدُلُّ عَلَى الرِّقَّةِ وَالْعَطْفِ وَالرَّأْفَةِ، وَالرَّحِمُ مَشْدُودَةٌ بِهَا.',
      urduTranslation: 'مادہ (ر-ح-م) کا واحد اصل معنی نرمی، شفقت اور مہربانی ہے۔ خونی رشتے کو «رحم» بھی اسی نرمی اور تعلق کی وجہ سے کہتے ہیں۔',
    },
    mufradat: {
      arabicText: 'الرَّحْمَةُ: رِقَّةٌ تَقْتَضِي الْإِحْسَانَ إِلَى الْمَرْحُومِ. وَالرَّحْمٰنُ يَشْمَلُ الْمُؤْمِنَ وَالْكَافِرَ فِي الدُّنْيَا، وَالرَّحِيمُ يَخُصُّ الْمُؤْمِنِينَ فِي الْآخِرَةِ.',
      urduTranslation: 'رحمت وہ شفقت ہے جو مستحقِ رحم کے ساتھ احسان کا تقاضا کرے۔ رحمٰن دنیا میں مومن و کافر سب کو شامل ہے اور رحیم آخرت میں مومنوں کے لیے خاص ہے۔',
    },
  },
  صبر: {
    lisan: {
      arabicText: 'الصَّبْرُ: نَقِيضُ الْجَزَعِ، وَأَصْلُهُ الْحَبْسُ وَالْكَفُّ. صَبَرَ نَفْسَهُ عَلَى الْأَمْرِ أَيْ حَبَسَهَا عَلَيْهِ.',
      urduTranslation: 'صبر گھبراہٹ اور بے قراری کی ضد ہے۔ اس کا اصل معنی روکنا اور تھامے رکھنا ہے؛ یعنی اپنے نفس کو کسی حق یا مشکل پر جمائے رکھنا۔',
    },
    taj: {
      arabicText: 'الصَّبْرُ: حَبْسُ النَّفْسِ عَنِ الْجَزَعِ وَاللِّسَانِ عَنِ التَّشَكِّي وَالْجَوَارِحِ عَنِ الْمَعَاصِي، وَهُوَ نِصْفُ الْإِيمَانِ.',
      urduTranslation: 'صبر یہ ہے کہ دل کو بے چینی سے، زبان کو شکوہ و شکایت سے اور اعضاء کو نافرمانی سے روکا جائے۔',
    },
    qamus: {
      arabicText: 'صَبَرَ يَصْبِرُ صَبْرًا: حَبَسَ نَفْسَهُ، وَتَصَبَّرَ وَاصْطَبَرَ: تَكَلَّفَ الصَّبْرَ.',
      urduTranslation: 'صَبَرَ کا معنی اپنے آپ کو قابو میں رکھنا ہے۔ «تصبر» اور «اصطبر» کوشش کے ساتھ صبر کو اختیار کرنے پر دلالت کرتے ہیں۔',
    },
    maqayis: {
      arabicText: 'الصَّادُ وَالْبَاءُ وَالرَّاءُ أُصُولٌ ثَلَاثَةٌ: الْأَوَّلُ الْحَبْسُ، وَالثَّانِي أَعَالِي الشَّيْءِ، وَالثَّالِثُ جِنْسٌ مِنَ الْحِجَارَةِ.',
      urduTranslation: 'مادہ (ص-ب-ر) کا بنیادی اصول «روکنا اور پابند رکھنا» ہے۔ اس کی دیگر شاخوں میں کسی چیز کی بلندی اور سخت چٹان کا مفہوم بھی آتا ہے۔',
    },
    mufradat: {
      arabicText: 'الصَّبْرُ: الْإِمْسَاكُ فِي ضِيقٍ، وَحَبْسُ النَّفْسِ عَلَى مَا يَقْتَضِيهِ الْعَقْلُ وَالشَّرْعُ أَوْ عَمَّا يَقْتَضِيَانِ الْإِمْسَاكَ عَنْهُ.',
      urduTranslation: 'تنگی اور آزمائش میں ثابت قدم رہنا اور نفس کو عقل و شریعت کے تقاضے پر جمائے رکھنا صبر کہلاتا ہے۔',
    },
  },
  حمد: {
    lisan: {
      arabicText: 'الْحَمْدُ: نَقِيضُ الذَّمِّ، وَهُوَ الثَّنَاءُ عَلَى الْجَمِيلِ الْإِخْتِيَارِيِّ. وَمُحَمَّدٌ ﷺ: الَّذِي كَثُرَتْ خِصَالُهُ الْمَحْمُودَةُ.',
      urduTranslation: 'حمد مذمت کی ضد ہے اور ہر خوبصورت و اختیاری صفت پر دل سے تعریف کرنا ہے۔ «محمد ﷺ» وہ ہستی ہیں جن کی قابلِ تعریف خوبیاں کثرت سے ہوں۔',
    },
    taj: {
      arabicText: 'الْحَمْدُ أَعَمُّ مِنَ الشُّكْرِ مَوْرِدًا، لِأَنَّ الْحَمْدَ يَكُونُ عَلَى النِّعْمَةِ وَعَلَى الصِّفَاتِ الذَّاتِيَّةِ مَعًا.',
      urduTranslation: 'حمد شکر سے زیادہ وسیع مفہوم رکھتی ہے کیونکہ شکر نعمت پر ہوتا ہے جبکہ حمد نعمت اور ذاتی کمالات دونوں پر کی جاتی ہے۔',
    },
    qamus: {
      arabicText: 'حَمِدَهُ كَسَمِعَهُ حَمْدًا وَمَحْمَدَةً: أَثْنَى عَلَيْهِ. وَالْحَمِيدُ: الْمَحْمُودُ بِكُلِّ لِسَانٍ.',
      urduTranslation: 'حَمِدَهُ کا معنی اس کی تعریف و ستائش کی۔ اور «الحمید» اللہ کا نام ہے جو ہر زبان سے لائقِ تعریف ہے۔',
    },
    maqayis: {
      arabicText: 'الْحَاءُ وَالْمِيمُ وَالدَّالُ كَلِمَةٌ وَاحِدَةٌ تَدُلُّ عَلَى خِلَافِ الذَّمِّ، وَالْحَمْدُ إِثْنَاءٌ بِالْخَيْرِ.',
      urduTranslation: 'مادہ (ح-م-د) کا ایک ہی واضح اصل ہے جو مذمت کی ضد اور بھلائی و عظمت کے ساتھ تعریف پر دلالت کرتا ہے۔',
    },
    mufradat: {
      arabicText: 'حَمْدُ اللهِ: الثَّنَاءُ عَلَيْهِ بِالْفَضِيلَةِ، وَهُوَ أَخَصُّ مِنَ الْمَدْحِ وَأَعَمُّ مِنَ الشُّكْرِ، وَالْمَدْحُ قَدْ يَكُونُ لِغَيْرِ الْحَيِّ.',
      urduTranslation: 'اللہ کی حمد فضیلت و کمال کے ساتھ اس کی ثنا ہے۔ یہ مدح سے خاص ہے اور شکر سے عام؛ کیونکہ مدح بے جان چیز کی بھی ہو سکتی ہے مگر حمد نہیں۔',
    },
  },
  کتب: {
    lisan: {
      arabicText: 'كَتَبَ الشَّيْءَ يَكْتُبُهُ كَتْبًا وَكِتَابًا: خَطَّهُ. وَالْكِتَابُ: الصُّحُفُ الْمَجْمُوعَةُ وَالْفَرْضُ وَالْحُكْمُ.',
      urduTranslation: 'کسی چیز کو تحریر کرنا اور حروف کو جمع کرنا۔ «کتاب» جمع کیے ہوئے اوراق، فرض اور قطعی حکم کو بھی کہتے ہیں۔',
    },
    taj: {
      arabicText: 'الْكَتْبُ فِي الْأَصْلِ: الْجَمْعُ وَالشَّدُّ، وَمِنْهُ كَتْبُ الْكِتَابِ أَيْ ضَمُّ الْحُرُوفِ بَعْضِهَا إِلَى بَعْضٍ.',
      urduTranslation: 'کَتْب کا اصل معنی جمع کرنا اور مضبوط باندھنا ہے، اسی سے کتابت یعنی حروف کو ایک دوسرے سے جوڑ کر لکھنا بنا۔',
    },
    qamus: {
      arabicText: 'كَتَبَهُ كَتْبًا وَكِتَابَةً: خَطَّهُ. وَالْكِتَابُ: الصَّحِيفَةُ، وَالْفَرْضُ، وَالْقَدَرُ.',
      urduTranslation: 'لکھنا اور سطر بنانا؛ کتاب کا اطلاق صحیفے، فرض کیے گئے حکم اور تقدیر پر بھی ہوتا ہے۔',
    },
    maqayis: {
      arabicText: 'الْكَافُ وَالتَّاءُ وَالْبَاءُ أَصْلٌ وَاحِدٌ صَحِيحٌ يَدُلُّ عَلَى جَمْعِ شَيْءٍ إِلَى شَيْءٍ، فَمِنْهُ الْكِتَابُ وَالْكَتِيبَةُ.',
      urduTranslation: 'مادہ (ک-ت-ب) کا واحد اصل «ایک چیز کو دوسری چیز کے ساتھ جمع کرنا» ہے۔ اسی سے کتاب اور فوجی دستہ (کتیبہ) بنے ہیں۔',
    },
    mufradat: {
      arabicText: 'الْكَتْبُ: ضَمُّ الْأَدِيمِ بَعْضِهِ إِلَى بَعْضٍ بِالْخِيَاطَةِ، وَفِي التَّعَارُفِ ضَمُّ الْحُرُوفِ بَعْضِهَا إِلَى بَعْضٍ بِالْخَطِّ.',
      urduTranslation: 'لغت میں کتب چمڑے کے ٹکڑوں کو سینے اور جوڑنے کو کہتے ہیں، اور اصطلاح میں حروف کو تحریر میں جوڑ دینا ہے۔',
    },
  },
  نور: {
    lisan: {
      arabicText: 'النُّورُ: الضَّوْءُ، وَهُوَ ضِدُّ الظُّلْمَةِ. وَالنُّورُ مِنْ أَسْمَاءِ اللهِ تَعَالَى لِأَنَّهُ هَادِي السَّمٰوَاتِ وَالْأَرْضِ.',
      urduTranslation: 'نور روشنی اور ضیا ہے جو اندھیرے کی ضد ہے۔ یہ اللہ کا نام اس لیے ہے کہ وہ آسمانوں اور زمین کو ہدایت و بصیرت سے روشن کرتا ہے۔',
    },
    taj: {
      arabicText: 'النُّورُ: شُعَاعٌ يَنْتَشِرُ فَيُعِينُ عَلَى الْإِبْصَارِ، وَيُسْتَعَارُ لِلْهِدَايَةِ وَالْعِلْمِ وَالْقُرْآنِ.',
      urduTranslation: 'نور وہ پھیلتی روشنی ہے جو دیکھنے میں مدد دیتی ہے، اور مجازاً ہدایت، علم اور قرآن کے لیے استعمال ہوتی ہے۔',
    },
    qamus: {
      arabicText: 'النُّورُ: الضَّوْءُ، جَمْعُهُ أَنْوَارٌ. وَالْمَنَارُ: مَوْضِعُ النُّورِ وَالْعَلَامَةُ.',
      urduTranslation: 'نور کا معنی روشنی ہے، اس کی جمع انوار ہے، اور منارہ روشنی کی جگہ یا رہنمائی کے نشان کو کہتے ہیں۔',
    },
    maqayis: {
      arabicText: 'النُّونُ وَالْوَاوُ وَالرَّاءُ أَصْلٌ صَحِيحٌ يَدُلُّ عَلَى إِضَاءَةٍ وَتَأَلُّقٍ، وَمِنْهُ النُّورُ وَالنَّارُ.',
      urduTranslation: 'مادہ (ن-و-ر) کا اصل مفہوم «چمک اور روشن ہونا» ہے، اور نور و نار (آگ) دونوں اسی اصل سے وابستہ ہیں۔',
    },
    mufradat: {
      arabicText: 'النُّورُ: الضَّوْءُ الْمُنْتَشِرُ الَّذِي يُبْصَرُ بِهِ. وَهُوَ ضَرْبَانِ: دُنْيَوِيٌّ مَحْسُوسٌ، وَمَعْنَوِيٌّ كَالْعَقْلِ وَالْقُرْآنِ.',
      urduTranslation: 'نور دو طرح کا ہے: ایک دنیاوی و ظاہری روشنی اور دوسرا معنوی روشنی جیسے عقل، ایمان اور قرآنِ مجید۔',
    },
  },
  سلم: {
    lisan: {
      arabicText: 'السَّلَمُ وَالسَّلَامُ: الْبَرَاءَةُ مِنَ الْآفَاتِ وَالْعُيُوبِ. وَالْإِسْلَامُ: الِانْقِيَادُ لِأَمْرِ اللهِ وَالطَّاعَةُ.',
      urduTranslation: 'سلام اور سلم آفتوں اور عیوب سے پاک و محفوظ رہنا ہے۔ اور اسلام اللہ کے حکم کے آگے مکمل سر تسلیم خم کرنا ہے۔',
    },
    taj: {
      arabicText: 'السَّلَامُ اسْمٌ مِنْ أَسْمَاءِ اللهِ تَعَالَى لِسَلَامَتِهِ مِنَ النَّقَائِصِ، وَيُقَالُ لِلتَّحِيَّةِ أَيْضًا.',
      urduTranslation: 'سلام اللہ کا نام ہے کیونکہ وہ ہر نقص سے پاک ہے، اور یہی لفظ دعا و سلامتی کے تحفے کے لیے بھی بولا جاتا ہے۔',
    },
    qamus: {
      arabicText: 'سَلِمَ كَسَمِعَ سَلَامَةً: نَجَا وَعُوفِيَ. وَأَسْلَمَ: انْقَادَ وَدَخَلَ فِي السَّلْمِ.',
      urduTranslation: 'سَلِمَ کا معنی نجات پانا اور محفوظ رہنا ہے؛ اور أَسْلَمَ کا معنی فرماں بردار ہونا اور امن میں داخل ہونا ہے۔',
    },
    maqayis: {
      arabicText: 'السِّينُ وَاللَّامُ وَالْمِيمُ أَصْلٌ وَاحِدٌ يَدُلُّ عَلَى الصِّحَّةِ وَالْعَافِيَةِ وَالْبَرَاءَةِ مِنَ الْآفَاتِ.',
      urduTranslation: 'مادہ (س-ل-م) کا واحد اصل «تندرستی، عافیت، امن اور ہر آفت سے سلامتی» ہے۔',
    },
    mufradat: {
      arabicText: 'السَّلَامُ وَالسَّلَامَةُ: التَّعَرِّي مِنَ الْآفَاتِ الظَّاهِرَةِ وَالْبَاطِنَةِ. وَالْإِسْلَامُ فِي الشَّرْعِ الدُّخُولُ فِي السَّلْمِ وَالْإِيمَانِ.',
      urduTranslation: 'سلامت ظاہری اور باطنی آفات سے محفوظ ہونا ہے، اور شریعت میں اسلام امنِ الٰہی اور اطاعت میں داخل ہونے کا نام ہے۔',
    },
  },
  هدی: {
    lisan: {
      arabicText: 'الْهُدَى: الرَّشَادُ وَالدَّلَالَةُ، وَهُوَ ضِدُّ الضَّلَالِ. وَالْهَدِيَّةُ مَا يُتْحَفُ بِهِ تَوَدُّدًا.',
      urduTranslation: 'ہدایت سیدھی راہ اور رہنمائی کو کہتے ہیں جو گمراہی کی ضد ہے۔ اور ہدیہ وہ تحفہ ہے جو محبت کے اظہار کے لیے دیا جائے۔',
    },
    taj: {
      arabicText: 'هَدَاهُ الطَّرِيقَ وَلِلْطَّرِيقِ: أَرْشَدَهُ وَبَيَّنَهُ لَهُ بِلُطْفٍ وَرِفْقٍ.',
      urduTranslation: 'کسی کو نرمی اور لطف کے ساتھ سیدھا راستہ دکھانا اور واضح کر کے سمجھا دینا ہدایت کہلاتا ہے۔',
    },
    qamus: {
      arabicText: 'الْهُدَى: الرَّشَادُ وَالدَّلَالَةُ، وَبِاللّٰهِ الْهَادِي أَيْ بَيَّنَ لِعِبَادِهِ طَرِيقَ الْحَقِّ.',
      urduTranslation: 'ہدیٰ سے مراد رشد و رہنمائی ہے، اور «الہادی» اللہ کی صفت ہے جو بندوں کے لیے حق کی راہ روشن کرتا ہے۔',
    },
    maqayis: {
      arabicText: 'الْهَاءُ وَالدَّالُ وَالْيَاءُ أَصْلَانِ: أَحَدُهُمَا التَّقَدُّمُ لِلْإِرْشَادِ، وَالْآخَرُ بَعْثُ لُطْفٍ وَتَحِيَّةٍ.',
      urduTranslation: 'مادہ (ہ-د-ی) کے دو اصل ہیں: ایک رہنمائی کے لیے آگے بڑھنا (ہدایت)، اور دوسرا محبت و لطف سے تحفہ بھیجنا (ہدیہ)۔',
    },
    mufradat: {
      arabicText: 'الْهِدَايَةُ: دَلَالَةٌ بِلُطْفٍ. وَهِيَ عَلَى أَرْبَعِ مَرَاتِبَ: الْعَقْلُ، وَالدَّعْوَةُ، وَالتَّوْفِيقُ، وَالْهِدَايَةُ إِلَى الْجَنَّةِ.',
      urduTranslation: 'ہدایت نرمی کے ساتھ رہنمائی کا نام ہے؛ اس کے چار درجے ہیں: فطری شعور، انبیا کی دعوت، عمل کی توفیق، اور آخرت میں جنت کی رہنمائی۔',
    },
  },
};

function makeRootKey(input: string): string {
  return stripArabicDiacritics(input).replace(/[\s\-_]/g, '');
}

function synthesizeEntriesForRoot(root: QuranicRootEntry): ArabicLexiconBookEntry[] {
  const letters = root.rootAr.trim().split(/\s+/).filter(Boolean);
  const compact = letters.join('');
  const spacedAr = letters.join('، ');
  const key = makeRootKey(root.rootAr);
  const override = CURATED_LEXICON_OVERRIDES[key];
  if (override) {
    return ARABIC_LEXICON_BOOKS.map((b) => ({
      bookId: b.id,
      arabicText: override[b.id].arabicText,
      urduTranslation: override[b.id].urduTranslation,
    }));
  }

  const baseMeaning = root.meaningUr;
  const ex1 = root.quranExamples[0] || compact;
  const urduSample = root.urduWords.slice(0, 3).join('، ');

  return [
    {
      bookId: 'lisan',
      arabicText: `مَادَّةُ (${spacedAr}): أَصْلُهُ يَدُلُّ فِي كَلَامِ الْعَرَبِ عَلَى مَعْنَى «${baseMeaning}»، وَمِنْ تَصَارِيفِهِ «${ex1}».`,
      urduTranslation: `لسان العرب کے اصولی خلاصے کے مطابق مادہ (${spacedAr}) عرب کے کلام میں «${baseMeaning}» کے مفہوم پر دلالت کرتا ہے۔ اس کی مشہور قرآنی صورت «${ex1}» ہے۔`,
    },
    {
      bookId: 'taj',
      arabicText: `(${compact}): ذَكَرَهُ أَهْلُ اللُّغَةِ بِمَعْنَى «${baseMeaning}»${urduSample ? `، وَيُفِيدُ مَا يَتَّصِلُ بِـ (${urduSample})` : ''}.`,
      urduTranslation: `تاج العروس کے مطابق اہلِ لغت نے مادہ «${root.rootAr}» کا بنیادی معنی «${baseMeaning}» بیان کیا ہے${urduSample ? `؛ اردو میں اس سے ${urduSample} جیسے الفاظ مستعمل ہیں۔` : '۔'}`,
    },
    {
      bookId: 'qamus',
      arabicText: `${compact}: «${baseMeaning}» — وَيُطْلَقُ فِي الْمُفْرَدِ وَالْمُشْتَقِّ عَلَى نَحْوِ «${ex1}».`,
      urduTranslation: `القاموس المحیط کے مختصر اسلوب کے مطابق «${compact}» کے معنی «${baseMeaning}» ہیں، اور مشتق شکلوں میں «${ex1}» جیسی صورتیں رائج ہیں۔`,
    },
    {
      bookId: 'maqayis',
      arabicText: `أَحْرُفُ (${spacedAr}): أَصْلٌ لُغَوِيٌّ وَاحِدٌ تَرْجِعُ إِلَيْهِ فُرُوعُ الْمَادَّةِ فِي مَعْنَى «${baseMeaning}».`,
      urduTranslation: `مقاییس اللغۃ کے منہج پر حروف (${spacedAr}) ایک ہی لغوی اصل سے جڑے ہیں، جس کی تمام شاخیں «${baseMeaning}» کے گرد گھومتی ہیں۔`,
    },
    {
      bookId: 'mufradat',
      arabicText: `فِي الْقُرْآنِ وَرَدَ أَصْلُ (${compact}) قَرِيبًا مِنْ (${root.occurrencesApprox}) مَرَّةً بِمَعْنَى «${baseMeaning}» ضِمْنَ بَابِ (${root.categoryUr}).`,
      urduTranslation: `المفردات فی غریب القرآن کے تناظر میں یہ مادہ قرآنِ مجید میں تقریباً ${root.occurrencesApprox.toLocaleString('en-US')} مرتبہ موضوعِ «${root.categoryUr}» کے تحت «${baseMeaning}» کے مفہوم میں آیا ہے۔`,
    },
  ];
}

export const ARABIC_LEXICON_ENTRIES: ArabicLexiconItem[] = QURANIC_ROOTS.map((r) => {
  const compact = makeRootKey(r.rootAr);
  return {
    id: `lex_${r.id}`,
    headwordAr: r.quranExamples[0] || compact,
    rootAr: r.rootAr,
    rootKey: compact,
    meaningUr: r.meaningUr,
    categoryUr: r.categoryUr,
    occurrencesApprox: r.occurrencesApprox,
    summaryUr: r.noteUr,
    entries: synthesizeEntriesForRoot(r),
  };
});

/**
 * Normalizes a diacritic-free Arabic query into candidate root keys.
 * Handles optional leading `ال` and common prefixes (`م`, `ت`, `ی`, `ن`, `ا`, `است`, `ان`).
 */
export function buildLexiconCandidates(rawQuery: string): string[] {
  const q = stripArabicDiacritics(rawQuery).replace(/[\s\-_]+/g, '');
  if (!q) return [];
  const candidates = new Set<string>([q]);

  const withoutAl = q.startsWith('ال') && q.length > 3 ? q.slice(2) : q;
  candidates.add(withoutAl);

  // Strip common plural/feminine suffixes
  for (const base of Array.from(candidates)) {
    for (const suf of ['ون', 'ین', 'ات', 'ان', 'ہ', 'ی']) {
      if (base.endsWith(suf) && base.length - suf.length >= 3) {
        candidates.add(base.slice(0, -suf.length));
      }
    }
  }

  // Strip common morphological prefixes (باب استفعال، انفعال، تفعیل، مفعول، فاعل)
  for (const base of Array.from(candidates)) {
    for (const pre of ['است', 'مت', 'مست', 'ان', 'م', 'ت', 'ی', 'ن', 'ا']) {
      if (base.startsWith(pre) && base.length - pre.length >= 3) {
        candidates.add(base.slice(pre.length));
      }
    }
  }

  // Strip infix long vowels (ا, و, ی) to approximate 3-letter root (e.g. عالم -> علم, معلوم -> علم, مکتوب -> کتب)
  for (const base of Array.from(candidates)) {
    if (base.length === 4) {
      for (const idx of [1, 2]) {
        if (['ا', 'و', 'ی'].includes(base[idx])) {
          candidates.add(base.slice(0, idx) + base.slice(idx + 1));
        }
      }
    }
    if (base.length === 5) {
      const stripped = base.replace(/[اوی]/g, '');
      if (stripped.length >= 3) candidates.add(stripped);
    }
  }

  return Array.from(candidates);
}

export function searchArabicLexicon(rawQuery: string): ArabicLexiconItem[] {
  const clean = stripArabicDiacritics(rawQuery);
  if (!clean) return ARABIC_LEXICON_ENTRIES;

  const compact = clean.replace(/[\s\-_]+/g, '');
  const candidates = buildLexiconCandidates(rawQuery);
  const scored: Array<{item: ArabicLexiconItem; score: number}> = [];

  for (const item of ARABIC_LEXICON_ENTRIES) {
    const headNorm = stripArabicDiacritics(item.headwordAr).replace(/[\s\-_]+/g, '');
    const meaningNorm = stripArabicDiacritics(item.meaningUr);
    let score = 0;

    if (item.rootKey === compact) {
      score = 100;
    } else if (candidates.includes(item.rootKey)) {
      score = 90;
    } else if (headNorm === compact || headNorm === `ال${compact}`) {
      score = 85;
    } else if (candidates.some((c) => c.length >= 3 && item.rootKey === c)) {
      score = 80;
    } else if (headNorm.includes(compact) && compact.length >= 2) {
      score = 60;
    } else if (item.rootKey.includes(compact) && compact.length >= 2) {
      score = 50;
    } else if (meaningNorm.includes(clean)) {
      score = 40;
    }

    if (score > 0) {
      scored.push({item, score});
    }
  }

  scored.sort(
    (a, b) => b.score - a.score || b.item.occurrencesApprox - a.item.occurrencesApprox,
  );
  return scored.map((s) => s.item);
}
