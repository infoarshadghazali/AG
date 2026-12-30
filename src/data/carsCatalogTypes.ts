export interface CarBrandInfo {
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

export interface CarTechnicalSpecs {
  engine: string;
  horsepower: string;
  torque: string;
  transmission: string;
  drivetrain: string;
  fuelOrRange: string;
  brakesSafety: string;
}

export interface CarExteriorInterior {
  exterior: string;
  interior: string;
  dimensions: string;
}

export interface CarModelEntry {
  id: string;
  brandId: string;
  brandNameUr: string;
  brandNameEn: string;
  modelNameEn: string;
  modelNameUr: string;
  yearsRange: string;
  eraUr: 'کلاسیکی و تاریخی' | 'جدید عہد' | 'تازہ ترین 2024–2026';
  bodyTypeUr: string;
  inventorAndOriginUr: string;
  whyAndHowUr: string;
  technicalSpecsUr: CarTechnicalSpecs;
  exteriorInteriorUr: CarExteriorInterior;
  priceUsdUr: string;
  pricePkrUr: string;
  searchIndex: string;
}

export const TOP_10_CAR_BRANDS: CarBrandInfo[] = [
  {
    id: 'toyota',
    rank: 1,
    nameUr: 'ٹویوٹا',
    nameEn: 'Toyota Motor Corporation',
    countryUr: 'جاپان',
    foundedYear: 1937,
    founderUr: 'کی ایچیرو ٹویوڈا (Kiichiro Toyoda)',
    headquartersUr: 'ٹویوٹا سٹی، ایچی، جاپان',
    originStoryUr:
      'کی ایچیرو ٹویوڈا کے والد ساکیشی ٹویوڈا نے خودکار کرگھے (Automated Looms) بنا کر سرمایہ کمایا۔ 1933 میں کی ایچیرو نے آٹوموبائل ڈویژن شروع کیا، 1936 میں پہلی کار Model AA بنائی اور 28 اگست 1937 کو باضابطہ Toyota Motor Co کی بنیاد رکھی۔',
    whyBuiltUr:
      'جاپان کی صنعتی خود کفالت، عام شہریوں کے لیے سستی اور بے پناہ پائیدار سواری فراہم کرنا، اور «کائزن / Toyota Production System» کے ذریعے صفر نقص (Zero Defect) گاڑیاں تیار کرنا اس کے قیام کا اصل مقصد تھا۔',
    howBuiltUr:
      'امریکی و یورپی انجنوں کا گہرا مطالعہ کر کے Type-A انجن تیار کیا، پھر «Just-in-Time» اور «Kanban» مینوفیکچرنگ نظام ایجاد کیا جسے آج پوری دنیا کا آٹو انڈسٹری معیار مانا جاتا ہے۔ 1997 میں دنیا کی پہلی بڑے پیمانے کی ہائبرڈ کار Prius متعارف کرائی۔',
    milestonesUr: [
      '1936: پہلی مسافر کار Toyota AA اور G1 ٹرک متعارف ہوا۔',
      '1951: Land Cruiser (BJ) نے آف روڈ پائیداری کا نیا عالمی معیار قائم کیا۔',
      '1966: Toyota Corolla کا آغاز جو دنیا کی سب سے زیادہ فروخت ہونے والی کار (5 کروڑ+) بنی۔',
      '1997: Prius — دنیا کی پہلی کامیاب سیریز ہائبرڈ کار۔',
      '2024–2026: Corolla Cross HEV، Land Cruiser 300/250 اور سالڈ اسٹیٹ بیٹری ٹیکنالوجی۔',
    ],
  },
  {
    id: 'honda',
    rank: 2,
    nameUr: 'ہونڈا',
    nameEn: 'Honda Motor Co.',
    countryUr: 'جاپان',
    foundedYear: 1948,
    founderUr: 'سوئیچیرو ہونڈا اور تاکیو فوجیساوا',
    headquartersUr: 'میناتو، ٹوکیو، جاپان',
    originStoryUr:
      'دوسری جنگِ عظیم کے بعد تباہ حال جاپان میں سوئیچیرو ہونڈا نے 1946 میں بائیسکلوں میں چھوٹے فوجی ریڈیو جنریٹر انجن فٹ کر کے موٹرائزڈ سائیکلیں بنائیں۔ ستمبر 1948 میں باقاعدہ Honda Motor Co کا قیام عمل میں آیا اور 1963 میں T360 ٹرک و S500 اسپورٹس کار سے چار پہیوں کی دنیا میں قدم رکھا۔',
    whyBuiltUr:
      'ایندھن کی بچت، اعلیٰ RPM انجن انجینئرنگ (VTEC ٹیکنالوجی)، ماحولیاتی صفائی (1970s CVCC کم آلودگی انجن) اور ڈرائیونگ کی خالص لذت فراہم کرنا ہونڈا کا بنیادی نصب العین تھا۔',
    howBuiltUr:
      'انجینئرنگ فرسٹ فلسفے کے تحت فارمولا-1 ریسنگ ٹریک پر تجربات کیے اور 1989 میں تاریخ ساز VTEC (Variable Valve Timing) نظام ایجاد کیا جس نے چھوٹے انجنوں کو اسپورٹس کار جیسی طاقت اور بہترین مائلیج بیک وقت فراہم کیا۔',
    milestonesUr: [
      '1963: ہونڈا کی پہلی کاریں S500 اسپورٹس اور T360 منی ٹرک۔',
      '1972: پہلی Civic اور CVCC کلین انجن جس نے بغیر کیٹالیٹک کنورٹر امریکی اخراج قانون پاس کیا۔',
      '1976: Accord مڈ سائز سیڈان نے عالمی معیار طے کیا۔',
      '1990: Honda NSX سپر کار — ایلومینیم مونوکوک باڈی کے ساتھ۔',
      '2024–2026: Civic Type R FL5، e:HEV ہائبرڈ لائن اور Honda City/HR-V جنریشنز۔',
    ],
  },
  {
    id: 'suzuki',
    rank: 3,
    nameUr: 'سوزوکی',
    nameEn: 'Suzuki Motor Corporation',
    countryUr: 'جاپان',
    foundedYear: 1909,
    founderUr: 'میچیو سوزوکی (Michio Suzuki)',
    headquartersUr: 'ہاماماتسو، شیزوکا، جاپان',
    originStoryUr:
      'میچیو سوزوکی نے اکتوبر 1909 میں بنکر مشینیں (Looms) بنانے سے آغاز کیا۔ جاپانی سڑکوں اور عام گھرانوں کی ضرورت دیکھتے ہوئے 1955 میں Suzuki Suzulight متعارف کرائی جو فرنٹ وہیل ڈرائیو اور 4-وہیل انڈیپینڈنٹ سسپنشن والی جاپان کی انقلابی منی کار تھی۔',
    whyBuiltUr:
      'کم قیمت، کم وزن، تنگ گلیوں و پہاڑی راستوں میں آسانی سے چلنے والی اور کم ایندھن کھانے والی Kei و کمپیکٹ کاریں بنانا تاکہ متوسط طبقہ کار کا مالک بن سکے۔',
    howBuiltUr:
      'ہلکے وزن کے TECT چیسس، 660cc K-سیریز انجنز اور آل-گرپ (AllGrip 4x4) آف روڈ انجینئرنگ (Jimny) پر توجہ مرکوز کر کے پاکستان، بھارت، جاپان اور یورپ کی سب سے قابلِ اعتماد بجٹ کار ساز کمپنی بنی۔',
    milestonesUr: [
      '1955: Suzulight — جاپانی Kei کار انقلاب کا آغاز۔',
      '1970: Jimny (LJ10) — ہلکی ترین مگر ناقابلِ شکست 4x4 آف روڈر۔',
      '1979: Suzuki Alto (FX / Mehran کی بنیاد) — عالمی بجٹ ہیچ بیک انقلاب۔',
      '1988: Vitara نے جدید کمپیکٹ SUV کی بنیاد رکھی۔',
      '2024–2026: Alto 660cc VXL، Swift 4th Gen، Jimny 5-Door اور e-Vitara EV۔',
    ],
  },
  {
    id: 'mercedes',
    rank: 4,
    nameUr: 'مرسڈیز بینز',
    nameEn: 'Mercedes-Benz',
    countryUr: 'جرمنی',
    foundedYear: 1886,
    founderUr: 'کارل بینز اور گوٹلیب ڈیملر',
    headquartersUr: 'اسٹٹگارٹ، جرمنی',
    originStoryUr:
      '29 جنوری 1886 کو کارل بینز نے جرمنی میں «Benz Patent-Motorwagen» کا پیٹنٹ کرایا جو دنیا کی سب سے پہلی پیٹرول انجن آٹوموبائل تھی۔ 1926 میں بینز اینڈ سائے اور ڈیملر موٹورین کے انضمام سے «مرسڈیز بینز» وجود میں آئی۔',
    whyBuiltUr:
      'گھوڑا گاڑیوں کا متبادل ایک خودکار سواری ایجاد کرنا اور بعد ازاں دنیا بھر میں آٹوموبائل سیفٹی، لگژری اور انجینئرنگ کا اعلیٰ ترین معیار («The Best or Nothing») قائم کرنا۔',
    howBuiltUr:
      'پہلا فور اسپیڈ گیئر، کرمپل زون (Crumple Zone)، ABS اینٹی لاک بریک (1978)، ایئر بیگز، ESP اور لیول-3 آٹونومس ڈرائیو پائلٹ جیسی بیشتر جدید حفاظتی ٹیکنالوجیز مرسڈیز ہی نے ایجاد کر کے S-Class میں متعارف کرائیں۔',
    milestonesUr: [
      '1886: Benz Patent-Motorwagen — انسانی تاریخ کی پہلی کار۔',
      '1954: 300 SL Gullwing — فیول انجیکشن والی پہلی اسپورٹس کار۔',
      '1972/1978: W116 S-Class اور دنیا کا پہلا الیکٹرانک ABS سسٹم۔',
      '1979: G-Class (G-Wagon) — لیجنڈری لگژری 4x4۔',
      '2024–2026: EQS، S580، G580 Electric EQ اور AMG GT 63۔',
    ],
  },
  {
    id: 'bmw',
    rank: 5,
    nameUr: 'بی ایم ڈبلیو',
    nameEn: 'BMW (Bayerische Motoren Werke)',
    countryUr: 'جرمنی',
    foundedYear: 1916,
    founderUr: 'کارل ریپ، گستاو اوٹو اور فرانز جوزف پوپ',
    headquartersUr: 'میونخ، جرمنی',
    originStoryUr:
      '1916 میں ہوائی جہاز کے انجن بنانے سے آغاز ہوا۔ 1928 میں آئزن اخ کار فیکٹری خرید کر 1929 میں اپنی پہلی کار BMW 3/15 بنائی، اور 1962 کی «Neue Klasse (BMW 1500)» نے جدید اسپورٹس سیڈان کا تصور پیدا کیا۔',
    whyBuiltUr:
      'ڈرائیور کے لیے خالص اسپورٹی کنٹرول، 50:50 وزن کی تقسیم، ریئر وہیل ڈرائیو کا توازن اور لگژری و پرفارمنس («Ultimate Driving Machine») کو یکجا کرنا۔',
    howBuiltUr:
      'ان-لائن 6 سلنڈر (Inline-6) انجنز، کاربن فائبر چیسس، iDrive انفوٹینمنٹ (2001) اور Neue Klasse الیکٹرک پلیٹ فارم کی بدولت اسپورٹس لگژری دنیا کی سرفہرست کمپنی بنی۔',
    milestonesUr: [
      '1962: BMW 1500 (Neue Klasse) نے کمپنی کو عالمی شناخت دی۔',
      '1972–1975: 5-Series اور مشہور ترین 3-Series کا آغاز۔',
      '1986: E30 M3 — موٹرسپورٹ تاریخ کی کامیاب ترین ٹورنگ کار۔',
      '1999: X5 — دنیا کی پہلی «SAV» (Sports Activity Vehicle)۔',
      '2024–2026: BMW i7 لگژری ای وی، G90 M5 Hybrid اور X5 LCI۔',
    ],
  },
  {
    id: 'volkswagen',
    rank: 6,
    nameUr: 'فوکس ویگن',
    nameEn: 'Volkswagen Group',
    countryUr: 'جرمنی',
    foundedYear: 1937,
    founderUr: 'فرڈینینڈ پورشه (ڈیزائنر) / وولفس برگ ورکس',
    headquartersUr: 'وولفس برگ، جرمنی',
    originStoryUr:
      '1937 میں جرمنی میں «عوام کی گاڑی» (People’s Car) کے وژن سے آغاز ہوا۔ فرڈینینڈ پورشے نے ایئر کولڈ ریئر انجن والی مشہور Beetle ڈیزائن کی جو 1945 کے بعد دنیا بھر میں کروڑوں کی تعداد میں بنی۔',
    whyBuiltUr:
      'ایک سادہ، مضبوط، پانچ افراد کے خاندان کی گنجائش والی اور ہر موسم میں چلنے والی عوامی کار بنانا، اور بعد میں 1974 میں Golf کے ذریعے فرنٹ وہیل ہیچ بیک کا جدید سانچہ تیار کرنا۔',
    howBuiltUr:
      'MQB ماڈیولر پلیٹ فارم اور MEB الیکٹرک پلیٹ فارم بنا کر ایک ہی مستحکم انجینئرنگ بنیاد پر ہیچ بیک، سیڈان اور SUV کی بے شمار نسلیں تیار کیں۔',
    milestonesUr: [
      '1938: Type 1 Beetle (2 کروڑ 15 لاکھ+ یونٹس کی تیاری)۔',
      '1950: Type 2 Microbus / Transporter — پہلی جدید مسافر وین۔',
      '1974: Volkswagen Golf Mk1 — جدید ہیچ بیک و GTI ہاٹ ہیچ کا بانی۔',
      '2002: Touareg اور دنیا کے جدید ترین DSG ڈوئل کلچ گیئر باکس۔',
      '2024–2026: Golf Mk8.5، Tiguan Gen 3، ID.4 اور ID.7 EV۔',
    ],
  },
  {
    id: 'ford',
    rank: 7,
    nameUr: 'فورڈ',
    nameEn: 'Ford Motor Company',
    countryUr: 'امریکہ',
    foundedYear: 1903,
    founderUr: 'ہنری فورڈ',
    headquartersUr: 'ڈیئربورن، مشی گن، امریکہ',
    originStoryUr:
      'ہنری فورڈ نے 16 جون 1903 کو فورڈ موٹر کمپنی قائم کی۔ 1908 میں «Model T» اور 1913 میں «Moving Assembly Line» شروع کر کے تاریخ بدل دی — کار سازی کا وقت 12 گھنٹے سے کم ہو کر 93 منٹ رہ گیا۔',
    whyBuiltUr:
      'گاڑی کو امیروں کے کھلونے کے بجائے عام کسان اور مزدور کی پہنچ میں لانا؛ «میں ایسی کار بناؤں گا جسے عام آدمی بھی خرید سکے»۔',
    howBuiltUr:
      'متحرک اسمبلی لائن، انٹرچینج ایبل پارٹس، V8 فلیٹ ہیڈ انجن، EcoBoost ٹربو ٹیکنالوجی اور دنیا کی سب سے کامیاب پک اپ سیریز F-Series کے ذریعے آٹو موبائل انڈسٹری کی بنیاد رکھی۔',
    milestonesUr: [
      '1908: Ford Model T — پہلی عالمی عوامی کار (1.5 کروڑ یونٹس)۔',
      '1948: Ford F-Series — امریکہ کا مسلسل 47+ سال نمبر 1 پک اپ ٹرک۔',
      '1964: Ford Mustang — پونی کار انقلاب کا آغاز۔',
      '1966: Ford GT40 — لی مان 24 گھنٹے کی تاریخی فتح۔',
      '2024–2026: Mustang Dark Horse، F-150 Lightning EV، Bronco اور Ranger Raptor۔',
    ],
  },
  {
    id: 'hyundai',
    rank: 8,
    nameUr: 'ہنڈائی',
    nameEn: 'Hyundai Motor Company',
    countryUr: 'جنوبی کوریا',
    foundedYear: 1967,
    founderUr: 'چنگ جو یونگ (Chung Ju-yung)',
    headquartersUr: 'سیئول، جنوبی کوریا',
    originStoryUr:
      'جنوبی کوریا کے تعمیراتی وژنری چنگ جو یونگ نے 29 دسمبر 1967 کو ہنڈائی موٹر قائم کی۔ 1975 میں جارجیو جیوجیارو کے ڈیزائن اور برطانوی/جاپانی انجینئرنگ تعاون سے کوریا کی پہلی مقامی کار «Hyundai Pony» تیار کی۔',
    whyBuiltUr:
      'جنوبی کوریا کی معیشت کو برآمدات سے مضبوط کرنا اور عالمی صارفین کو کم قیمت میں زیادہ فیچرز، جدید ڈیزائن اور طویل وارنٹی والی گاڑیاں دینا۔',
    howBuiltUr:
      'اپنا خود کا فولاد، روبوٹک پلانٹس اور E-GMP 800-وولٹ فاسٹ چارجنگ الیکٹرک پلیٹ فارم بنا کر ہنڈائی محض 40 برسوں میں دنیا کی ٹاپ 3 آٹو گروپس میں شامل ہو گئی۔',
    milestonesUr: [
      '1975: Hyundai Pony — جنوبی کوریا کی پہلی خود ساختہ کار۔',
      '1985: Sonata مڈ سائز سیڈان کا آغاز۔',
      '2004: Tucson اور Santa Fe کا عالمی SUV انقلاب۔',
      '2021: Ioniq 5 — 800V الیکٹرک پلیٹ فارم، ورلڈ کار آف دی ایئر۔',
      '2024–2026: Elantra Hybrid، Tucson Facelift، Sonata N-Line اور Ioniq 5 N۔',
    ],
  },
  {
    id: 'kia',
    rank: 9,
    nameUr: 'کِیا',
    nameEn: 'Kia Corporation',
    countryUr: 'جنوبی کوریا',
    foundedYear: 1944,
    founderUr: 'کِم چیول ہو (Kim Cheol-ho)',
    headquartersUr: 'سیئول، جنوبی کوریا',
    originStoryUr:
      'دسمبر 1944 میں اسٹیل ٹیوبنگ اور بائیسکل پرزوں سے شروعات ہوئی۔ 1974 میں پہلی مسافر کار «Kia Brisa» بنائی اور 1998 میں ہنڈائی گروپ کا حصہ بن کر پیٹر شرائیر کے «Tiger Nose» ڈیزائن سے عالمی شہرت حاصل کی۔',
    whyBuiltUr:
      'نوجوانوں اور خاندانوں کے لیے پرکشش، اسپورٹی، فیچر رچ اور انتہائی قابلِ اعتماد کراس اوورز و الیکٹرک گاڑیاں بنانا۔',
    howBuiltUr:
      'یورپی طرز کی ڈیزائن زبان، ہنڈائی-کِیا مشترکہ ہائبرڈ و E-GMP ای وی ٹیکنالوجی کے امتزاج نے Sportage، Sorento، Picanto اور EV9 کو دنیا بھر بشمول پاکستان میں بے حد مقبول بنایا۔',
    milestonesUr: [
      '1974: Kia Brisa — کِیا کی پہلی مسافر کار۔',
      '1993: Kia Sportage — جدید شہری کراس اوور SUV کے بانیوں میں سے ایک۔',
      '2011: Picanto اور Optima/K5 کا ڈیزائن انقلاب۔',
      '2021: Kia EV6 اور 2023 میں Kia EV9 — عالمی ای وی ایوارڈز۔',
      '2024–2026: Sportage L (HEV)، Sorento، Stonic اور EV3/EV9۔',
    ],
  },
  {
    id: 'byd',
    rank: 10,
    nameUr: 'بی وائی ڈی',
    nameEn: 'BYD Auto (Build Your Dreams)',
    countryUr: 'چین',
    foundedYear: 2003,
    founderUr: 'وانگ چوانفو (Wang Chuanfu)',
    headquartersUr: 'شینزین، گوانگ ڈونگ، چین',
    originStoryUr:
      'کیمیا دان وانگ چوانفو نے 1995 میں موبائل فون کی ریچارج ایبل بیٹریاں بنانے سے آغاز کیا۔ جنوری 2003 میں Tsinchuan Auto خرید کر BYD Auto کی بنیاد رکھی اور 2008 میں دنیا کی پہلی بڑے پیمانے کی پلگ ان ہائبرڈ F3DM متعارف کرائی۔',
    whyBuiltUr:
      'دنیا کو فوسل فیول کی آلودگی سے نکال کر محفوظ، آگ نہ پکڑنے والی LFP بلیڈ بیٹری اور سستی الیکٹرک و DM-i سپر ہائبرڈ گاڑیاں فراہم کرنا۔',
    howBuiltUr:
      'اپنی خود کی Blade Battery (LFP)، سیل-ٹو-باڈی (CTB) چیسس، چوتھی/پانچویں جنریشن کا DM-i سپر ہائبرڈ سسٹم (2,000+ کلومیٹر رینج) اور سیمی کنڈکٹرز اندرونِ خانہ تیار کر کے دنیا کی سب سے بڑی NEV کمپنی بن گئی۔',
    milestonesUr: [
      '2008: F3DM — دنیا کی پہلی سیریز پروڈکشن پلگ ان ہائبرڈ (PHEV)۔',
      '2020: Blade Battery — نیل پینیٹریشن ٹیسٹ میں بغیر آگ پکڑے عالمی ریکارڈ۔',
      '2022–2024: دنیا کی نمبر 1 نیو انرجی گاڑیاں (EV + PHEV) بنانے والی کمپنی۔',
      '2024: DM 5.0 ہائبرڈ ٹیکنالوجی — ایک ٹینک و چارج پر 2,100 کلومیٹر رینج۔',
      '2024–2026: BYD Atto 3، Seal EV، Sealion 6 (پاکستان لانچ) اور Yangwang U8/U9۔',
    ],
  },
];

export type RawCarTuple = [
  id: string,
  brandId: string,
  modelNameEn: string,
  modelNameUr: string,
  yearsRange: string,
  eraUr: 'کلاسیکی و تاریخی' | 'جدید عہد' | 'تازہ ترین 2024–2026',
  bodyTypeUr: string,
  inventorAndOriginUr: string,
  whyAndHowUr: string,
  engine: string,
  horsepower: string,
  torque: string,
  transmission: string,
  drivetrain: string,
  fuelOrRange: string,
  brakesSafety: string,
  exterior: string,
  interior: string,
  dimensions: string,
  priceUsdUr: string,
  pricePkrUr: string,
];

const brandMap = new Map(TOP_10_CAR_BRANDS.map((b) => [b.id, b]));

export function buildCarEntry(row: RawCarTuple): CarModelEntry {
  const b = brandMap.get(row[1])!;
  return {
    id: row[0],
    brandId: row[1],
    brandNameUr: b.nameUr,
    brandNameEn: b.nameEn,
    modelNameEn: row[2],
    modelNameUr: row[3],
    yearsRange: row[4],
    eraUr: row[5],
    bodyTypeUr: row[6],
    inventorAndOriginUr: row[7],
    whyAndHowUr: row[8],
    technicalSpecsUr: {
      engine: row[9],
      horsepower: row[10],
      torque: row[11],
      transmission: row[12],
      drivetrain: row[13],
      fuelOrRange: row[14],
      brakesSafety: row[15],
    },
    exteriorInteriorUr: {
      exterior: row[16],
      interior: row[17],
      dimensions: row[18],
    },
    priceUsdUr: row[19],
    pricePkrUr: row[20],
    searchIndex: `${b.nameUr} ${b.nameEn} ${row[2]} ${row[3]} ${row[4]} ${row[6]} ${row[9]} ${row[12]}`.toLowerCase(),
  };
}
