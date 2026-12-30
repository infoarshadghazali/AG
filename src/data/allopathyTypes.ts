import {SystemRemedy} from './medicalSystemsTypes';
import {DiseaseCategoryId} from './types';

// Compact tuple for Pakistani local market Allopathic drugs
export type AlloDrugRow = {
  id: string;
  genericEn: string;
  genericUr: string;
  brandsEn: string[];
  brandsUr: string[];
  classUr: string;
  classEn: string;
  discoveredBy: string;
  chemicalFormula: string;
  activeIngredients: string;
  madeFrom: string;
  mechanism: string;
  localForms: string;
  dosage: string;
  benefits: string[];
  sideEffects: string;
  interactions: string;
  precautions: string;
  pregnancyNote: string;
  organNote: string;
  categories: DiseaseCategoryId[];
  keywords: string[];
  targetSubDiseases?: string[];
  bookRefs: string[];
};

export function rowToSystemRemedy(r: AlloDrugRow): SystemRemedy {
  const brandPairEn = r.brandsEn.slice(0, 2).join(' / ');
  const brandPairUr = r.brandsUr.slice(0, 2).join(' / ');
  const routeLabel = r.localForms.includes('قطرے') || r.localForms.includes('کریم') || r.localForms.includes('جیل') || r.localForms.includes('مرہم') || r.localForms.includes('لوشن')
    ? 'مقامی / لگانے کی دوا'
    : r.localForms.includes('انہیلر') || r.localForms.includes('نیبولائزر') || r.localForms.includes('اسپرے')
      ? 'سانس / اسپرے کے ذریعے'
      : 'کھانے یا تجویز کردہ راستے سے';

  const fullArticleUrdu = [
    `تعارف اور مقامی دستیابی: ${r.genericUr} (${r.genericEn}) جدید طب میں ایک معروف اور کثرت سے استعمال ہونے والی معیاری دوا ہے۔ پاکستان کی مقامی فارمیسیوں پر یہ عموماً ${r.brandsUr.join('، ')} (${r.brandsEn.join(', ')}) جیسے تجارتی ناموں کے تحت ملتی ہے۔ یہ دوا فارماکولوجیکل درجہ بندی کے لحاظ سے ${r.classUr} (${r.classEn}) گروہ سے تعلق رکھتی ہے اور ${routeLabel} کے زمرے میں آتی ہے۔`,
    `دریافت، ایجاد اور کیمیائی شناخت: اس دوا کی تاریخی دریافت اور تیاری کا سہرا ${r.discoveredBy} کے سر ہے۔ اس کی اصل کیمیائی ساخت ${r.madeFrom} سے مربوط ہے جس کا کیمیائی فارمولا ${r.chemicalFormula} ہے۔ ہر گولی، کیپسول، سیرپ یا مقامی تیاری میں اصل فعال جزو ${r.activeIngredients} شامل ہوتا ہے جو جسم میں بنیادی معالجاتی ردِ عمل پیدا کرتا ہے۔`,
    `عمل کی گہرائی اور نظامِ تاثیر: استعمال کے بعد جب یہ دوا خون کے بہاؤ یا متعلقہ مقام پر پہنچتی ہے تو خلیاتی اور ریسیپٹر کی سطح پر اس کا بنیادی عمل یوں شروع ہوتا ہے کہ ${r.mechanism}۔ اس داخلی کیمیائی ترتیب کے نتیجے میں اعصابی، ہارمونی یا سوزشی سگنلز بتدریج متوازن ہوتے ہیں، خون کی نالیوں یا متاثرہ ٹشوز میں دباؤ اور تکلیف کی شدت کم ہوتی ہے اور پورا متعلقہ عضو زیادہ آرام دہ حالت میں کام کرنے لگتا ہے۔ اسی وجہ سے علامات صرف اوپری سطح پر نہیں دبیں بلکہ مرض کے بنیادی میکانزم کو قابو میں لانے میں مدد ملتی ہے۔`,
    `دستیاب اشکال اور معیاری استعمال کا تفصیلی طریقہ: مقامی مارکیٹ میں یہ دوا ان اشکال میں دستیاب ہے: ${r.localForms}۔ عام معالجاتی رہنما اصول کے مطابق اس کا طریقہ کار یہ ہے: ${r.dosage}۔ بہترین نتائج اور معدے یا جلد کے تحفظ کے لیے ہمیشہ خوراک صاف پانی کے ساتھ مقررہ وقت پر لیں، گولی کو بغیر ڈاکٹر یا فارماسسٹ کی اجازت کے کچلیں یا توڑیں نہیں، اور اینٹی بائیوٹک یا مستقل بیماری کی دواؤں کا پورا کورس درمیان میں ادھورا نہ چھوڑیں۔ اگر کوئی خوراک چھوٹ جائے تو اگلی بار دُگنی مقدار ہرگز نہ لیں۔`,
    `مفید پہلو اور کلینیکل فوائد: ${r.benefits.join('؛ ')}۔ صحیح تشخیص، مناسب خوراک اور باقاعدہ نگرانی کے ساتھ یہ دوا روزمرہ کی تکلیف گھٹانے، پیچیدگیوں کے خطرے کو کم کرنے اور مریض کے معیارِ زندگی کو بہتر بنانے میں اہم کردار ادا کرتی ہے۔`,
    `ممکنہ مضر اثرات اور ان سے نمٹنے کی رہنمائی: ہر مؤثر دوا کے ساتھ کچھ ہلکے یا نادر مضر اثرات ممکن ہیں جن میں ${r.sideEffects} شامل ہیں۔ ہلکی علامات اکثر جسم کے عادی ہونے پر چند دن میں کم ہو جاتی ہیں؛ لیکن اگر چہرے یا ہونٹوں پر سوجن، سانس لینے میں دشواری، شدید جلدی دانے، آنکھوں کی پیلاہٹ، غیر معمولی خون بہنا یا مستقل شدید کمزوری ظاہر ہو تو فوراً دوا روک کر ہسپتال یا ڈاکٹر سے رجوع کریں۔`,
    `دواؤں کا باہمی تداخل (Drug Interactions) اور احتیاطی تدابیر: ${r.interactions}۔ خصوصی احتیاط: ${r.precautions}۔ دیگر مستقل بیماریاں مثلاً ذیابیطس، بلڈ پریشر، دمہ، معدے کا السر، مرگی یا دل کے مسائل ہونے پر اپنے معالج کو پہلے ہی ہر جاری دوا، وٹامن اور ہربل مرکب کی مکمل تفصیل بتائیں۔`,
    `حمل، رضاعت اور اہم اعضاء (جگر و گردہ) کا تحفظ: حمل اور دودھ پلانے کے دوران: ${r.pregnancyNote}۔ جگر اور گردے سے متعلق ہدایات: ${r.organNote}۔ بزرگوں اور بچوں میں خوراک ہمیشہ عمر، وزن اور لیب رپورٹس کے مطابق ہی مقرر کی جاتی ہے۔`,
    `محفوظ ذخیرہ اندوزی اور ہنگامی انتباہ: دوا کو ہمیشہ اصل پیکنگ میں ٹھنڈی، خشک جگہ اور براہِ راست دھوپ، نمی اور بچوں کی پہنچ سے دور رکھیں۔ میعادِ استعمال (Expiry Date) لازمی چیک کریں۔ یاد رکھیں کہ یہ مضمون تعلیمی و حوالہ جاتی آگاہی کے لیے ہے؛ نسخہ جاتی ادویات ہمیشہ مستند ڈاکٹر کے معائنے اور ہدایت کے ساتھ ہی شروع یا بند کریں۔`,
  ].join('\n\n');

  return {
    id: r.id,
    systemId: 'allopathy',
    name: `${r.genericEn} (${brandPairEn})`,
    urduName: `${r.genericUr} (${brandPairUr})`,
    shortUrdu: r.brandsUr[0] || r.genericUr,
    genericEn: r.genericEn,
    genericUr: r.genericUr,
    brandsEn: r.brandsEn,
    brandsUr: r.brandsUr,
    drugClassUr: r.classUr,
    drugClassEn: r.classEn,
    discoveredBy: r.discoveredBy,
    chemicalFormula: r.chemicalFormula,
    localForms: r.localForms,
    sideEffects: r.sideEffects,
    interactions: r.interactions,
    pregnancyNote: r.pregnancyNote,
    organNote: r.organNote,
    fullArticleUrdu,
    form: r.localForms,
    route: r.localForms.includes('قطرے') || r.localForms.includes('کریم') || r.localForms.includes('جیل') || r.localForms.includes('مرہم') ? 'مقامی / لگانے کی دوا' : r.localForms.includes('انہیلر') ? 'سانس کے ذریعے' : 'کھانے کی دوا',
    thermal: 'neutral',
    madeFrom: r.madeFrom,
    activeIngredients: r.activeIngredients,
    mechanism: r.mechanism,
    dosage: r.dosage,
    benefits: r.benefits,
    precautions: r.precautions,
    keynotes: [r.classUr, ...r.benefits.slice(0, 2)],
    diseaseCategories: r.categories,
    targetSubDiseases: r.targetSubDiseases,
    symptomKeywords: r.keywords,
    bookRefs: r.bookRefs,
  };
}
