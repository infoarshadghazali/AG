export interface MobileBrandInfo {
  id: string;
  rank: number;
  nameUr: string;
  nameEn: string;
  countryUr: string;
  foundedYear: number;
  founderUr: string;
  headquartersUr: string;
  originStoryUr: string;
  whyBuiltUr: string;
  howBuiltUr: string;
  milestonesUr: string[];
}

export interface MobileModelEntry {
  id: string;
  brandId: string;
  brandNameUr: string;
  brandNameEn: string;
  modelNameEn: string;
  modelNameUr: string;
  releaseYear: string;
  eraUr: 'کلاسیکی و تاریخی' | 'اسمارٹ دور' | 'تازہ ترین 2024–2026';
  osUr: string;
  chipsetUr: string;
  displayUr: string;
  ramStorageUr: string;
  rearCameraUr: string;
  frontCameraUr: string;
  batteryChargingUr: string;
  connectivityBuildUr: string;
  featuresHighlightUr: string;
  whyAndHowUr: string;
  priceUsdUr: string;
  pricePkrUr: string;
  searchIndex: string;
}

export const TOP_10_MOBILE_BRANDS: MobileBrandInfo[] = [
  {
    id: 'apple',
    rank: 1,
    nameUr: 'ایپل (آئی فون)',
    nameEn: 'Apple Inc. (iPhone)',
    countryUr: 'امریکہ',
    foundedYear: 1976,
    founderUr: 'اسٹیو جابز، اسٹیو ووزنیاک اور رونالڈ وین (موبائل لیڈ: اسٹیو جابز و جونی آئیو)',
    headquartersUr: 'کوپرٹینو، کیلیفورنیا، امریکہ',
    originStoryUr:
      'کمپیوٹرز اور iPod کے بعد اسٹیو جابز نے محسوس کیا کہ موبائل فون مستقبل میں میوزک پلیئر کی جگہ لے لے گا۔ خفیہ «Project Purple» کے تحت 2.5 سال کی محنت سے 9 جنوری 2007 کو پہلا iPhone پیش کیا گیا جس نے بٹنوں والے کی پیڈ کو ہمیشہ کے لیے ختم کر کے ملٹی ٹچ اسکرین متعارف کرائی۔',
    whyBuiltUr:
      '«آئی پوڈ، فون اور انٹرنیٹ کمیونیکیٹر» کو ایک سادہ، انتہائی تیز اور محفوظ ڈیوائس میں یکجا کرنا تاکہ صارف پیچیدہ بٹنوں کے بجائے اپنی انگلیوں سے اسکرین چلا سکے۔',
    howBuiltUr:
      'مکمل ہارڈویئر و سافٹ ویئر (iOS) انضمام، اپنی کسٹم Apple Silicon A-سیریز چپس، App Store ایکو سسٹم اور رازداری (Privacy) پر سخت توجہ نے آئی فون کو دنیا کی سب سے منافع بخش اسمارٹ فون سیریز بنایا۔',
    milestonesUr: [
      '2007: پہلا iPhone — ملٹی ٹچ اسکرین انقلاب۔',
      '2008: App Store اور iPhone 3G۔',
      '2010: iPhone 4 — Retina ڈسپلے اور سیلفی کیمرہ۔',
      '2017: iPhone X — ہوم بٹن ختم، Face ID اور OLED ایج-ٹو-ایج۔',
      '2024–2026: iPhone 16 Pro Max (A18 Pro, Apple Intelligence) و 16e۔',
    ],
  },
  {
    id: 'samsung',
    rank: 2,
    nameUr: 'سام سنگ',
    nameEn: 'Samsung Electronics (Galaxy)',
    countryUr: 'جنوبی کوریا',
    foundedYear: 1969,
    founderUr: 'لی بیونگ چول (Lee Byung-chul)',
    headquartersUr: 'سوون، جنوبی کوریا',
    originStoryUr:
      '1988 میں جنوبی کوریا کا پہلا موبائل SH-100 بنایا۔ 2009–2010 میں Android کو اپنا کر Galaxy S سیریز متعارف کرائی اور دنیا کی سب سے بڑی اسمارٹ فون فروخت کرنے والی کمپنی بن گئی۔',
    whyBuiltUr:
      'انٹری لیول سے لے کر فلیگ شپ، S-Pen پروڈکٹیوٹی اور فولڈ ایبل اسکرینوں تک ہر بجٹ کے صارف کو دنیا کی بہترین AMOLED ڈسپلے اور کیمرہ ٹیکنالوجی دینا۔',
    howBuiltUr:
      'اپنی خود کی OLED اسکرینز، NAND فلیش، 200MP کیمرہ سینسرز اور فولڈنگ UTG شیشہ خود تیار کر کے Galaxy S، Galaxy Z Fold/Flip اور Galaxy A سیریز میں عالمی معیار قائم کیا۔',
    milestonesUr: [
      '1988: Samsung SH-100 — کوریا کا پہلا موبائل۔',
      '2010–2011: Galaxy S اور S II — Super AMOLED انقلاب۔',
      '2011: Galaxy Note — بڑی اسکرین (Phablet) اور S-Pen کا بانی۔',
      '2019: Galaxy Fold — دنیا کے پہلے کمرشل فولڈ ایبل فون کی شروعات۔',
      '2024–2026: Galaxy S25 Ultra، Z Fold 6، Z Flip 6 اور Galaxy AI۔',
    ],
  },
  {
    id: 'xiaomi',
    rank: 3,
    nameUr: 'شیاؤمی (ریڈمی / پوکو)',
    nameEn: 'Xiaomi Corporation',
    countryUr: 'چین',
    foundedYear: 2010,
    founderUr: 'لی جون (Lei Jun)',
    headquartersUr: 'بیجنگ، چین',
    originStoryUr:
      'اپریل 2010 میں سافٹ ویئر انجینئر لی جون نے MIUI ROM سے آغاز کیا اور اگست 2011 میں Xiaomi Mi 1 لانچ کر کے دنیا کو حیران کر دیا: فلیگ شپ اسپیسیفیکیشن آدھی قیمت پر!',
    whyBuiltUr:
      '«عوام کے لیے دیانت دار قیمتوں پر شاندار ٹیکنالوجی» — ہر عام صارف بشمول پاکستان و ایشیا میں سستے بجٹ میں بہترین چپ سیٹ، بڑی بیٹری اور تیز چارجنگ پہنچانا۔',
    howBuiltUr:
      'آن لائن براہِ راست فروخت، کمیونٹی فیڈبیک (HyperOS)، Leica کے ساتھ کیمرہ شراکت داری اور تین مضبوط ذیلی برانڈز (Xiaomi فلیگ شپ، Redmi عوامی، Poco پرفارمنس) کے ذریعے ٹاپ 3 گلوبل برانڈ بنی۔',
    milestonesUr: [
      '2011: Xiaomi Mi 1 — آن لائن فلیش سیل انقلاب۔',
      '2014–2019: Redmi Note سیریز — عالمی بجٹ کنگ۔',
      '2016: Mi Mix — دنیا کا پہلا بیزل لیس کانسیپٹ۔',
      '2022–2025: Leica کیمرہ شراکت اور 120W HyperCharge۔',
      '2024–2026: Xiaomi 15 Ultra، Redmi Note 14 Pro+ اور Poco F6/X7۔',
    ],
  },
  {
    id: 'vivo',
    rank: 4,
    nameUr: 'ویوو',
    nameEn: 'vivo Mobile Communication',
    countryUr: 'چین',
    foundedYear: 2009,
    founderUr: 'شین وی (Shen Wei)',
    headquartersUr: 'ڈونگ گوان، گوانگ ڈونگ، چین',
    originStoryUr:
      'شین وی نے 2009 میں vivo کی بنیاد رکھی۔ 2012 میں دنیا کا پتلا ترین اسمارٹ فون X1 (Hi-Fi آڈیو چپ کے ساتھ) بنایا اور 2018 میں دنیا کا پہلا ان-ڈسپلے فنگرپرنٹ اسکینر اور پاپ اپ سیلفی کیمرہ NEX متعارف کرایا۔',
    whyBuiltUr:
      'موبائل فوٹوگرافی (خاص طور پر پورٹریٹ، گمبل اسٹیبلائزیشن اور Aura Light)، Hi-Fi آڈیو اور اسلم خوبصورت ڈیزائن میں قیادت کرنا۔',
    howBuiltUr:
      'جرمن آپٹکس کمپنی ZEISS کے ساتھ طویل مدتی اشتراک، اپنی کسٹم امیجنگ V-چپس (V3+) اور پاکستان میں مضبوط V و Y سیریز کے ذریعے صفِ اول میں مقام بنایا۔',
    milestonesUr: [
      '2012: vivo X1 — دنیا کی پہلی Hi-Fi آڈیو چپ والا فون۔',
      '2018: X20 Plus UD & NEX — ان-ڈسپلے فنگرپرنٹ و پاپ اپ کیمرہ بانی۔',
      '2020: X50 Pro — پہلا مائیکرو گمبل کیمرہ اسٹیبلائزیشن۔',
      '2020–2025: ZEISS پروفیشنل پورٹریٹ و 200MP APO ٹیلی فوٹو۔',
      '2024–2026: vivo X200 Pro، V40/V50، iQOO 13 اور Y300۔',
    ],
  },
  {
    id: 'oppo',
    rank: 5,
    nameUr: 'اوپو',
    nameEn: 'OPPO Electronics',
    countryUr: 'چین',
    foundedYear: 2004,
    founderUr: 'ٹونی چن (Tony Chen)',
    headquartersUr: 'ڈونگ گوان، چین',
    originStoryUr:
      'MP3/DVD پلیئرز کے بعد 2008 میں موبائل دنیا میں قدم رکھا۔ 2012 میں Finder، 2013 میں گھومنے والا کیمرہ N1 اور 2014 میں مشہورِ زمانہ VOOC فاسٹ چارجنگ ایجاد کر کے انڈسٹری بدل دی۔',
    whyBuiltUr:
      'چارجنگ کے انتظار کو منٹوں میں سمیٹنا («5 منٹ چارج، 2 گھنٹے بات»)، سیلفی بیوٹیفکیشن اور انتہائی پائیدار و پرکشش Reno و A سیریز بنانا۔',
    howBuiltUr:
      'VOOC / SuperVOOC کم وولٹیج فاسٹ چارجنگ پیٹنٹس، Hasselblad کلر سائنس اور IP69 واٹر پروف گلاس باڈی کے ساتھ عالمی ٹاپ 5 میں شامل رہا۔',
    milestonesUr: [
      '2014: Find 7 — VOOC فلیش چارج کا عالمی آغاز۔',
      '2018: Find X — موٹرائزڈ سلائیڈنگ کیمرہ۔',
      '2019: 10x ہائبرڈ پیرسکوپ زوم ٹیکنالوجی۔',
      '2022: Hasselblad شراکت اور Find N فولڈ ایبل سیریز۔',
      '2024–2026: Find X8 Pro، Reno 13 Pro اور Oppo A3 Pro (ملٹری گ्रेड)۔',
    ],
  },
  {
    id: 'huawei',
    rank: 6,
    nameUr: 'ہواوے',
    nameEn: 'Huawei Technologies',
    countryUr: 'چین',
    foundedYear: 1987,
    founderUr: 'رین ژینگفی (Ren Zhengfei)',
    headquartersUr: 'شینزین، چین',
    originStoryUr:
      'ٹیلی کام سوئچنگ سے آغاز کر کے 2003 میں ہینڈسیٹ ڈویژن کھولا۔ P20/P30 Pro کے ساتھ موبائل نائٹ فوٹوگرافی میں انقلاب برپا کیا اور امریکی پابندیوں کے باوجود اپنا مکمل HarmonyOS و Kirin چپ سیٹ بنا کر تاریخ رقم کی۔',
    whyBuiltUr:
      'نیٹ ورک سگنلز میں برتری، پیریسکوپ زوم، کم روشنی کی حیران کن فوٹوگرافی (RYYB سینسر) اور آزاد HarmonyOS آپریٹنگ سسٹم۔',
    howBuiltUr:
      'اپنی خود کی HiSilicon Kirin پروسیسرز، XMAGE امیجنگ ٹیکنالوجی اور دنیا کی پہلی دو بار مڑنے والی اسکرین (Mate XT Tri-Fold) تیار کر کے کم بیک کیا۔',
    milestonesUr: [
      '2016: Huawei P9 — Leica ڈوئل کیمرہ انقلاب۔',
      '2019: P30 Pro — 50x پیریسکوپ زوم اور RYYB نائٹ ویژن۔',
      '2019–2023: HarmonyOS اور اپنی مکمل سافٹ ویئر آزادی۔',
      '2024: Mate XT Ultimate — دنیا کا پہلا Tri-Fold اسمارٹ فون۔',
      '2024–2026: Pura 70 Ultra اور Mate 70 Pro+۔',
    ],
  },
  {
    id: 'oneplus',
    rank: 7,
    nameUr: 'ون پلس',
    nameEn: 'OnePlus Technology',
    countryUr: 'چین',
    foundedYear: 2013,
    founderUr: 'پیٹ لاؤ (Pete Lau) اور کارل پئی (Carl Pei)',
    headquartersUr: 'شینزین، چین',
    originStoryUr:
      'دسمبر 2013 میں «Never Settle» نعرے کے ساتھ وجود میں آئی۔ اپریل 2014 میں OnePlus One کو «Flagship Killer» کے طور پر محض $299 میں پیش کر کے ٹیک شائقین میں دھوم مچا دی۔',
    whyBuiltUr:
      'بغیر فالتو سافٹ ویئر (Bloatware) کے انتہائی تیز OxygenOS تجربہ، تیز ترین چپ سیٹ اور 100W فاسٹ چارجنگ مہیا کرنا۔',
    howBuiltUr:
      'Alert Slider مکینیکل سوئچ، SuperVOOC 80–100W چارجنگ، LTPO 120Hz اسکرینیں اور Hasselblad کیمرہ ٹیوننگ سے عالمی فلیگ شپ معیار برقرار رکھا۔',
    milestonesUr: [
      '2014: OnePlus One — اصل «فلیگ شپ کلر»۔',
      '2016–2018: Dash Charge اور 6T ان-ڈسپلے اسکینر۔',
      '2019: OnePlus 7 Pro — 90Hz فلوئڈ AMOLED و پاپ اپ کیمرہ۔',
      '2023: OnePlus Open — بہترین فولڈ ایبل میں شمار۔',
      '2024–2026: OnePlus 13 (6,000 mAh سلیکون کاربن بیٹری) اور Nord 4۔',
    ],
  },
  {
    id: 'google',
    rank: 8,
    nameUr: 'گوگل (پکسل / نیکسس)',
    nameEn: 'Google LLC (Pixel & Nexus)',
    countryUr: 'امریکہ',
    foundedYear: 1998,
    founderUr: 'لیری پیج، سرگئی برن و رک اوسٹرلوہ (ہارڈویئر)',
    headquartersUr: 'ماؤنٹین ویو، کیلیفورنیا، امریکہ',
    originStoryUr:
      '2010 میں HTC کے ساتھ Google Nexus One سے Android کا خالص معیار دکھایا۔ اکتوبر 2016 میں «Made by Google» یعنی پہلا Pixel پیش کیا جس نے کم میگا پکسل کے باوجود صرف Computational Photography (HDR+) سے سب کو پچھاڑ دیا۔',
    whyBuiltUr:
      'Android کا خالص ترین ورژن، 7 سالہ سافٹ ویئر اپ ڈیٹس، اور AI پر مبنی فوٹوگرافی (Magic Eraser, Best Take, Night Sight) دنیا کو دکھانا۔',
    howBuiltUr:
      'اپنی کسٹم Google Tensor چپس، Titan M2 سیکیورٹی چپ اور Gemini AI انٹیگریشن کو براہِ راست ہارڈویئر میں سمویا۔',
    milestonesUr: [
      '2010: Nexus One — Android ڈویلپرز کا معیار۔',
      '2016: Google Pixel 1 — HDR+ اور لامحدود کلاؤڈ فوٹو بیک اپ۔',
      '2018: Pixel 3 — Night Sight (رات میں دن جیسی تصویر)۔',
      '2021: Pixel 6 — پہلی کسٹم Google Tensor چپ اور نیا کیمرہ بار۔',
      '2024–2026: Pixel 9 Pro XL اور Pixel 9 Pro Fold (7 سال اپ ڈیٹس)۔',
    ],
  },
  {
    id: 'motorola',
    rank: 9,
    nameUr: 'موٹرولا',
    nameEn: 'Motorola Mobility',
    countryUr: 'امریکہ',
    foundedYear: 1928,
    founderUr: 'پال گالون (موبائل موجد: مارٹن کوپر 1973)',
    headquartersUr: 'شکاگو، الینوائے، امریکہ',
    originStoryUr:
      '3 اپریل 1973 کو موٹرولا کے انجینئر مارٹن کوپر نے نیویارک کی سڑک پر کھڑے ہو کر دنیا کی سب سے پہلی ہینڈ ہیلڈ موبائل فون کال کی! 1983 میں پہلا تجارتی موبائل DynaTAC 8000X، پھر StarTAC اور 2004 میں دنیا کا مشہور ترین RAZR V3 بنایا۔',
    whyBuiltUr:
      'انسان کو دفتر اور گھر کی تار والے ٹیلیفون سے آزاد کر کے جیب میں چلنے والا ذاتی مواصلاتی نظام دینا۔',
    howBuiltUr:
      'سیلولر ٹیکنالوجی کے بانی پیٹنٹس، کلین اسٹاک اینڈرائیڈ سافٹ ویئر، شیک ٹو ٹارچ (Moto Actions) اور جدید فولڈ ایبل Razr Ultra سیریز کے ساتھ آج بھی مضبوط ہے۔',
    milestonesUr: [
      '1973/1983: DynaTAC 8000X — انسانی تاریخ کا پہلا سیل فون۔',
      '1996: StarTAC — دنیا کا پہلا کلیم شیل (Flip) موبائل۔',
      '2004: RAZR V3 — 13 کروڑ فروخت کے ساتھ آئیکونک فلپ فون۔',
      '2013: Moto G — بجٹ اینڈرائیڈ فونز کا نیا معیار۔',
      '2024–2026: Motorola Edge 50 Ultra اور Razr 50 Ultra۔',
    ],
  },
  {
    id: 'nokia',
    rank: 10,
    nameUr: 'نوکیا (HMD)',
    nameEn: 'Nokia / HMD Global',
    countryUr: 'فن لینڈ',
    foundedYear: 1865,
    founderUr: 'فریڈرک آئیڈسٹام (موبائل دور: جُرما اولِلا 1990s)',
    headquartersUr: 'ایسپو، فن لینڈ',
    originStoryUr:
      'فن لینڈ میں کاغذ اور ربڑ کے کاروبار سے شروع ہو کر 1992 میں دنیا کا پہلا کمرشل GSM فون Nokia 1011 بنایا۔ 2000 میں «ناقابلِ شکست» Nokia 3310، 2003 میں تاریخ کا سب سے زیادہ بکنے والا Nokia 1100 (25 کروڑ یونٹس!) اور N95 پیش کیا۔',
    whyBuiltUr:
      'ایسے پائیدار، سادہ اور لمبی بیٹری والے فون بنانا جو گرنے، سردی اور روزمرہ کی سختیوں میں بھی ساتھ نہ چھوڑیں۔',
    howBuiltUr:
      'پولی کاربونیٹ مضبوط شیل، عالمی GSM/5G پیٹنٹس، Carl Zeiss لینز اور اب HMD کے تحت خود مرمت ہونے والے (Repairable) اور رگڈ فونز بنانا۔',
    milestonesUr: [
      '1992: Nokia 1011 — دنیا کا پہلا GSM موبائل۔',
      '2000: Nokia 3310 — پائیداری و Snake گیم کی عالمی علامت۔',
      '2003: Nokia 1100 — انسانی تاریخ کا نمبر 1 فروخت ہونے والا فون (25 کروڑ+)۔',
      '2007: Nokia N95 — Wi-Fi، GPS اور 5MP Zeiss کیمرہ آل-ان-ون۔',
      '2024–2026: Nokia XR21 رگڈ و HMD Skyline (خود مرمت)۔',
    ],
  },
];

