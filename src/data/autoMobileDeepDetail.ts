import type {CarBrandInfo, CarModelEntry} from './carsCatalogTypes';
import type {MobileBrandInfo, MobileModelEntry} from './mobilesCatalogTypes';

export interface DeepDetailSection {
  id: string;
  titleUr: string;
  contentUr: string;
  metrics?: {label: string; value: string}[];
}

export function buildCar10xEncyclopedia(
  car: CarModelEntry,
  brand?: CarBrandInfo,
): DeepDetailSection[] {
  const t = car.technicalSpecsUr;
  const ei = car.exteriorInteriorUr;
  const isEv =
    `${t.engine} ${car.modelNameEn}`.toLowerCase().includes('ev') ||
    t.engine.includes('kWh');
  const isHybrid =
    `${t.engine} ${car.modelNameEn}`.toLowerCase().includes('hybrid') ||
    t.engine.includes('ہائبرڈ') ||
    t.engine.includes('DM-i') ||
    t.engine.includes('HEV');

  return [
    {
      id: 'car-history',
      titleUr: '1. تاریخی ارتقاء، موجد اور ڈیزائن فلسفہ (Origin & Philosophy)',
      contentUr: `${car.modelNameUr} (${car.modelNameEn}) کی تیاری ${car.yearsRange} کے دوران ${car.inventorAndOriginUr} کے وژن کے تحت عمل میں آئی۔ ${car.whyAndHowUr}\n\nکمپنی کا پسِ منظر (${brand?.countryUr || car.brandNameUr}): ${brand?.originStoryUr || car.brandNameUr + ' نے آٹوموبائل انڈسٹری میں معیار و انجینئرنگ کی مضبوط بنیاد رکھی۔'} اس ماڈل کو بطورِ خاص «${car.bodyTypeUr}» کی ضروریات کو مدِنظر رکھ کر اس طرح ڈیزائن کیا گیا کہ صارف کو روزمرہ کی بھروسہ مندی اور اس زمانے کی جدید ترین ٹیکنالوجی ایک ساتھ میسر آئے۔`,
      metrics: [
        {label: 'دورِ پیداوار', value: car.yearsRange},
        {label: 'زمرہ / عہد', value: car.eraUr},
        {label: 'موجد و مرکز', value: car.inventorAndOriginUr},
      ],
    },
    {
      id: 'car-powertrain',
      titleUr: '2. انجن، پاور ٹرین اور تھرموڈائنامکس کا گہرا تجزیہ',
      contentUr: isEv
        ? `اس مکمل الیکٹرک گاڑی کا دل «${t.engine}» سسٹم ہے جو فوسل فیول جلانے کے بجائے بیٹری پیک سے براہِ راست الیکٹرک موٹر کو کرنٹ فراہم کرتا ہے۔ الیکٹرک موٹر کی خاصیت یہ ہے کہ 0 RPM پر ہی مکمل ${t.torque} فوری ٹارک فراہم ہوتا ہے، جس سے بغیر انجن کے شور یا وائبریشن کے ${t.horsepower} طاقت حاصل ہوتی ہے۔ ری جنریٹو بریکنگ نظام بریک لگاتے وقت حرکی توانائی کو دوبارہ بیٹری میں ذخیرہ کر لیتا ہے۔`
        : isHybrid
          ? `یہ جدید ہائبرڈ پاور ٹرین («${t.engine}») پیٹرول انجن اور الیکٹرک موٹر کے ذہین امتزاج پر کام کرتی ہے۔ شہر کے ٹریفک میں کم رفتار پر الیکٹرک موٹر گاڑی چلاتی ہے جس سے ایندھن کی کھپت نہ ہونے کے برابر رہتی ہے، جبکہ تیز اوور ٹیکنگ کے وقت دونوں ذرائع مل کر ${t.horsepower} طاقت اور ${t.torque} ٹارک پیدا کرتے ہیں۔`
          : `انجینئرنگ کی بنیاد «${t.engine}» انجن ہے جو ${t.horsepower} کی زیادہ سے زیادہ طاقت اور ${t.torque} کا مضبوط ٹارک پیدا کرتا ہے۔ سلنڈر ہیڈ، والو ٹائمنگ، فیول انڈکشن اور کولنگ جیکٹس کو اس طرح کیلیبریٹ کیا گیا ہے کہ کم سے کم مکینیکل رگڑ (Friction) کے ساتھ طویل عمر تک مسلسل کارکردگی برقرار رہے۔`,
      metrics: [
        {label: 'انجن / بیٹری', value: t.engine},
        {label: 'زیادہ سے زیادہ طاقت', value: t.horsepower},
        {label: 'ٹارک (Torque)', value: t.torque},
      ],
    },
    {
      id: 'car-drivetrain',
      titleUr: '3. گیئر باکس، ٹرانسمیشن اور ڈرائیو ٹرین میکنکس',
      contentUr: `طاقت کو پہیوں تک پہنچانے کے لیے «${t.transmission}» اور «${t.drivetrain}» نظام نصب ہے۔ گیئر ریشوز کو گاڑی کے وزن اور پاور بینڈ کے مطابق اس طرح ترتیب دیا گیا ہے کہ ابتدائی پک اپ بھی تیز رہے اور ہائی وے پر کروزنگ کے دوران انجن پر غیر ضروری بوجھ نہ پڑے، جس سے انجن کی لائف اور ایندھن کی بچت دونوں بہتر ہوتی ہیں۔`,
      metrics: [
        {label: 'ٹرانسمیشن', value: t.transmission},
        {label: 'ڈرائیو وہیل نظام', value: t.drivetrain},
      ],
    },
    {
      id: 'car-exterior',
      titleUr: '4. بیرونی باڈی اسٹرکچر، ایروڈائنامکس اور پیمائش',
      contentUr: `${car.modelNameUr} کا بیرونی ڈھانچہ (${car.bodyTypeUr}) ہوا کی مزاحمت کم کرنے اور ہائی وے اسٹیبلٹی بڑھانے کے لیے ونڈ ٹنل میں جانچا گیا ہے۔ بیرونی خصوصیات میں: ${ei.exterior}۔ اس کے علاوہ جسامت و طول و عرض (${ei.dimensions}) اس بات کو یقینی بناتے ہیں کہ شہر کی تنگ گلیوں میں موڑ کاٹنے اور کھلی شاہراہوں پر توازن رکھنے میں بہترین ہم آہنگی قائم رہے۔`,
      metrics: [
        {label: 'جسامت و پیمائش', value: ei.dimensions},
        {label: 'باڈی قسم', value: car.bodyTypeUr},
      ],
    },
    {
      id: 'car-interior',
      titleUr: '5. اندرونی کیبن، نشستیں اور ٹیکنالوجی کا تجربہ',
      contentUr: `مسافروں کے آرام، آواز کی عایق بندی (NVH Insulation) اور ڈرائیور کے کنٹرول تک آسان رسائی اس کیبن کی نمایاں خوبیاں ہیں۔ داخلی تفصیلات میں شامل ہیں: ${ei.interior}۔ ڈیش بورڈ کی ترتیب اس انداز میں کی گئی ہے کہ اہم کنٹرولز ڈرائیور کی نظر ہٹائے بغیر فوری دستیاب ہوں۔`,
    },
    {
      id: 'car-safety',
      titleUr: '6. حفاظتی نظام، چیسس مضبوطی اور بریکنگ انجینئرنگ',
      contentUr: `تحفظ و حفاظت کے باب میں یہ ماڈل «${t.brakesSafety}» سے لیس ہے۔ چیسس میں فرنٹ اور ریئر کرمپل زونز (Crumple Zones) تصادم کی توانائی جذب کرنے کے لیے جبکہ مسافروں کا مرکزی کیبن مضبوط ہائی ٹینسائل اسٹیل سے بنایا گیا ہے تاکہ ہر ممکنہ سڑک کی صورتحال میں ڈرائیور اور خاندان محفوظ رہیں۔`,
      metrics: [{label: 'بریک و حفاظتی فیچرز', value: t.brakesSafety}],
    },
    {
      id: 'car-efficiency',
      titleUr: '7. ایندھن کی بچت، رینج اور عملی کارکردگی (Real-World)',
      contentUr: `عام سڑکوں اور ہائی وے کے حالات میں اس ماڈل کا اوسط مائلیج / رینج: «${t.fuelOrRange}» ہے۔ اصل مائلیج کا انحصار ٹائر پریشر، روڈ گریڈینٹ، ایئر کنڈیشننگ کے استعمال اور بروقت آئل/فلٹر سروس پر ہوتا ہے، تاہم اپنے وقت کے لحاظ سے یہ ماڈل اپنے طبقے میں متوازن ترین کارکردگی دیتا ہے۔`,
      metrics: [{label: 'ایندھن اوسط / EV رینج', value: t.fuelOrRange}],
    },
    {
      id: 'car-pricing',
      titleUr: '8. عالمی قیمت، پاکستانی مارکیٹ ویلیو اور امپورٹ گائیڈ',
      contentUr: `بین الاقوامی مارکیٹ میں اس کی قیمت تقریباً «${car.priceUsdUr}» ہے جبکہ پاکستان کی مارکیٹ (مقامی اسمبلی یا JDM/CBU امپورٹ مع کسٹم ڈیوٹیز، ودہولڈنگ ٹیکس و رجسٹریشن) میں اس کی قیمت «${car.pricePkrUr}» کے لگ بھگ ہے۔ پرزہ جات کی دستیابی اور ری سیل ویلیو کے لحاظ سے خریداری سے پہلے مستند انسپیکشن لازمی کروائیں۔`,
      metrics: [
        {label: 'عالمی قیمت (USD)', value: car.priceUsdUr},
        {label: 'پاکستانی قیمت (PKR)', value: car.pricePkrUr},
      ],
    },
    {
      id: 'car-maintenance',
      titleUr: '9. اہم خوبیاں، محدودیتیں اور مینٹیننس شیڈول',
      contentUr: `• نمایاں خوبیاں: ${brand?.nameUr || car.brandNameUr} کی قابلِ اعتماد انجینئرنگ، مضبوط باڈی بیلنس (${car.bodyTypeUr}) اور ${t.engine} کی پائیداری۔\n• متوازن پہلو: خریداری و سروس کے وقت معیاری گریڈ کا انجن آئل (یا EV بیٹری کولنٹ)، اصلی بریک پیڈز اور تجویز کردہ فیول آکٹین کا استعمال کریں۔\n• تجویز کردہ سروس وقفہ: ہر 5,000 تا 10,000 کلومیٹر پر آئل و فلٹر تبدیلی، ہر 20,000 کلومیٹر پر وہیل الائنمنٹ اور ہر 40,000 کلومیٹر پر ٹرانسمیشن فلوئڈ و بریک سروس۔`,
    },
    {
      id: 'car-legacy',
      titleUr: '10. مدمقابل حریف اور آٹوموبائل تاریخ میں مقام',
      contentUr: `${car.modelNameUr} نے اپنے دور (${car.yearsRange}) میں «${car.bodyTypeUr}» کیٹیگری کی دیگر تمام عالمی گاڑیوں کو سخت مسابقت دی۔ ${brand?.howBuiltUr || ''} یہی وجہ ہے کہ آٹو ماہرین آج بھی ${car.brandNameUr} کی تاریخ میں اس ماڈل کو ایک سنگِ میل سمجھتے ہیں۔`,
    },
  ];
}

