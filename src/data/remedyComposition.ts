import {Remedy} from './types';

export interface RemedyCompositionInfo {
  madeFrom: string;
  activeIngredients: string;
  mechanism: string;
}

const EXPLICIT_COMPOSITION: Record<string, RemedyCompositionInfo> = {
  aconitum: {
    madeFrom: 'نباتِ بیش / میٹھا تیلیا (Aconitum napellus) کے تازہ پھول دار پودے کا مدر ٹنکچر اور پوٹینسی',
    activeIngredients: 'Aconitine، Mesaconitine اور Flavanoid Glycosides کی انتہائی لطیف (potentized) مقدار',
    mechanism: 'اچانک سرد ہوا لگنے سے پیدا ہونے والے شدید بخار، تیز دھڑکن اور خوف کے اعصابی ردعمل کو متوازن کرتا ہے۔',
  },
  aesculus: {
    madeFrom: 'گھوڑا شاہ بلوط (Aesculus hippocastanum / Horse Chestnut) کے تازہ پکے بیج',
    activeIngredients: 'Aescin (Escin)، Aesculin اور Flavonoids',
    mechanism: 'وریدوں (خصوصاً مقعد و کمر کی رگوں) میں خون کے ٹھہراؤ اور سوجن کو کم کر کے دورانِ خون بحال کرتا ہے۔',
  },
  allium_cepa: {
    madeFrom: 'تازہ سرخ پیاز (Allium cepa) کی گانٹھ',
    activeIngredients: 'Allyl Propyl Disulfide، Quercetin اور Sulfur مرکبات',
    mechanism: 'ناک اور آنکھوں کی بلغمی جھلیوں کی الرجی والی جلن اور تیزابی پانی کے اخراج کو معتدل کرتا ہے۔',
  },
  aloe: {
    madeFrom: 'ایلوا / صبرِ سقوطری (Aloe socotrina) کے پتوں کا خشک رس',
    activeIngredients: 'Aloin (Barbaloin)، Emodin اور Polysaccharides',
    mechanism: 'نچلی آنتوں اور مقعد کے اسفنکٹر کے کنٹرول اور وریدی دباؤ کو متوازن کر کے صبح کے دست و بواسیر میں راحت دیتا ہے۔',
  },
  alumina: {
    madeFrom: 'خالص ایلومینیم آکسائیڈ (Aluminium Hydroxide / Clay mineral)',
    activeIngredients: 'Al₂O₃ کی محرک پوٹینٹائزڈ معدنی توانائی',
    mechanism: 'بڑی آنت اور اعصابی خلیات کی خشکی و سستی دور کر کے رکی ہوئی حرکتِ امعاء بحال کرتا ہے۔',
  },
  antimonium_crudum: {
    madeFrom: 'سرمہ / اینٹیمنی سلفائیڈ (Antimony Trisulfide, Sb₂S₃)',
    activeIngredients: 'Antimony Sulfide کے معدنی ذرات (Trituration)',
    mechanism: 'معدے کی خرابی، سفید تہہ دار زبان اور جلد کی سخت پپڑی دار تہوں کو نرم کر کے ہاضمہ درست کرتا ہے۔',
  },
  apis: {
    madeFrom: 'شہد کی مکھی (Apis mellifera) کا مکمل زہریلا غدود اور جسم کا عرق',
    activeIngredients: 'Melittin، Apamin، Phospholipase A2 اور Hyaluronidase کی پوٹینسی',
    mechanism: 'جھلیوں میں پانی بھر جانے (edema)، ڈنک جیسی چبھن اور الرجی والی سوجن کو تیزی سے تحلیل کرتا ہے۔',
  },
  argentum_nitricum: {
    madeFrom: 'چاندی کا نمک سلور نائٹریٹ (AgNO₃)',
    activeIngredients: 'Silver Ions اور Nitrate کمپلیکس کی ڈائنامائزڈ پوٹینسی',
    mechanism: 'دماغی جلد بازی، اسٹیج/امتحان کے خوف اور اعصابی گیس و ڈائریا کے ردعمل کو پرسکون کرتا ہے۔',
  },
  arnica: {
    madeFrom: 'پہاڑی تمباکو / لیپرڈز بین (Arnica montana) کی جڑ اور پھول',
    activeIngredients: 'Helenalin، Flavonoids، Sesquiterpene Lactones اور Thymol',
    mechanism: 'چوٹ یا دباؤ سے ٹوٹنے والی باریک رگوں میں نیل پڑنے اور پٹھوں کے درد کی بحالی تیز کرتا ہے۔',
  },
  arsenicum_album: {
    madeFrom: 'سفید سنکھیا / آرسینک ٹرائی آکسائیڈ (As₂O₃)',
    activeIngredients: 'Arsenious Anhydride کی الٹرا ڈائلوٹ پوٹینٹائزڈ شکل',
    mechanism: 'خلیاتی سطح پر آکسیجن کی کمی، شدید بے چینی، جلن دار درد اور رات کے اوقات کی کمزوری کو سنبھالتا ہے۔',
  },
  aurum_met: {
    madeFrom: 'خالص سونا (Pure Gold — Aurum Metallicum) کا باریک کشتہ/ٹرچوریشن',
    activeIngredients: 'Gold (Au) کے لطیف معدنی ذرات',
    mechanism: 'گہرے ذہنی دباؤ، دل و شریانوں کے دباؤ اور ہڈیوں کے رات میں بڑھنے والے درد میں توازن پیدا کرتا ہے۔',
  },
  baryta_carb: {
    madeFrom: 'بیریئم کاربونیٹ (BaCO₃) کا سفید معدنی نمک',
    activeIngredients: 'Barium Carbonate کی پوٹینٹائزڈ معدنی ساخت',
    mechanism: 'ٹانسلز اور غدودوں کی دائمی سوجن، اور بڑھاپے یا بچپن کی جسمانی و ذہنی نشوونما کی سستی میں مددگار ہے۔',
  },
  belladonna: {
    madeFrom: 'انگرشفا / ڈیڈلی نائٹ شیڈ (Atropa belladonna) کا مکمل تازہ پودا',
    activeIngredients: 'Atropine، Hyoscyamine اور Scopolamine (پوٹینسی میں محفوظ لطیف مقدار)',
    mechanism: 'اچانک سرخی، تپش اور ہتھوڑے مارنے جیسی شدید نبض والی سوجن و درد کو تیزی سے نیچے لاتا ہے۔',
  },
  berberis_vulgaris: {
    madeFrom: 'زرشک / باربیری (Berberis vulgaris) کی جڑ کی خشک چھال',
    activeIngredients: 'Berberine، Oxyacanthine اور Berbamine',
    mechanism: 'گردوں، پیشاب کی نالیوں اور پتہ کی باریک نالیوں سے پتھری و پھیلنے والے درد کی سوزش کم کرتا ہے۔',
  },
  bryonia: {
    madeFrom: 'جنگلی سفید کدو / برائیونیا (Bryonia alba) کی تازہ جڑ',
    activeIngredients: 'Bryonin، Cucurbitacins اور Phytosterols',
    mechanism: 'پھیپھڑوں، جوڑوں اور سر کی خشک جھلیوں میں حرکت سے بڑھنے والی سوزش اور سوئی جیسی چبھن دور کرتا ہے۔',
  },
  cactus: {
    madeFrom: 'نائٹ بلومنگ سیریس (Selenicereus grandiflorus) کا تازہ تنا اور پھول',
    activeIngredients: 'Cactine، Betacyanins اور Flavonoids',
    mechanism: 'دل اور بڑی شریانوں کے پٹھوں میں لوہے کے شکنجے جیسی جکڑن اور اینٹھن کو نرم کرتا ہے۔',
  },
  calcarea_carb: {
    madeFrom: 'سمندری سیپ (Ostrea edulis) کے اندرونی سفید خول سے ماخوذ کیلشیم کاربونیٹ',
    activeIngredients: 'قدرتی Calcium Carbonate (CaCO₃) اور ٹریس میرین منرلز',
    mechanism: 'جسم میں کیلشیم کے جذب، ہڈیوں، غدود اور سست میٹابولزم کی تعمیرِ نو کو منظم کرتا ہے۔',
  },
  calcarea_fluor: {
    madeFrom: 'کیلشیم فلورائیڈ / فلوراسپار (CaF₂) ٹشو سالٹ',
    activeIngredients: 'Calcium Fluoride کے آئینی معدنی اجزاء',
    mechanism: 'دانتوں کے انیمل، رگوں کی دیواروں، ہڈیوں کے ابھار اور لچکدار بافتوں کی مضبوطی بحال کرتا ہے۔',
  },
  calcarea_phos: {
    madeFrom: 'کیلشیم فاسفیٹ (Ca₃(PO₄)₂) ٹشو سالٹ',
    activeIngredients: 'Calcium اور Phosphate آئن',
    mechanism: 'ہڈیوں کے جڑنے، بچوں کے دانت نکلنے اور خون و بافتوں کے نئے خلیات بننے میں بنیادی مدد دیتا ہے۔',
  },
  calcarea_sulph: {
    madeFrom: 'کیلشیم سلفیٹ / جپسم (CaSO₄) ٹشو سالٹ',
    activeIngredients: 'Calcium Sulfate',
    mechanism: 'گاڑھی پیلی پیپ خارج کرنے والے پرانے زخموں، مسوڑھوں اور کیل مہاسوں کی صفائی مکمل کرتا ہے۔',
  },
  calendula: {
    madeFrom: 'گیندا / میری گولڈ (Calendula officinalis) کے تازہ پھول اور پتے',
    activeIngredients: 'Faradiol Esters، Carotenoids، Flavonoids اور Saponins',
    mechanism: 'کٹے پھٹے زخموں میں پیپ پڑنے سے روک کر صحت مند نئی جلد بننے کا عمل تیز کرتا ہے۔',
  },
  camphora: {
    madeFrom: 'کافور کے درخت (Cinnamomum camphora) سے کشید شدہ قدرتی کافور',
    activeIngredients: 'D-Camphor (C₁₀H₁₆O)',
    mechanism: 'شدید سردی، کولیپس اور اسہال میں جسم کا درجہ حرارت اور اعصابی دورانِ خون فوری بحال کرتا ہے۔',
  },
  cantharis: {
    madeFrom: 'ہسپانوی مکھی (Lytta vesicatoria) کا خشک عرق',
    activeIngredients: 'Cantharidin (پوٹینسی میں محفوظ مقدار)',
    mechanism: 'مثانے، پیشاب کی نالی اور جلی ہوئی جلد کی آگ جیسی کاٹنے والی شدید سوزش و جلن کو فوری بجھاتا ہے۔',
  },
  carbo_veg: {
    madeFrom: 'بید/بھوج درخت کی لکڑی سے تیار شدہ سبزیاتی چارکول (Vegetable Charcoal)',
    activeIngredients: 'Pure Elemental Carbon کی ڈائنامائزڈ شکل',
    mechanism: 'پیٹ کے اوپری حصے کی گیس، بدہضمی اور شدید نقاہت میں خلیات کی آکسیجن بحالی کو سہارا دیتا ہے۔',
  },
  causticum: {
    madeFrom: 'ہانیمن کا خاص تیار کردہ پوٹاشیم ہائیڈریٹ مرکب (Tinctura Acris sine Kali)',
    activeIngredients: 'Potassium Hydrate / Calcium Sulfate کا ہانیمنی آمیزہ',
    mechanism: 'اعصابی کمزوری، فالج، آواز بیٹھ جانے اور پٹھوں و مثانے کے ڈھیلے پن پر گہرا اثر ڈالتا ہے۔',
  },
  chamomilla: {
    madeFrom: 'جرمن بابونہ (Matricaria chamomilla) کا تازہ پھول دار پودا',
    activeIngredients: 'Bisabolol، Chamazulene اور Apigenin',
    mechanism: 'درد کے خلاف حد درجہ حساسیت، بچوں کے دانت نکلنے کے درد اور شدید چڑچڑاپن کو پرسکون کرتا ہے۔',
  },
  chelidonium: {
    madeFrom: 'بڑی مامیران / سیلینڈائن (Chelidonium majus) کی تازہ جڑ',
    activeIngredients: 'Chelidonine، Sanguinarine اور Berberine',
    mechanism: 'جگر اور پتے میں جمے ہوئے صفرا کی روانی بحال کر کے دائیں کندھے تک جانے والا درد دور کرتا ہے۔',
  },
  china: {
    madeFrom: 'سنکونا کے درخت (Cinchona officinalis) کی خشک چھال',
    activeIngredients: 'Quinine، Cinchonine اور Tannins',
    mechanism: 'خون یا رطوبت ضائع ہونے کے بعد کی کمزوری، متواتر بخار اور پورے پیٹ کے اپھارے کو سنبھالتا ہے۔',
  },
  cina: {
    madeFrom: 'کرمالہ / ورّم سیڈ (Artemisia cina) کی خشک پھول دار کلیاں',
    activeIngredients: 'Santonin، Cineole اور Artemisinin مرکبات',
    mechanism: 'بچوں کے پیٹ کے کیڑوں کے باعث ہونے والی چڑچڑاہٹ، ناک کھرچنے اور نیند میں چونکنے کو دور کرتا ہے۔',
  },
  coffea_cruda: {
    madeFrom: 'بغیر بھنی ہوئی کچی کافی (Coffea arabica) کے بیج',
    activeIngredients: 'Caffeine، Chlorogenic Acid اور Trigonelline (پوٹینسی شکل)',
    mechanism: 'غیر معمولی ذہنی تیزی، خوشی یا درد سے ہونے والی بے خوابی اور دماغی بیداری کو پرسکون کرتا ہے۔',
  },
  colocynthis: {
    madeFrom: 'تمہ / اندرائن (Citrullus colocynthis) کے کڑوے پھل کا گودا',
    activeIngredients: 'Colocynthin، Cucurbitacins اور Phytosterols',
    mechanism: 'آنتوں اور شیاٹیکا اعصاب کے شدید مروڑ اور بل کھانے والے درد کو نرم کرتا جو دباؤ سے گھٹتا ہے۔',
  },
  conium: {
    madeFrom: 'پوائزن ہیملاک (Conium maculatum) کا تازہ پودا',
    activeIngredients: 'Coniine اور Methylconiine (پوٹینٹائزڈ محفوظ مقدار)',
    mechanism: 'سخت غدودوں کی گرہوں، چکر (کروٹ بدلنے پر) اور چڑھتی ہوئی اعصابی کمزوری میں توازن لاتا ہے۔',
  },
  crataegus: {
    madeFrom: 'ہاتھورن بیری (Crataegus oxyacantha) کے تازہ پکے سرخ پھل',
    activeIngredients: 'Oligomeric Procyanidins (OPCs)، Vitexin اور Flavonoids',
    mechanism: 'دل کے پٹھوں میں آکسیجن کی فراہمی بڑھا کر کمزور دل اور بلڈ پریشر کے دباؤ کو سہارا دیتا ہے۔',
  },
  drosera: {
    madeFrom: 'سن ڈیو (Drosera rotundifolia) کا مکمل تازہ پودا',
    activeIngredients: 'Naphthoquinones (Plumbagin)، Flavonoids اور Proteolytic Enzymes',
    mechanism: 'نرخرے اور سانس کی نالیوں میں رات کے وقت اٹھنے والی دم گھوٹنے والی کھانسی کا تشنج ختم کرتا ہے۔',
  },
  dulcamara: {
    madeFrom: 'بٹر سویٹ نائٹ شیڈ (Solanum dulcamara) کے تازہ سبز تنے اور پتے',
    activeIngredients: 'Solasodine، Dulcamarine اور Saponins',
    mechanism: 'نمی، بارش اور موسمِ خزاں کی ٹھنڈک سے لگنے والی سردی، جوڑوں کی اکڑن اور جلد کے دانوں کو روکتا ہے۔',
  },
  eupatorium_perf: {
    madeFrom: 'بون سیٹ (Eupatorium perfoliatum) کے تازہ پتے اور پھول دار سرے',
    activeIngredients: 'Eupatorin، Sesquiterpene Lactones اور Flavonoids',
    mechanism: 'ڈینگی و فلو میں ہڈیوں کے اندر ٹوٹنے جیسے شدید درد اور پیاس والے بخار کی شدت کم کرتا ہے۔',
  },
  euphrasia: {
    madeFrom: 'آئی برائٹ (Euphrasia officinalis) کا مکمل تازہ پودا',
    activeIngredients: 'Aucubin، Luteolin، Quercetin اور Tannins',
    mechanism: 'آنکھوں سے بہنے والے جلن دار پانی، سرخی اور آشوبِ چشم کی سوزش کو پرسکون کرتا ہے۔',
  },
  ferrum_phos: {
    madeFrom: 'آئرن فاسفیٹ (FePO₄) بائیو کیمک ٹشو سالٹ',
    activeIngredients: 'Ferrous-Ferric Phosphate',
    mechanism: 'سوزش اور ہلکے بخار کے ابتدائی مرحلے میں خون کے سرخ خلیات کے ذریعے بافتوں تک آکسیجن پہنچاتا ہے۔',
  },
  gelsemium: {
    madeFrom: 'پیلے چمیلی / ییلو جیسمین (Gelsemium sempervirens) کی تازہ جڑ کی چھال',
    activeIngredients: 'Gelsemine، Sempervirine اور Gelsevirine',
    mechanism: 'شدید سستی، پلکوں کا بوجھ، پچھلے سر کا درد اور امتحان یا خوف سے ہونے والی کپکپی دور کرتا ہے۔',
  },
  glonoine: {
    madeFrom: 'نائٹروگلسرین (Nitroglycerinum) کی ہومیوپیتھک ڈائلیوشن',
    activeIngredients: 'Glyceryl Trinitrate (C₃H₅N₃O₉)',
    mechanism: 'سر کی شریانوں میں اچانک خون کے پھیلاؤ، دھوپ لگنے سے پھٹنے والے درد اور تیز نبض کو متوازن کرتا ہے۔',
  },
  graphites: {
    madeFrom: 'خالص بلیک لیڈ / معدنی گریفائیٹ (Pure Carbon Graphite)',
    activeIngredients: 'Crystalline Carbon اور ٹریس آئرن ذرات',
    mechanism: 'کانوں کے پیچھے یا جوڑوں کے خم میں چپچپا شہد جیسا پانی بہنے والے ایگزیما اور سخت قبض کو درست کرتا ہے۔',
  },
  hamamelis: {
    madeFrom: 'وِچ ہیزل (Hamamelis virginiana) کی تازہ ٹہنیوں اور جڑ کی چھال',
    activeIngredients: 'Hamamelitannin، Gallic Acid اور Proanthocyanidins',
    mechanism: 'پھولی ہوئی کمزور رگوں (ویریکوز وینز) اور سیاہ خونی بواسیر یا نکسیر کے اخراج کو سکیڑ کر روکتا ہے۔',
  },
  hekla_lava: {
    madeFrom: 'آئس لینڈ کے آتش فشاں ماؤنٹ ہیکلا کی باریک معدنی راکھ',
    activeIngredients: 'Silica، Alumina، Iron Oxide، Calcium اور Magnesia مرکبات',
    mechanism: 'جبڑے کی ہڈی کی سوجن، دانتوں کے پرانے خراج اور ایڑی کی بڑھی ہوئی ہڈی (spur) پر خاص اثر ڈالتا ہے۔',
  },
  hepar_sulph: {
    madeFrom: 'سیپ کے خول کے چونے اور خالص گندھک کو گرم کر کے تیار کردہ کیلشیم سلفائیڈ',
    activeIngredients: 'Impure Calcium Sulfide (ہانیمنی طریقہ تیاری)',
    mechanism: 'سردی اور چھونے سے انتہائی حساس پیپ والے پھوڑوں اور دانت کے خراج کو پکا کر یا خشک کر کے شفا دیتا ہے۔',
  },
  hypericum: {
    madeFrom: 'سینٹ جانز وارٹ (Hypericum perforatum) کا مکمل تازہ پودا',
    activeIngredients: 'Hypericin، Hyperforin اور Flavonoids',
    mechanism: 'کچلے ہوئے اعصابی سروں (انگلیاں، ریڑھ کی ہڈی، دانت نکالنے کے بعد) کے تیز کرنٹ جیسے درد کو شفا بخشتا ہے۔',
  },
  ignatia: {
    madeFrom: 'سینٹ اگنیشس بین (Strychnos ignatii) کے خشک بیج',
    activeIngredients: 'Strychnine اور Brucine کی انتہائی لطیف پوٹینسی',
    mechanism: 'تازہ صدمے، خاموش غم، گلے میں گولہ پھنسنے اور متضاد اعصابی علامات میں ذہنی توازن لاتا ہے۔',
  },
  ipecac: {
    madeFrom: 'اپی کاکوانہ (Cephaelis ipecacuanha) کی خشک جڑ',
    activeIngredients: 'Emetine اور Cephaline',
    mechanism: 'صاف زبان کے باوجود مسلسل متلی، الٹی، دمہ کی کھانسی اور شوخ سرخ خون آنے کو روکتا ہے۔',
  },
  iris_versicolor: {
    madeFrom: 'بلیو فلیگ (Iris versicolor) کی تازہ جڑ (rhizome)',
    activeIngredients: 'Iridin، Resins اور Salicylic Acid مشتقات',
    mechanism: 'معدے و پتے کی تیزابیت سے جڑے ہفتہ وار میگرین، کڑوی قے اور جلن کو دور کرتا ہے۔',
  },
  kali_bichrom: {
    madeFrom: 'پوٹاشیم بائیکرومیٹ (K₂Cr₂O₇) کے نارنجی-سرخ کرسٹلز',
    activeIngredients: 'Potassium Dichromate کی محفوظ پوٹینٹائزڈ شکل',
    mechanism: 'سائنس، ناک اور گلے میں جمنے والے تار دار پیلے چپچپے ریشے اور ایک نقطے پر چبھنے والا درد صاف کرتا ہے۔',
  },
  kali_carb: {
    madeFrom: 'پوٹاشیم کاربونیٹ (K₂CO₃)',
    activeIngredients: 'Potassium Carbonate آئنز',
    mechanism: 'صبح 2 سے 4 بجے بڑھنے والے دمہ، کمر کی شدید کمزوری، سوئی جیسی چبھن اور آنکھ کے اوپری پپوٹوں کی سوجن دور کرتا ہے۔',
  },
  kali_mur: {
    madeFrom: 'پوٹاشیم کلورائیڈ (KCl) بائیو کیمک ٹشو سالٹ',
    activeIngredients: 'Potassium Chloride',
    mechanism: 'درمیانی کان، گلے اور سانس کے دوسرے مرحلے کی سفید-بھوری سوجن اور جکڑن کو تحلیل کرتا ہے۔',
  },
  kali_phos: {
    madeFrom: 'پوٹاشیم فاسفیٹ (K₂HPO₄) بائیو کیمک اعصابی ٹشو سالٹ',
    activeIngredients: 'Potassium Phosphate آئنز',
    mechanism: 'دماغی و اعصابی تھکاوٹ، طلبہ کے سر درد، بے خوابی اور کمزوری میں اعصابی خلیات کو توانائی دیتا ہے۔',
  },
  kali_sulph: {
    madeFrom: 'پوٹاشیم سلفیٹ (K₂SO₄) بائیو کیمک ٹشو سالٹ',
    activeIngredients: 'Potassium Sulfate',
    mechanism: 'سوزش کے آخری مرحلے میں پیلا مواد صاف کر کے خلیات تک آکسیجن اور جلد کی پرتوں کی بحالی کرتا ہے۔',
  },
  kreosotum: {
    madeFrom: 'بیچ ووڈ ٹار کی کشید سے حاصل شدہ کریوزوٹ (Beechwood Creosote)',
    activeIngredients: 'Guaiacol اور Creosol مرکبات',
    mechanism: 'تیز جلانے والے بدبودار اخراج اور جلد سڑنے والے کچے دانتوں و مسوڑھوں کے بوسیدہ ہونے کو روکتا ہے۔',
  },
  lachesis: {
    madeFrom: 'بش ماسٹر سانپ (Lachesis muta) کا زہر (پوٹینسی شکل)',
    activeIngredients: 'Proteolytic Enzymes اور Peptides کی الٹرا ڈائلوٹ پوٹینسی',
    mechanism: 'بائیں طرف سے شروع ہو کر دائیں جانے والی تکلیف، نیند کے بعد شدت اور کالر کی تنگی برداشت نہ ہونے میں مددگار ہے۔',
  },
  ledum: {
    madeFrom: 'مارش ٹی / لیڈم پلسٹر (Ledum palustre) کا خشک پودا',
    activeIngredients: 'Ledol، Palustrol اور Flavonoids',
    mechanism: 'پنچر زخم، کیڑوں کے کاٹے اور چھوٹے جوڑوں کی سوجن میں گرمی کم کر کے ٹھنڈی ٹکور سے آرام لاتا ہے۔',
  },
  lycopodium: {
    madeFrom: 'کلب ماس (Lycopodium clavatum) کے زرد باریک زرگل (spores)',
    activeIngredients: 'Lycopodine، Sporopollenin، Fatty Oils اور Phytosterols',
    mechanism: 'جگر، گردے اور نچلے پیٹ کی گیس، دائیں طرف کی علامات اور شام 4 تا 8 بجے کی زیادتی کو متوازن کرتا ہے۔',
  },
  mag_phos: {
    madeFrom: 'میگنیشیم فاسفیٹ (MgHPO₄) بائیو کیمک ٹشو سالٹ',
    activeIngredients: 'Magnesium اور Phosphate آئن',
    mechanism: 'اعصابی ریشوں کے شدید اینٹھن، چمکدار تشنجی درد اور ماہواری کی مروڑ کو گرم ٹکور کی مانند کھولتا ہے۔',
  },
  mercurius: {
    madeFrom: 'ہانیمن کا خاص تیار کردہ مرکیورس سولیوبلس (Dimercurous Ammonium Nitrate)',
    activeIngredients: 'Metallic Mercury Derivatives (ہانیمنی پوٹینسی)',
    mechanism: 'منہ میں زیادہ رال، رات میں بستر کی گرمی سے بڑھتے درد، پسینہ اور پیپ بننے کے رجحان کو کنٹرول کرتا ہے۔',
  },
  natrum_mur: {
    madeFrom: 'خالص چٹانی/سمندری نمک سوڈیم کلورائیڈ (NaCl)',
    activeIngredients: 'Sodium Chloride کی ڈائنامائزڈ شکل',
    mechanism: 'خلیات میں پانی کی تقسیم، پرانے دبے ہوئے غم، دھوپ کے ہتھوڑے نما سر درد اور نمک کی طلب کو متوازن کرتا ہے۔',
  },
  natrum_phos: {
    madeFrom: 'سوڈیم فاسفیٹ (Na₂HPO₄) بائیو کیمک ٹشو سالٹ',
    activeIngredients: 'Sodium Phosphate',
    mechanism: 'جسم میں اضافی لیکٹک اور یورک ایسڈ، کھٹی ڈکار اور پیلی تہہ والی زبان کی تیزابیت کو معتدل کرتا ہے۔',
  },
  natrum_sulph: {
    madeFrom: 'سوڈیم سلفیٹ / گلوبر سالٹ (Na₂SO₄) بائیو کیمک ٹشو سالٹ',
    activeIngredients: 'Sodium Sulfate',
    mechanism: 'بافتوں میں اضافی پانی و رطوبت، نمی والے دمے، جگر اور سر کی چوٹ کے بعد کے اثرات کو خشک و متوازن کرتا ہے۔',
  },
  nitric_acid: {
    madeFrom: 'معدنی نائٹرک ایسڈ (HNO₃)',
    activeIngredients: 'Nitric Acid کی ڈائلوٹ پوٹینسی',
    mechanism: 'جلد اور جھلی کے جوڑ (منہ، مقعد) پر پھانس چبھنے جیسے درد، دراڑوں اور مسوں کو شفا بخشتا ہے۔',
  },
  nux_vomica: {
    madeFrom: 'کچلہ (Strychnos nux-vomica) کے خشک چپٹے بیج',
    activeIngredients: 'Strychnine اور Brucine کی محفوظ پوٹینٹائزڈ شکل',
    mechanism: 'سست طرزِ زندگی، تیز مصالحوں یا دواؤں کے ردعمل سے پیدا بدہضمی، بے فائدہ حاجت اور چڑچڑے پن کو درست کرتا ہے۔',
  },
  phosphorus: {
    madeFrom: 'خالص پیلا فاسفورس (Elemental Phosphorus)',
    activeIngredients: 'Elemental Phosphorus کی الٹرا ڈائلوٹ پوٹینسی',
    mechanism: 'خون کے بہاؤ، پھیپھڑوں، جگر اور حساس اعصاب میں جلن، کمزوری اور برف جیسے پانی کی شدید پیاس میں توازن لاتا ہے۔',
  },
  phytolacca: {
    madeFrom: 'پوک روٹ (Phytolacca decandra) کی تازہ جڑ اور پھل',
    activeIngredients: 'Phytolaccine، Saponins اور Lectins',
    mechanism: 'گلے، ٹانسلز، چھاتی اور پیروٹڈ غدود کی سخت سوجن اور ہڈیوں کے درد کو تحلیل کرتا ہے۔',
  },
  plantago: {
    madeFrom: 'بارتنگ / پلانٹین (Plantago major) کا مکمل تازہ پودا',
    activeIngredients: 'Aucubin، Plantamajoside اور Tannins',
    mechanism: 'دانت سے کان تک پھیلنے والے اعصابی درد (trigeminal pain) اور مسوڑھوں کی حساسیت کو پرسکون کرتا ہے۔',
  },
  podophyllum: {
    madeFrom: 'می ایپل / بن ککڑی (Podophyllum peltatum) کی تازہ جڑ',
    activeIngredients: 'Podophyllotoxin اور Quercetin',
    mechanism: 'صبح کے وقت آنے والے پیلے فوارہ نما شدید اسہال اور جگر کے ہاضمے کی تحریک کو کنٹرول کرتا ہے۔',
  },
  pulsatilla: {
    madeFrom: 'ونڈ فلاور (Pulsatilla nigricans / Anemone pratensis) کا تازہ پھول دار پودا',
    activeIngredients: 'Anemonin، Protoanemonin اور Saponins (پوٹینسی میں محفوظ)',
    mechanism: 'بدلتی ہوئی علامات، چکنائی سے بدہضمی، بند ماہواری اور نرم مزاج میں کھلی ہوا کی راحت پیدا کرتا ہے۔',
  },
  rhus_tox: {
    madeFrom: 'پوائزن آئیوی (Rhus toxicodendron) کے تازہ پتے',
    activeIngredients: 'Urushiol (پوٹینسی میں محفوظ غیر زہریلی مقدار)',
    mechanism: 'ابتدائی حرکت پر جوڑوں و پٹھوں کی اکڑن جو چلنے سے نرم ہو جائے اور پانی بھرے چھالوں کی خارش کو دور کرتا ہے۔',
  },
  ruta: {
    madeFrom: 'برگِ سداب (Ruta graveolens) کا مکمل تازہ پودا',
    activeIngredients: 'Rutin، Graveoline اور Furanocoumarins',
    mechanism: 'ہڈی کے پردے (periosteum)، جوڑوں کے پٹھوں (tendons) کی موچ اور آنکھوں کی تھکاوٹ کی مرمت تیز کرتا ہے۔',
  },
  sanguinaria: {
    madeFrom: 'بلڈ روٹ (Sanguinaria canadensis) کی تازہ سرخ جڑ',
    activeIngredients: 'Sanguinarine، Chelerythrine اور Protopine',
    mechanism: 'دائیں آنکھ و کنپٹی پر دھوپ کے ساتھ بڑھنے والے میگرین، خون کے چہرے پر چڑھنے اور دائیں کندھے کے درد کو ختم کرتا ہے۔',
  },
  sepia: {
    madeFrom: 'سمندری کٹل فش (Sepia officinalis) کے تھیلے کی خشک سیاہی',
    activeIngredients: 'Melanin، Amino Acids، Taurine اور ٹریس میرین معدنیات',
    mechanism: 'خواتین کے ہارمونل توازن، رحم کے نیچے ڈھلکنے کے احساس اور جذباتی بے رغبتی کو ورزش کی مانند متحرک کرتا ہے۔',
  },
  silicea: {
    madeFrom: 'خالص چقماق پتھر / کوارٹز سے حاصل کردہ سلیکان ڈائی آکسائیڈ (SiO₂)',
    activeIngredients: 'Pure Hydrated Silica',
    mechanism: 'ن بافتوں کی قوت بڑھا کر پھنسی ہوئی پھانس یا پرانی پیپ خارج کرتا اور ناخن، ہڈی و سرد پسینے کی کمزوری بحال کرتا ہے۔',
  },
  spigelia: {
    madeFrom: 'پنک روٹ (Spigelia anthelmia) کا خشک پودا',
    activeIngredients: 'Spigeline Alkaloid',
    mechanism: 'بائیں آنکھ کے اوپر سورج کے ساتھ بڑھنے والے سوئی چبھنے جیسے درد اور دل کی تیز دھڑکن کو کم کرتا ہے۔',
  },
  spongia: {
    madeFrom: 'سمندری اسفنج (Spongia officinalis) کو بھون کر تیار شدہ پوٹینسی',
    activeIngredients: 'قدرتی Iodine، Bromine اور Spongin پروٹین کے راکھ کے اجزاء',
    mechanism: 'سخت آری چلنے جیسی خشک، بغیر بلغم کی کھانسی اور گلے کے غدود کی سوجن میں فوری کشادگی لاتا ہے۔',
  },
  staphysagria: {
    madeFrom: 'سٹیوز ایکر (Delphinium staphisagria) کے بیج',
    activeIngredients: 'Delphinine اور Staphisagrine Alkaloids',
    mechanism: 'دبائے ہوئے غصے و توہین، باریک کٹے ہوئے جراحی زخموں اور بار بار گوہانجنی یا پیشاب کی جلن کو شفا دیتا ہے۔',
  },
  sulphur: {
    madeFrom: 'خالص قدرتی گندھک (Washed Sublimed Sulfur)',
    activeIngredients: 'Elemental Sulfur (S₈)',
    mechanism: 'خون و جلد میں جمع شدہ رکاوٹ، تلووں و سر کی جلن، صبح کے دست اور سست مدافعتی ردعمل کو بیدار کرتا ہے۔',
  },
  symphytum: {
    madeFrom: 'کامفرے / بون نِٹ (Symphytum officinale) کی تازہ جڑ',
    activeIngredients: 'Allantoin، Rosmarinic Acid اور Mucilage',
    mechanism: 'ٹوتی ہوئی ہڈیوں کے جڑنے (callus formation) اور آنکھ کے گیند پر لگنے والی سیدھی چوٹ کی مرمت تیز کرتا ہے۔',
  },
  syzygium: {
    madeFrom: 'جامن (Syzygium jambolanum) کے تازہ بیج',
    activeIngredients: 'Jamboline، Ellagic Acid اور Tannins',
    mechanism: 'خون اور پیشاب میں شوگر کی مقدار کم کرنے اور ذیابیطس کی پیاس کو معتدل کرنے میں مددگار ہے۔',
  },
  thuja: {
    madeFrom: 'مورپنکھ / آربور وائٹی (Thuja occidentalis) کی تازہ پتیاں اور ٹہنیاں',
    activeIngredients: 'Thujone، Fenchone اور Flavonoids (پوٹینسی میں محفوظ)',
    mechanism: 'مسوں، رسولیوں، ویکسینیشن کے بعد کے اثرات اور گدلے ریشوں کے بڑھنے کے رجحان کو جڑ سے روکتا ہے۔',
  },
  veratrum_album: {
    madeFrom: 'سفید ہیلی بور (Veratrum album) کی خشک جڑ',
    activeIngredients: 'Protoveratrine A & B اور Jervine (محفوظ پوٹینسی)',
    mechanism: 'شدید ہیضہ، الٹی اور دست کے ساتھ پیشانی پر ٹھنڈے پسینے اور برف جیسی سردی کی کیفیت سنبھالتا ہے۔',
  },
  zincum_met: {
    madeFrom: 'خالص جست دھات (Pure Metallic Zinc, Zn)',
    activeIngredients: 'Metallic Zinc کے ٹرچوریٹڈ معدنی ذرات',
    mechanism: 'تھکے ہوئے دماغ و اعصاب، پیروں کی مسلسل بے چینی اور شراب یا دبے دانوں کے اعصابی اثر کو بحال کرتا ہے۔',
  },
};