export type RawMobileTuple = [
  id: string,
  brandId: string,
  modelNameEn: string,
  modelNameUr: string,
  releaseYear: string,
  eraUr: 'کلاسیکی و تاریخی' | 'اسمارٹ دور' | 'تازہ ترین 2024–2026',
  osUr: string,
  chipsetUr: string,
  displayUr: string,
  ramStorageUr: string,
  rearCameraUr: string,
  frontCameraUr: string,
  batteryChargingUr: string,
  connectivityBuildUr: string,
  featuresHighlightUr: string,
  whyAndHowUr: string,
  priceUsdUr: string,
  pricePkrUr: string,
];

const mBrandMap = new Map(TOP_10_MOBILE_BRANDS.map((b) => [b.id, b]));

export function buildMobileEntry(row: RawMobileTuple): MobileModelEntry {
  const b = mBrandMap.get(row[1])!;
  return {
    id: row[0],
    brandId: row[1],
    brandNameUr: b.nameUr,
    brandNameEn: b.nameEn,
    modelNameEn: row[2],
    modelNameUr: row[3],
    releaseYear: row[4],
    eraUr: row[5],
    osUr: row[6],
    chipsetUr: row[7],
    displayUr: row[8],
    ramStorageUr: row[9],
    rearCameraUr: row[10],
    frontCameraUr: row[11],
    batteryChargingUr: row[12],
    connectivityBuildUr: row[13],
    featuresHighlightUr: row[14],
    whyAndHowUr: row[15],
    priceUsdUr: row[16],
    pricePkrUr: row[17],
    searchIndex: `${b.nameUr} ${b.nameEn} ${row[2]} ${row[3]} ${row[4]} ${row[7]} ${row[8]} ${row[10]}`.toLowerCase(),
  };
}
