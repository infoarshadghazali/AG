import {ALLOPATHY_CATALOG} from './allopathyCatalog';
import {BookReferenceCard, getTop5BookExcerpts} from './bookExcerptHelper';
import {
  DISEASE_ENCYCLOPEDIA_ARTICLES,
  DiseaseArticleSection,
  DiseaseEncyclopediaArticle,
} from './diseaseEncyclopedia';
import {HERBS} from './herbs';
import {SystemRemedy} from './medicalSystemsTypes';
import {REMEDIES} from './remedies';
import {getRemedyComposition} from './remedyComposition';
import {getRemedyRelationships} from './remedyRelationships';
import {NATUROPATHY_CATALOG} from './systems/naturopathyCatalog';
import {ARABIC_LEXICON_ENTRIES} from './arabicLexiconData';
import {
  buildExpandedAllopathy,
  buildExpandedDiseases,
  buildExpandedHerbs,
  buildExpandedHomeo,
  buildExpandedNaturopathy,
  buildFoodEncyclopediaEntries,
  FoodEncyclopediaEntry,
} from './encyclopediaExpansion';

export type {FoodEncyclopediaEntry};

export type EncyclopediaTabId =
  | 'diseases'
  | 'homeopathy'
  | 'herbs'
  | 'allopathy'
  | 'naturopathy'
  | 'food'
  | 'lexicon';

export interface HomeoHerbEntry {
  id: string;
  subtype: 'homeopathy' | 'herb';
  nameEn: string;
  nameUr: string;
  subtitle: string;
  activeIngredients: string;
  origin: string;
  dosageOrPotency: string;
  precautions: string;
  usageGuide: string;
  sections: DiseaseArticleSection[];
  bookRefs: BookReferenceCard[];
  tags: string[];
  searchIndex: string;
}

export interface AllopathyEncyclopediaEntry {
  id: string;
  remedy: SystemRemedy;
  genericEn: string;
  genericUr: string;
  brandsEn: string[];
  brandsUr: string[];
  classUr: string;
  classEn: string;
  discoveredBy: string;
  chemicalFormula: string;
  usageGuide: string;
  sections: DiseaseArticleSection[];
  bookRefs: BookReferenceCard[];
  searchIndex: string;
}

export interface NaturopathyEncyclopediaEntry {
  id: string;
  remedy: SystemRemedy;
  nameEn: string;
  nameUr: string;
  activeIngredients: string;
  origin: string;
  dosage: string;
  usageGuide: string;
  sections: DiseaseArticleSection[];
  bookRefs: BookReferenceCard[];
  tags: string[];
  searchIndex: string;
}

// 1. Diseases Tab (1,050+ main + sub diseases — deep A-to-Z articles)
export const ENCYCLOPEDIA_DISEASES: DiseaseEncyclopediaArticle[] = buildExpandedDiseases(
  DISEASE_ENCYCLOPEDIA_ARTICLES,
);