export function getRemedyComposition(remedy: Remedy): RemedyCompositionInfo {
  const explicit = EXPLICIT_COMPOSITION[remedy.id];
  if (explicit) return explicit;

  const lower = `${remedy.id} ${remedy.name}`.toLowerCase();

  if (
    lower.includes('_acid') ||
    lower.includes('acidum') ||
    ['carbolic_acid', 'fluoric_acid', 'hydrocyanic_acid', 'lactic_acid', 'muriatic_acid', 'picric_acid', 'sulphuric_acid', 'benzoic_acid', 'acetic_acid'].includes(remedy.id)
  ) {
    return {
      madeFrom: `${remedy.urduName} (${remedy.name}) کے مصدقہ نامیاتی یا غیر نامیاتی تیزابی مرکب کی ڈائلوٹ پوٹینسی`,
      activeIngredients: `${remedy.name} کے آئینی مالیکیولز کی انتہائی لطیف (potentized) ہومیوپیتھک ساخت`,
      mechanism: `خلیاتی تیزابیت، شدید جسمانی یا اعصابی کمزوری اور "${remedy.keynotes[0] ?? 'جلن و سوزش'}" کے ردعمل کو متوازن کرتا ہے۔`,
    };
  }

  if (
    lower.includes('calcarea') ||
    lower.includes('kali_') ||
    lower.includes('natrum_') ||
    lower.includes('mag_') ||
    lower.includes('ferrum') ||
    lower.includes('baryta') ||
    lower.includes('ammonium') ||
    lower.includes('strontium') ||
    lower.includes('manganum') ||
    lower.includes('platinum') ||
    lower.includes('plumbum') ||
    lower.includes('cuprum') ||
    lower.includes('stannum') ||
    lower.includes('bismuthum') ||
    lower.includes('arsenicum') ||
    lower.includes('bromium') ||
    lower.includes('iodum') ||
    lower.includes('radium') ||
    lower.includes('cadmium') ||
    lower.includes('borax') ||
    lower.includes('alumen') ||
    lower.includes('chininum') ||
    lower.includes('chin_sulph')
  ) {
    return {
      madeFrom: `${remedy.urduName} (${remedy.name}) کے خالص معدنی نمک یا دھاتی عنصر کی ٹرچوریشن و پوٹینسی`,
      activeIngredients: `${remedy.name} کے الٹرا ڈائلوٹ معدنی و دھاتی آئنز`,
      mechanism: `جسم کی بافتوں، اعصاب اور غدود کے معدنی توازن کو درست کر کے "${remedy.keynotes[0] ?? 'بنیادی مرضی کیفیت'}" کو سنبھالتا ہے۔`,
    };
  }

  if (
    ['bacillinum', 'carcinosin', 'diphtherinum', 'hydrophobinum', 'influenzinum', 'lyssin', 'malandrinum', 'malaria_off', 'medorrhinum', 'morgan_co', 'oscillococcinum', 'psorinum', 'pyrogenium', 'syphilinum', 'tuberculinum', 'typhoidinum', 'anthracinum', 'lac_caninum', 'lac_defloratum', 'cholesterinum', 'crotalus_horr', 'bufo', 'tarentula_hisp', 'pulex', 'coccus_cacti', 'ambra_grisea'].includes(remedy.id)
  ) {
    return {
      madeFrom: `${remedy.urduName} (${remedy.name}) سے ہومیوپیتھک فارماکوپیا کے مطابق انتہائی محفوظ، جراثیم سے پاک الٹرا ڈائلوٹ پوٹینسی`,
      activeIngredients: `صفر مادّی زہر یا جراثیم — صرف انتہائی لطیف (potentized) حیاتیاتی و میازمی اشارہ`,
      mechanism: `دبے ہوئے یا بار بار لوٹنے والے دائمی مرضی رجحانات (Miasms) کے مدافعتی بلاک کو کھول کر "${remedy.keynotes[0] ?? 'شفایابی'}" تیز کرتا ہے۔`,
    };
  }

  if (['electricitas', 'electricity', 'insulin', 'adrenalin'].includes(remedy.id)) {
    return {
      madeFrom: `${remedy.urduName} (${remedy.name}) کی معیاری ہومیوپیتھک پوٹینٹائزڈ تیاری`,
      activeIngredients: `${remedy.name} کی غیر مادّی الٹرا ڈائلوٹ حیاتیاتی و توانائی کی ساخت`,
      mechanism: `اعصابی یا ہارمونل سگنلنگ کے بگاڑ کو متوازن کر کے "${remedy.keynotes[0] ?? 'متعلقہ شکایت'}" میں راحت دیتا ہے۔`,
    };
  }

  return {
    madeFrom: `نباتِ ${remedy.urduName} (${remedy.name}) کے تازہ جڑ، پتے، چھال یا پھول سے تیار کردہ مدر ٹنکچر و پوٹینسی`,
    activeIngredients: `${remedy.name} کے قدرتی Alkaloids، Flavonoids، Glycosides اور ضروری فائٹو کیمیکلز`,
    mechanism: `قدرتی علامتی قانون (Similia) کے تحت "${remedy.keynotes[0] ?? 'بنیادی علامت'}" کی سوزش و تشنج کو معتدل کر کے جسم کی خودکار شفا متحرک کرتا ہے۔`,
  };
}