export function buildMobile10xEncyclopedia(
  mob: MobileModelEntry,
  brand?: MobileBrandInfo,
): DeepDetailSection[] {
  const isClassic = mob.eraUr === 'کلاسیکی و تاریخی';
  const isApple = mob.brandId === 'apple';

  return [
    {
      id: 'mob-history',
      titleUr: '1. برانڈ ورثہ، ریلیز کی کہانی اور تاریخی اہمیت',
      contentUr: `${mob.modelNameUr} (${mob.modelNameEn}) سنہ ${mob.releaseYear} میں ${mob.brandNameUr} کی جانب سے متعارف کرایا گیا۔ ${mob.whyAndHowUr}\n\nکمپنی کا پسِ منظر (${brand?.countryUr || mob.brandNameUr}): ${brand?.originStoryUr || ''} اس ماڈل کا اہم ترین تعارف «${mob.featuresHighlightUr}» ہے جس نے اس کے دور (${mob.eraUr}) کے اسمارٹ فون معیارات کو نئی شکل دی۔`,
      metrics: [
        {label: 'سالِ اجرا', value: mob.releaseYear},
        {label: 'دورِ موبائل', value: mob.eraUr},
        {label: 'مرکزی ہیڈکوارٹر', value: brand?.headquartersUr || mob.brandNameEn},
      ],
    },
    {
      id: 'mob-silicon',
      titleUr: '2. پروسیسر، چپ سیٹ آرکیٹیکچر اور AI / گرافکس طاقت',
      contentUr: `اس ڈیوائس کا کمپیوٹنگ انجن «${mob.chipsetUr}» ہے جو «${mob.osUr}» کے ساتھ مل کر روزمرہ ایپس، ملٹی ٹاسکنگ اور گرافکس پروسیسنگ چلاتا ہے۔ جدید چپ سیٹ میں CPU کورز کارکردگی اور توانائی کی بچت کے کلسٹرز میں تقسیم ہوتے ہیں جبکہ NPU/GPU امیج پروسیسنگ اور گیمنگ فریم ریٹس کو مستحکم رکھتا ہے۔`,
      metrics: [
        {label: 'پروسیسر (SoC)', value: mob.chipsetUr},
        {label: 'آپریٹنگ سسٹم', value: mob.osUr},
      ],
    },
    {
      id: 'mob-memory',
      titleUr: '3. ریم (RAM)، اسٹوریج اسپیڈ اور تھرمل مینجمنٹ',
      contentUr: `میموری کنفیگریشن: «${mob.ramStorageUr}»۔ تیز رفتار فلیش اسٹوریج اور ریم بینڈوڈتھ اس امر کا تعین کرتی ہے کہ کتنی ایپس بیک وقت میموری میں زندہ رہیں گی اور بڑی 4K فائلیں یا گیمز کتنی تیزی سے لوڈ ہوں گی۔`,
      metrics: [{label: 'میموری و اسٹوریج', value: mob.ramStorageUr}],
    },
    {
      id: 'mob-display',
      titleUr: '4. اسکرین فزکس، کلر ایکوریسی اور ریفریش ریٹ',
      contentUr: `بصری تجربے کے لیے اس میں «${mob.displayUr}» ڈسپلے دیا گیا ہے۔ اسکرین کی پکسل کثافت، روشنی (Nits)، گلاس پروٹیکشن اور کنٹراسٹ تناسب دھوپ میں مطالعہ اور ویڈیو دیکھنے کے معیار کو طے کرتے ہیں۔`,
      metrics: [{label: 'ڈسپلے پینل', value: mob.displayUr}],
    },
    {
      id: 'mob-cameras',
      titleUr: '5. پچھلا کیمرہ سسٹم، لینز آپٹکس اور کمپیوٹیشنل فوٹوگرافی',
      contentUr: `فوٹوگرافی و ویڈیوگرافی کا ہارڈویئر: «${mob.rearCameraUr}»۔ سینسر کا بڑا سائز کم روشنی (Night Photography) میں زیادہ روشنی جذب کرتا ہے جبکہ آپٹیکل امیج اسٹیبلائزیشن (OIS) ہاتھ کی حرکت سے دھندلا پن روک کر صاف ویڈیو ریکارڈنگ ممکن بناتی ہے۔`,
      metrics: [{label: 'پچھلا کیمرہ ماڈیول', value: mob.rearCameraUr}],
    },
    {
      id: 'mob-selfie',
      titleUr: '6. فرنٹ سیلفی کیمرہ، ویڈیو کالنگ اور بائیومیٹرکس',
      contentUr: `فرنٹ پر «${mob.frontCameraUr}» دیا گیا ہے جو سیلفی پورٹریٹس، آن لائن میٹنگز اور چہرے کی پہچان کے لیے استعمال ہوتا ہے۔ سافٹ ویئر الگورتھم اسکن ٹون اور ڈائنامک رینج کو متوازن رکھتے ہیں۔`,
      metrics: [{label: 'فرنٹ کیمرہ', value: mob.frontCameraUr}],
    },
    {
      id: 'mob-battery',
      titleUr: '7. بیٹری کیمسٹری، چارجنگ کرو اور روزانہ اسکرین ٹائم',
      contentUr: `توانائی کا ذریعہ: «${mob.batteryChargingUr}»۔ فاسٹ چارجنگ سرکٹ حرارت کو کنٹرول کرتے ہوئے ابتدائی 50 فیصد چارج تیزی سے مکمل کرتا ہے اور آخری حصے میں بیٹری سیل کی طویل عمر کے لیے کرنٹ کم کر دیتا ہے۔`,
      metrics: [{label: 'بیٹری و چارجنگ', value: mob.batteryChargingUr}],
    },
    {
      id: 'mob-build',
      titleUr: '8. باڈی مٹیریل، پانی/گرد تحفظ اور نیٹ ورک کنیکٹیویٹی',
      contentUr: `ساختی مضبوطی اور وائرلیس رابطے: «${mob.connectivityBuildUr}»۔ چیسس کا فریم (ایلومینیم، اسٹین لیس اسٹیل، ٹائٹینیم یا پولی کاربونیٹ) اور انٹینا بینڈز سگنل کی مضبوطی و گرنے سے حفاظت میں بنیادی کردار ادا کرتے ہیں۔`,
      metrics: [{label: 'باڈی و نیٹ ورک', value: mob.connectivityBuildUr}],
    },
    {
      id: 'mob-market-pk',
      titleUr: '9. عالمی قیمت، پاکستان PTA ٹیکس گائیڈ اور خریداری کا مشورہ',
      contentUr: `• عالمی قیمت: ${mob.priceUsdUr}\n• پاکستانی مارکیٹ قیمت: ${mob.pricePkrUr}\n\nپاکستان میں خریداری کے وقت یاد رکھیں کہ سم چلانے کے لیے ڈیوائس کا **PTA Approved (DIRBS Verified)** ہونا ضروری ہے۔ پی ٹی اے سے غیر منظور شدہ امپورٹڈ فونز میں عارضی یا محدود سم پابندی لاگو ہوتی ہے، اس لیے IMEI کو 8484 پر SMS سے لازمی چیک کریں۔`,
      metrics: [
        {label: 'عالمی قیمت (USD)', value: mob.priceUsdUr},
        {label: 'پاکستانی قیمت (PKR)', value: mob.pricePkrUr},
      ],
    },
    {
      id: 'mob-pros-legacy',
      titleUr: '10. خوبیاں، محدودیتیں، سافٹ ویئر سپورٹ اور مدمقابل ماڈلز',
      contentUr: `• اہم ترین برتری: ${mob.featuresHighlightUr}۔\n• قابلِ توجہ پہلو: ${isClassic ? 'تاریخی ماڈل ہونے کی وجہ سے جدید 5G/ایپ سپورٹ محدود ہے اور صرف کلیکٹرز یا بنیادی کالز کے لیے موزوں ہے۔' : isApple ? 'پی ٹی اے ٹیکس نسبتاً زیادہ ہے، تاہم iOS سافٹ ویئر اپ ڈیٹس و ری سیل ویلیو بے مثال رہتی ہے۔' : 'تازہ ترین سیکیورٹی پیچ اور اصل چارجر کا استعمال بیٹری و اسکرین کی طویل عمر کا ضامن ہے۔'}\n• حریف موازنہ: ${brand?.howBuiltUr || mob.brandNameUr + ' کا یہ ماڈل اپنے سال کے صفِ اول کے حریفوں میں نمایاں مقام رکھتا ہے۔'}`,
    },
  ];
}