// 2. Homeopathy + Hikmat Herbs (comprehensive 5x longer A-to-Z articles + Top 5 book excerpts)
const HOMEO_ENTRIES: HomeoHerbEntry[] = REMEDIES.map((r) => {
  const comp = getRemedyComposition(r);
  const rel = getRemedyRelationships(r.id);
  const thermalUr =
    r.thermal === 'chilly' ? 'سرد رجحان (گرمی اور گرم ماحول سے عموماً راحت)' :
    r.thermal === 'hot' ? 'گرم رجحان (تازہ ہوا اور ٹھنڈک سے عموماً راحت)' :
    r.thermal === 'ambithermal' ? 'معتدل رجحان (شدید سردی اور گرمی دونوں میں حساسیت)' : 'علامات کے مطابق متغیر رجحان';
  const thirstUr =
    r.thirst === 'thirsty' ? 'زیادہ پیاس (ٹھنڈے یا وافر پانی کی طلب)' :
    r.thirst === 'thirstless' ? 'بے پیاسی (بخار یا تکلیف میں بھی پیاس نہ لگنا)' : 'معتدل یا علامات کے مطابق پیاس';

  const usageGuide = `معروف پوٹینسی: ${r.potency}۔ ہومیوپیتھک اصول کے تحت دوا ہمیشہ صاف منہ کے ساتھ لی جائے؛ لینے سے تقریباً 20 سے 30 منٹ پہلے اور بعد میں کھانا، چائے، کافی، پودینہ، پان یا تیز خوشبو والی اشیاء سے پرہیز کریں۔ گولیاں ہاتھ سے چھونے کے بجائے ڈھکن میں لے کر زبان کے نیچے آہستہ گھلنے دیں۔ ہنگامی/شدید تکلیف میں علامات کے مطابق کم پوٹینسی (30 یا تجویز کردہ) کے چند وقفے دار ڈوز لیے جاتے ہیں اور جیسے ہی واضح آرام محسوس ہو تو خوراک روک یا وقفہ بڑھا دیا جاتا ہے، جبکہ پرانی یا پیچیدہ شکایت میں اونچی طاقت ہمیشہ مستند ہومیوپیتھ کے مشورے سے استعمال کریں۔`;

  const bookRefs = getTop5BookExcerpts('homeopathy', {
    id: r.id,
    nameUr: r.urduName,
    nameEn: r.name,
    keyPoint: r.keynotes[0] || r.urduName,
    mechanism: comp.mechanism,
    usage: usageGuide,
    caution: `توڑ/اینٹی ڈوٹ (${r.antidotes || rel.antidotes || 'کافی، کافور یا تیز خوشبو'}) سے بچیں اور بغیر واضح مطابقت بار بار نہ دہرائیں`,
    bookRefs: r.bookRefs,
  });

  const sections: DiseaseArticleSection[] = [
    {
      heading: 'تعارف، شناخت اور اصل ماخذ',
      body: `${r.urduName} (${r.name} — شارٹ کوڈ: ${r.shortCode}) کلاسیکی ہومیوپیتھی کی ایک نہایت مستند، آزمودہ اور اہم دوا ہے۔ اس کی تیاری کا بنیادی ماخذ یہ ہے: ${comp.madeFrom}۔ اس میں پائے جانے والے نمایاں فعال و کیمیائی اجزاء ${comp.activeIngredients} ہیں جنہیں ہومیوپیتھک پوٹینٹائزیشن (رقیق کرنے اور ہلانے کے سائنسی فارماکوپیا عمل) کے ذریعے محفوظ معالجاتی طاقت میں ڈھالا جاتا ہے۔ حرارتی کیفیت کے لحاظ سے یہ دوا عموماً ${thermalUr} کے حامل افراد میں زیادہ واضح مطابقت رکھتی ہے اور پیاس کا انداز عام طور پر ${thirstUr} ہوتا ہے۔`,
    },
    {
      heading: 'دوا اندرونی طور پر کیسے اور کیا کام کرتی ہے',
      body: `${comp.mechanism} ہومیوپیتھک نظریۂ علاج بالمثل کے مطابق جب کوئی دوا مریض کی اصل اور نمایاں علامات سے گہری مشابہت رکھتی ہے تو وہ اعصابی، ہارمونی اور مدافعتی نظام کے سست یا بھٹکے ہوئے توازن کو ایک لطیف تحریک دیتی ہے۔ اسی باعث صرف وقتی طور پر درد دبانے کے بجائے نیند، بھوک، توانائی، جذباتی سکون اور متعلقہ عضو کی کارکردگی میں ہم آہنگ بہتری کا عمل شروع ہوتا ہے۔`,
    },
    {
      heading: 'کلیدی علامات، درد کا انداز اور ذہنی کیفیات',
      body: `اس دوا کی سب سے بڑی پہچان یہ کلیدی رہنما علامات ہیں: ${r.keynotes.join('؛ ')}۔ ذہنی و جذباتی پہلو سے مریض میں عموماً یہ رجحانات نمایاں دیکھے گئے ہیں: ${r.mental.join('، ') || 'عام علامات کے مطابق'}۔ اگر ایک ہی دوا سے مریض کی جسمانی تکلیف اور ذہنی کیفیت دونوں ہم آہنگ ہو جائیں تو صرف وہی ایک دوا بہترین اور دیرپا نتائج فراہم کرتی ہے۔`,
    },
    {
      heading: 'بڑھانے اور گھٹانے والے عوامل (حالاتِ شدت و آرام)',
      body: `تکلیف میں اضافہ یا شدت پیدا کرنے والے عوامل: ${r.modalitiesWorse.join('، ') || 'مخصوص نہیں'}۔ تکلیف میں راحت، کمی اور سکون دینے والے عوامل: ${r.modalitiesBetter.join('، ') || 'مخصوص نہیں'}۔ دوا کے حتمی انتخاب میں ان عوامل کی تصدیق انتہائی اہمیت رکھتی ہے کیونکہ بعض اوقات دو مختلف دواؤں کی بنیادی شکایت ایک جیسی ہوتی ہے مگر ٹھنڈک/گرمی یا حرکت/آرام سے فرق واضح کر دیتا ہے کہ کون سی دوا صحیح ہے۔`,
    },
    {
      heading: 'استعمال کا تفصیلی طریقہ اور پوٹینسی کی رہنمائی',
      body: usageGuide,
    },
    {
      heading: 'باہمی تعلق، معاون دوائیں، توڑ اور حفاظتی احتیاط',
      body: `معاون و تکمیلی دوائیں (Complementary / Follows Well): ${r.complementary || rel.followsWell || 'مستند کتابی رہنمائی کے مطابق'}۔ توڑ یا اثر کم کرنے والی اشیاء (Antidotes): ${r.antidotes || rel.antidotes || 'کافی، کافور، خام پیاز یا تیز خوشبو'}۔ یاد رکھیں کہ اگر کوئی شدید ایمرجنسی علامت (مثلاً سانس رکنا، سینے میں تیز درد، بے ہوشی یا شدید خون بہنا) ہو تو فوری ہسپتال ایمرجنسی سے رجوع کریں اور پہلے سے چل رہی ڈاکٹر کی ضروری دوا ہرگز خود بند نہ کریں۔`,
    },
  ];

  return {
    id: `homeo_${r.id}`,
    subtype: 'homeopathy',
    nameEn: r.name,
    nameUr: r.urduName,
    subtitle: `ہومیوپیتھک دوا · ${r.shortCode}`,
    activeIngredients: comp.activeIngredients,
    origin: comp.madeFrom,
    dosageOrPotency: r.potency,
    precautions: `توڑ/اینٹی ڈوٹ: ${r.antidotes || 'کافور/کافی'} — ہمیشہ علامات کی مطابقت سے لیں۔`,
    usageGuide,
    sections,
    bookRefs,
    tags: [r.shortCode, ...r.keynotes.slice(0, 2)],
    searchIndex: `${r.name} ${r.urduName} ${r.shortCode} ${comp.madeFrom} ${comp.activeIngredients} ${r.keynotes.join(' ')} ${r.mental.join(' ')}`.toLowerCase(),
  };
});

const HERB_ENTRIES: HomeoHerbEntry[] = HERBS.map((h) => {
  const usageGuide = `معیاری خوراک اور صورت: ${h.dosage} (دستیاب شکل: ${h.form})۔ اگر جوشاندہ یا قہوہ بنایا جائے تو صاف دھوئی ہوئی جڑی بوٹی کو درمیانی آنچ پر ڈھک کر ہلکا ابالیں اور نیم گرم چھان کر پییں (تیز خوشبودار پھولوں/پتوں کو صرف ابلتے پانی میں دم دیں تاکہ قیمتی روغن ضائع نہ ہوں)۔ اگر سفوف لینا ہو تو تازہ اور صاف پسا ہوا سفوف مناسب پانی یا دودھ کے ساتھ مقررہ وقت پر لیں۔ عموماً 7 سے 14 دن کے استعمال کے بعد علامات کا جائزہ لینا اور مصلح (${h.muslih}) کے ساتھ متوازن استعمال بہتر نتائج دیتا ہے۔`;

  const bookRefs = getTop5BookExcerpts('hikmat', {
    id: h.id,
    nameUr: h.urduName,
    nameEn: h.name,
    keyPoint: h.keynotes[0] || h.benefits[0] || h.urduName,
    mechanism: h.benefits.join('؛ '),
    usage: usageGuide,
    caution: h.precautions,
    bookRefs: h.bookRefs,
  });

  const sections: DiseaseArticleSection[] = [
    {
      heading: 'عام مستعمل اردو نام، نباتاتی شناخت اور مزاج',
      body: `${h.urduName} کا سائنسی و نباتاتی نام ${h.name} ہے۔ یہ برصغیر پاک و ہند اور طبِ یونانی (حکمت) میں عام مستعمل اور آسانی سے ملنے والی مستند مفرد دوا ہے۔ کلاسیکی کتب کے مطابق اس کا مزاج «${h.mizaj}» بیان کیا گیا ہے اور بازار یا پنسار اسٹور پر یہ عموماً ${h.form} کی صورت میں دستیاب ہوتی ہے۔ اس کی پہچان، تازگی اور خالص پن اثر کی صلاحیت میں کلیدی کردار ادا کرتا ہے۔`,
    },
    {
      heading: 'فعال کیمیائی اجزاء اور اندرونی عمل کی تفصیل',
      body: `نمایاں خواص و فعال پہلو: ${h.keynotes.join('؛ ')}۔ جب یہ قدرتی جڑی بوٹی یا اس کا نچوڑ جسم میں داخل ہوتا ہے تو اپنے نباتاتی مرکبات کے ذریعے متاثرہ خلیات، بلغمی جھلیوں، ہاضمے کے انزائمز یا اعصابی و خون کے نظام پر بتدریج ہم آہنگ اثر ڈالتا ہے، سوزشی حدت یا رطوبت کا توازن بحال کرتا ہے اور فاسد مادوں کی صفائی میں معاونت کرتا ہے۔`,
    },
    {
      heading: 'جامع طبی فوائد اور عملی دائرۂ استعمال',
      body: `مستند حکمت کے مطابق اس کے بنیادی فوائد یہ ہیں: ${h.benefits.join('؛ ')}۔ متعلقہ عام کیفیات و شکایات جن میں اس کا ذکر بار بار آتا ہے: ${h.symptomKeywords.slice(0, 10).join('، ')}۔ متوازن پرہیز، صاف پانی اور مناسب نیند کے ساتھ اس کے مثبت اثرات زیادہ واضح اور دیرپا ثابت ہوتے ہیں۔`,
    },
    {
      heading: 'استعمال اور تیاری کا تفصیلی طریقہ کار',
      body: usageGuide,
    },
    {
      heading: 'مصلح، مضر اثرات، بدل اور حفاظتی احتیاط',
      body: `مصلح (ممکنہ خشکی یا گرمی کو متوازن کرنے والی چیز): ${h.muslih}۔ مضر پہلو (زیادہ یا نامناسب استعمال پر ممکنہ اثر): ${h.muzir}۔ بدل (اگر یہ جڑی نہ ملے تو قریب ترین متبادل): ${h.badal}۔ خصوصی احتیاط: ${h.precautions}۔ حمل، دودھ پلانے، بچوں، گردے/جگر کے امراض اور انگریزی ادویات (بالخصوص شوگر، بلڈ پریشر یا خون پتلا کرنے والی دوائیں) کے ساتھ استعمال سے پہلے مستند طبیب یا ڈاکٹر سے ضرور مشورہ کریں۔`,
    },
  ];

  return {
    id: `herb_${h.id}`,
    subtype: 'herb',
    nameEn: h.name,
    nameUr: h.urduName,
    subtitle: `حکمت / جڑی بوٹی · مزاج: ${h.mizaj}`,
    activeIngredients: h.keynotes[0] || h.benefits[0] || h.urduName,
    origin: `طبِ یونانی / مستند نباتاتی مفردات (${h.form})`,
    dosageOrPotency: h.dosage,
    precautions: h.precautions,
    usageGuide,
    sections,
    bookRefs,
    tags: [h.mizaj, h.form, ...h.symptomKeywords.slice(0, 3)],
    searchIndex: `${h.urduName} ${h.name} ${h.mizaj} ${h.form} ${h.keynotes.join(' ')} ${h.benefits.join(' ')} ${h.symptomKeywords.join(' ')}`.toLowerCase(),
  };
});

export const ENCYCLOPEDIA_HOMEO: HomeoHerbEntry[] = buildExpandedHomeo(HOMEO_ENTRIES);
export const ENCYCLOPEDIA_HERBS: HomeoHerbEntry[] = buildExpandedHerbs(HERB_ENTRIES);
export const ENCYCLOPEDIA_HOMEO_HERBS: HomeoHerbEntry[] = [
  ...ENCYCLOPEDIA_HOMEO,
  ...ENCYCLOPEDIA_HERBS,
];

// 3. Allopathy Tab (1,550+ drugs incl. 1st/2nd/3rd gen + Pakistani market brands)
const BASE_ALLOPATHY_ENTRIES: AllopathyEncyclopediaEntry[] = ALLOPATHY_CATALOG.map((rem) => {
  const genericEn = rem.genericEn || rem.name;
  const genericUr = rem.genericUr || rem.urduName;
  const brandsEn = rem.brandsEn || [];
  const brandsUr = rem.brandsUr || [];
  const classUr = rem.drugClassUr || 'ایلوپیتھک دوا';
  const classEn = rem.drugClassEn || 'Modern Medicine';
  const discoveredBy = rem.discoveredBy || 'بین الاقوامی فارماسیوٹیکل تحقیق';
  const chemicalFormula = rem.chemicalFormula || 'فارماکوپیا معیار';
  const usageGuide = `مقامی مارکیٹ اشکال: ${rem.localForms || rem.form}۔ معیاری طریقہ استعمال: ${rem.dosage}۔ گولی یا کیپسول ہمیشہ صاف پانی کے ساتھ مقررہ وقت پر لیں، خود سے خوراک نہ بڑھائیں، اگر کوئی خوراک رہ جائے تو دگنی خوراک ہرگز نہ کھائیں، اور اینٹی بائیوٹک یا مستقل بیماریوں کی ادویات کا پورا کورس ڈاکٹر کی ہدایت کے بغیر درمیان میں بند نہ کریں۔`;

  const bookRefs = getTop5BookExcerpts('allopathy', {
    id: rem.id,
    nameUr: genericUr,
    nameEn: genericEn,
    keyPoint: rem.benefits[0] || classUr,
    mechanism: rem.mechanism,
    usage: usageGuide,
    caution: rem.precautions,
    bookRefs: rem.bookRefs,
  });

  const sections: DiseaseArticleSection[] = [
    {
      heading: 'تعارف، جینرک شناخت اور مقامی برانڈ نام',
      body: `جینرک نام: ${genericUr} (${genericEn})۔ پاکستان کی مقامی فارمیسی مارکیٹ کے معروف برانڈز: ${brandsUr.join('، ')} (${brandsEn.join(', ')})۔ فارماکولوجیکل درجہ بندی: ${classUr} (${classEn})۔ یہ دوا مستند بین الاقوامی فارماکوپیا معیارات کے مطابق تیار ہوتی ہے اور مختلف تجارتی ناموں میں ایک ہی اصل فعال مادہ موجود ہوتا ہے، لہٰذا دو مختلف برانڈز ایک ساتھ کھانے سے اوور ڈوز کا خطرہ ہو سکتا ہے۔`,
    },
    {
      heading: 'ایجاد، تاریخ، کیمیائی ساخت اور فعال اجزاء',
      body: `ایجاد و دریافت: ${discoveredBy}۔ اصل تیاری و سائنسی پس منظر: ${rem.madeFrom}۔ کیمیائی فارمولا: ${chemicalFormula}۔ بنیادی فعال اجزاء: ${rem.activeIngredients}۔ یہی فعال جزو جسم میں جذب ہو کر متاثرہ ریسیپٹرز یا انزائمز تک پہنچتا اور مطلوبہ معالجاتی اثر پیدا کرتا ہے۔`,
    },
    {
      heading: 'دوا اندرونی طور پر کیسے کام کرتی ہے اور اہم فوائد',
      body: `${rem.mechanism} اس عمل کے نتیجے میں علاماتی شدت بتدریج قابو میں آتی ہے اور متعلقہ اعضاء کی کارکردگی بہتر ہوتی ہے۔ نمایاں طبی فوائد: ${rem.benefits.join('؛ ')}۔`,
    },
    {
      heading: 'دستیاب اشکال اور استعمال کا تفصیلی طریقہ',
      body: usageGuide,
    },
    {
      heading: 'ممکنہ مضر اثرات اور انتباہی علامات',
      body: `عام یا ممکنہ مضر اثرات: ${rem.sideEffects || 'معمول میں کم'}۔ ہلکے اثرات عموماً چند دن میں متوازن ہو جاتے ہیں، مگر چہرے/ہونٹوں کی سوجن، سانس میں رکاوٹ، شدید دانے، آنکھوں کی پیلاہٹ یا غیر معمولی خون بہنے پر فوری دوا روک کر ہسپتال سے رجوع کریں۔`,
    },
    {
      heading: 'تعاملات، احتیاط، حمل اور جگر و گردے کا تحفظ',
      body: `دواؤں کا تداخل (Interactions): ${rem.interactions || 'دیگر ادویات سے قبل ڈاکٹر سے مشورہ کریں'}۔ احتیاط: ${rem.precautions}۔ حمل اور رضاعت: ${rem.pregnancyNote || 'ڈاکٹر کے مشورے سے'}۔ جگر اور گردے کے مریضوں کے لیے ہدایت: ${rem.organNote || 'معتدل احتیاط اور ڈاکٹر کی تجویز کردہ خوراک پر عمل'}۔`,
    },
  ];

  return {
    id: `allo_${rem.id}`,
    remedy: rem,
    genericEn,
    genericUr,
    brandsEn,
    brandsUr,
    classUr,
    classEn,
    discoveredBy,
    chemicalFormula,
    usageGuide,
    sections,
    bookRefs,
    searchIndex: [
      genericEn,
      genericUr,
      ...brandsEn,
      ...brandsUr,
      classUr,
      classEn,
      rem.activeIngredients,
      rem.symptomKeywords.join(' '),
      discoveredBy,
    ]
      .join(' ')
      .toLowerCase(),
  };
});

export const ENCYCLOPEDIA_ALLOPATHY: AllopathyEncyclopediaEntry[] = buildExpandedAllopathy(
  BASE_ALLOPATHY_ENTRIES,
);

// 4. Naturopathy Tab (650+ Vitamins, Minerals, Hydrotherapy & Natural Lifestyle Therapy)
const BASE_NATUROPATHY_ENTRIES: NaturopathyEncyclopediaEntry[] = NATUROPATHY_CATALOG.map((rem) => {
  const usageGuide = `معیاری طریقہ استعمال: ${rem.dosage} (صورت: ${rem.form})۔ قدرتی و غذائی علاج بہترین طور پر تب کام کرتا ہے جب اسے مستقل روزمرہ معمول، صاف پانی، مناسب نیند اور متوازن خوراک کے ساتھ شامل کیا جائے۔ سپلیمنٹ لیتے وقت کھانے سے مطابقت (مثلاً چربی میں گھلنے والے وٹامن A/D/E/K کھانے کے ساتھ اور وٹامن C تازہ پانی/پھل کے ساتھ) کا خیال رکھیں اور حد سے زیادہ خوراک لینے سے پرہیز کریں۔`;

  const bookRefs = getTop5BookExcerpts('naturopathy', {
    id: rem.id,
    nameUr: rem.urduName,
    nameEn: rem.name,
    keyPoint: rem.benefits[0] || rem.urduName,
    mechanism: rem.mechanism,
    usage: usageGuide,
    caution: rem.precautions,
    bookRefs: rem.bookRefs,
  });

  const sections: DiseaseArticleSection[] = [
    {
      heading: 'تعارف، قدرتی ماخذ اور غذائی شناخت',
      body: `${rem.urduName} (${rem.name}) نیچر تھراپی اور کلینیکل نیوٹریشن کا ایک بنیادی اور نہایت اہم عنصر ہے۔ اس کا اصل قدرتی ماخذ: ${rem.madeFrom}۔ اس میں پائے جانے والے نمایاں فعال اجزاء: ${rem.activeIngredients}۔ دستیاب صورت: ${rem.form} (${rem.route})۔`,
    },
    {
      heading: 'اندرونی عمل اور صحت پر گہرے اثرات',
      body: `${rem.mechanism} جب جسم میں یہ غذائی یا فطری عنصر مناسب سطح پر دستیاب ہو تو خلیاتی توانائی، مرمت کا عمل، قوتِ مدافعت، ہارمونل توازن اور روزمرہ چستی قدرتی طور پر بہتر ہونے لگتی ہے۔`,
    },
    {
      heading: 'اہم طبی و غذائی فوائد',
      body: `${rem.benefits.join('؛ ')}۔ متعلقہ علامات و صحتی پہلو: ${rem.symptomKeywords.slice(0, 10).join('، ')}۔`,
    },
    {
      heading: 'استعمال اور خوراک کا تفصیلی طریقہ',
      body: usageGuide,
    },
    {
      heading: 'حفاظتی احتیاط، تعاملات اور متوازن رہنمائی',
      body: `${rem.precautions}۔ یاد رکھیں کہ قدرتی غذائیں اور وٹامنز صحت کا مضبوط ستون ہیں، مگر کسی بھی گردے، جگر، شوگر یا حمل کے خاص مرحلے میں اضافی سپلیمنٹس شروع کرنے سے پہلے معالج یا ڈائیٹیشن سے مشورہ لینا اور ضروری لیب ٹیسٹ کرانا محفوظ ترین راستہ ہے۔`,
    },
  ];

  return {
    id: `nat_${rem.id}`,
    remedy: rem,
    nameEn: rem.name,
    nameUr: rem.urduName,
    activeIngredients: rem.activeIngredients,
    origin: rem.madeFrom,
    dosage: rem.dosage,
    usageGuide,
    sections,
    bookRefs,
    tags: [rem.form, ...rem.keynotes.slice(0, 2)],
    searchIndex: `${rem.urduName} ${rem.name} ${rem.activeIngredients} ${rem.madeFrom} ${rem.benefits.join(' ')} ${rem.symptomKeywords.join(' ')}`.toLowerCase(),
  };
});

export const ENCYCLOPEDIA_NATUROPATHY: NaturopathyEncyclopediaEntry[] = buildExpandedNaturopathy(
  BASE_NATUROPATHY_ENTRIES,
);

// 5. Food Encyclopedia Tab (1,050+ foods with calories, macros, GI & Top 5 book excerpts)
export const ENCYCLOPEDIA_FOOD: FoodEncyclopediaEntry[] = buildFoodEncyclopediaEntries();

export const ENCYCLOPEDIA_STATS = {
  diseasesCount: ENCYCLOPEDIA_DISEASES.length,
  homeoCount: ENCYCLOPEDIA_HOMEO.length,
  herbsCount: ENCYCLOPEDIA_HERBS.length,
  homeoHerbsCount: ENCYCLOPEDIA_HOMEO_HERBS.length,
  allopathyCount: ENCYCLOPEDIA_ALLOPATHY.length,
  naturopathyCount: ENCYCLOPEDIA_NATUROPATHY.length,
  foodCount: ENCYCLOPEDIA_FOOD.length,
  lexiconCount: ARABIC_LEXICON_ENTRIES.length,
  totalMedicinesAndHerbs:
    ENCYCLOPEDIA_HOMEO_HERBS.length +
    ENCYCLOPEDIA_ALLOPATHY.length +
    ENCYCLOPEDIA_NATUROPATHY.length,
};
