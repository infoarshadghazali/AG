import {Herb} from './hikmatTypes';

export interface HerbCompositionInfo {
  madeFrom: string;
  activeIngredients: string;
  mechanism: string;
}

export const HERB_COMPOSITION_MAP: Record<string, HerbCompositionInfo> = {
  ustukhuddus: {
    madeFrom: 'نباتِ اسطوخودوس (Lavandula stoechas) کے خشک جامنی پھول اور بالائی شاخیں',
    activeIngredients: 'Linalool، Fenchone، Camphor، Cineole اور Rosmarinic Acid',
    mechanism: 'دماغ اور اعصابی شریانوں کی سوزش و بلغمی رکاوٹ کو کھول کر خون کی گردش متوازن اور اعصاب کو پرسکون کرتا ہے۔',
  },
  banafsha: {
    madeFrom: 'گلِ بنفشہ (Viola odorata) کے خشک نازک پھول اور پتے',
    activeIngredients: 'Violine، Methyl Salicylate، Flavonoids، Saponins اور قدرتی Mucilage',
    mechanism: 'جسم اور دماغ کی حدت و خشکی کو ٹھنڈا کر کے بلغمی جھلیوں کو تر رکھتا اور سوزشی درد کو کم کرتا ہے۔',
  },
  kishneez: {
    madeFrom: 'تخمِ کشنیز (Coriandrum sativum / خشک دھنیا) کے بیج',
    activeIngredients: 'Linalool، Coriandrol، Pinene، Flavonoids اور فائٹو اسٹرولز',
    mechanism: 'معدے کی تیزابیت اور صفراوی بخارات کو نیچے دبا کر سر تک چڑھنے سے روکتا اور ہاضمہ درست کرتا ہے۔',
  },
  baboona: {
    madeFrom: 'گلِ بابونہ (Matricaria chamomilla) کے خشک سنہری-سفید پھول',
    activeIngredients: 'Chamazulene، Alpha-Bisabolol، Apigenin اور Coumarins',
    mechanism: 'عضلات اور اعصاب کے کھنچاؤ کو ڈھیلا کر کے قدرتی تحلیلِ ورم (anti-inflammatory) اور پرسکون اثر پیدا کرتا ہے۔',
  },
  ustuk_brahmi: {
    madeFrom: 'برہمی بوٹی (Bacopa monnieri) کے مکمل خشک پودے اور پتے',
    activeIngredients: 'Bacosides A & B، Alkaloids (Brahmine) اور Flavonoids',
    mechanism: 'اعصابی خلیات (synapses) کی کارکردگی بہتر بنا کر یادداشت مضبوط کرتا اور ذہنی تناؤ کے ہارمونز کم کرتا ہے۔',
  },
  gaozaban: {
    madeFrom: 'برگ و گلِ گاؤزبان (Borago officinalis) کے خشک پتے اور نیلے پھول',
    activeIngredients: 'Gamma-Linolenic Acid (GLA)، Mucilage، Tannins اور Alkaloids',
    mechanism: 'دل اور دماغ کو فرحت بخش کر خفقان، گھبراہٹ اور سوداوی مادوں کے اثر کو معتدل کرتا ہے۔',
  },
  kahu: {
    madeFrom: 'تخمِ کاہو (Lactuca sativa / سلاد) کے سفید بیج',
    activeIngredients: 'Lactucin، Lactucopicrin، Flavonoids اور قدرتی نباتاتی چکنائی',
    mechanism: 'اعصابی نظام کی بے خوابی اور دماغی گرمی کو ٹھنڈک پہنچا کر قدرتی گہری نیند لاتا ہے۔',
  },
  roghan_badam: {
    madeFrom: 'میٹھے بادام (Prunus amygdalus dulcis) کی گری سے کولڈ پریس طریقہ سے نکالا گیا خالص تیل',
    activeIngredients: 'Oleic Acid، Linoleic Acid، Vitamin E (Tocopherol) اور Phytosterols',
    mechanism: 'دماغ، اعصاب اور آنتوں کی خشکی دور کر کے نرم لیپ فراہم کرتا اور خلیاتی جھلیوں کو غذائیت دیتا ہے۔',
  },
  qaranfal: {
    madeFrom: 'لونگ (Syzygium aromaticum) کی خشک خوشبودار کلیاں اور روغن',
    activeIngredients: 'Eugenol (70–85%)، Eugenyl Acetate اور Beta-Caryophyllene',
    mechanism: 'مقامی طور پر اعصابی درد کے سگنلز کو سن (analgesic) کر کے جراثیم اور مسوڑھوں کی پیپ ختم کرتا ہے۔',
  },
  aqarqarah: {
    madeFrom: 'عاقرقرحا (Anacyclus pyrethrum) کی خشک جڑ',
    activeIngredients: 'Pellitorine (Pyrethrin)، Anacyclin، Sesamin اور Alkylamides',
    mechanism: 'فاسد رطوبت کو خارج کر کے منہ اور دانتوں کی جڑوں کی خون کی روانی اور اعصابی حس کو بیدار کرتا ہے۔',
  },
  miswak_peelu: {
    madeFrom: 'پیلُو / جال کے درخت (Salvadora persica) کی تازہ جڑ اور ٹہنی',
    activeIngredients: 'Salvadorine، Benzyl Isothiocyanate، Silica، Tannins اور قدرتی فلورائیڈ',
    mechanism: 'منہ کے پی ایچ کو متوازن رکھ کر نقصان دہ بیکٹیریا تلف کرتا اور مسوڑھوں کی بافتوں کو سکیڑ کر مضبوط بناتا ہے۔',
  },
  mulathi: {
    madeFrom: 'ملہٹی (Glycyrrhiza glabra) کی میٹھی خشک جڑ اور زیرِ زمین تنا',
    activeIngredients: 'Glycyrrhizin، Liquiritin، Glabridin اور Flavonoid Glycosides',
    mechanism: 'گلے، پھیپھڑوں اور معدے کی جھلیوں پر حفاظتی تہہ بنا کر گاڑھا بلغم پگھلاتا اور سوجن کم کرتا ہے۔',
  },
  unnab: {
    madeFrom: 'عناب / بیر عناب (Ziziphus jujuba) کے پکے خشک سرخ پھل',
    activeIngredients: 'Jujubosides، Saponins، Vitamin C، Polysaccharides اور Rutin',
    mechanism: 'خون کی تیزی اور گرمی کو ٹھنڈا کر کے مدافعتی خلیات کو متوازن اور سانس کی نالیوں کو نرم کرتا ہے۔',
  },
  saunf: {
    madeFrom: 'سونف / بادیان (Foeniculum vulgare) کے خشک خوشبودار بیج',
    activeIngredients: 'Anethole، Fenchone، Estragole اور ضروری معدنیات',
    mechanism: 'معدے اور آنتوں کے عضلات کا اینٹھن کھول کر پھنسی ہوئی گیس خارج کرتا اور ہاضمے کے انزائمز متحرک کرتا ہے۔',
  },
  ajwain: {
    madeFrom: 'دیسی اجوائن (Trachyspermum ammi) کے چھوٹے بیج نما پھل',
    activeIngredients: 'Thymol (35–60%)، Carvacrol، Gamma-Terpinene اور Cymene',
    mechanism: 'تیز اینٹی سپازموڈک اور اینٹی مائیکروبیل عمل سے بدہضمی، اپھارہ اور آنتوں کے مروڑ کو فوری دور کرتا ہے۔',
  },
  podina: {
    madeFrom: 'دیسی پودینہ (Mentha spicata / piperita) کے تازہ و خشک پتے',
    activeIngredients: 'Menthol، Carvone، Menthone اور Rosmarinic Acid',
    mechanism: 'معدے کے ہموار عضلات کو پرسکون کر کے متلی، تیزابیت اور بائل کے بہاؤ کو متوازن رکھتا ہے۔',
  },
  kasni: {
    madeFrom: 'کاسنی (Cichorium intybus) کے بیج، پتے اور جڑ',
    activeIngredients: 'Inulin، Cichoric Acid، Lactucin اور Flavonoids',
    mechanism: 'جگر کے خلیات کی سوزش اور صفراوی رکاوٹ دور کر کے خون و پیشاب کے ذریعے فاسد مادے خارج کرتا ہے۔',
  },
  makoh: {
    madeFrom: 'مکوہ (Solanum nigrum) کے خشک پتے اور رس بھری دانے',
    activeIngredients: 'Solanine (کم محفوظ مقدار میں)، Flavonoids، Phytosterols اور Saponins',
    mechanism: 'جگر، تلی اور اندرونی اعضاء کے ورم (inflammation) کو تحلیل کر کے رطوبت کے اخراج میں مدد دیتا ہے۔',
  },
  isabgol: {
    madeFrom: 'اسپغول (Plantago ovata) کے بیجوں کا خشک سفید چھلکا',
    activeIngredients: 'Soluble Arabinoxylan Mucilage اور قدرتی غذائی فائبر',
    mechanism: 'پانی جذب کر کے نرم لیپ دار جیل بناتا ہے جو تیزابیت جذب کر کے آنتوں کی حرکت کو قدرتی بناتا ہے۔',
  },
  sana_makki: {
    madeFrom: 'سنا مکی (Senna alexandrina) کی خشک پتیوں اور پھلیاں',
    activeIngredients: 'Sennosides A & B (Anthraquinone Glycosides)',
    mechanism: 'بڑی آنت کے اعصاب کو ہلکی تحریک دے کر پرانا رکا ہوا فضلہ اور قبض نرم طریقے سے خارج کرتا ہے۔',
  },
  kalonji: {
    madeFrom: 'کلونجی (Nigella sativa) کے خالص سیاہ بیج اور سرد دباؤ کا تیل',
    activeIngredients: 'Thymoquinone، Thymohydroquinone، Nigellone اور Omega-6 فیٹی ایسڈز',
    mechanism: 'مدافعتی نظام کو منظم کر کے سوزشی سائٹوکائنز کم کرتا، سانس کی نالی کھولتا اور انسولین حساسیت بڑھاتا ہے۔',
  },
  adrak: {
    madeFrom: 'تازہ ادرک اور خشک سونٹھ (Zingiber officinale) کا جڑ والا تنا (rhizome)',
    activeIngredients: 'Gingerols، Shogaols، Zingerone اور Zingiberene',
    mechanism: 'متلی پیدا کرنے والے ریسیپٹرز بلاک کرتا، دورانِ خون تیز کرتا اور جوڑوں کے سوزشی انزائمز کو روکتا ہے۔',
  },
  tulsi: {
    madeFrom: 'تلسی / ریحان (Ocimum tenuiflorum) کے خوشبودار پتے',
    activeIngredients: 'Eugenol، Ursolic Acid، Rosmarinic Acid اور Apigenin',
    mechanism: 'سانس کے راستے صاف کر کے قوتِ مدافعت بڑھاتا اور جسم میں آکسیڈیشن کے دباؤ کو کم کرتا ہے۔',
  },
  zoofa: {
    madeFrom: 'زوفا (Hyssopus officinalis) کے خشک پتے اور پھول',
    activeIngredients: 'Pinocamphone، Isopinocamphone، Marrubiin اور Diosmin',
    mechanism: 'پھیپھڑوں میں جمے ہوئے گاڑھے بلغم کو پتلا کر کے کھانسی اور سینے کی جکڑن کو آسان بناتا ہے۔',
  },
  giloy: {
    madeFrom: 'گلو / گلوی کی بیل (Tinospora cordifolia) کا سبز یا خشک تنا',
    activeIngredients: 'Tinosporaside، Berberine، Giloin اور Immunomodulatory Polysaccharides',
    mechanism: 'خون کے سفید خلیات اور پلیٹ لیٹس کی بحالی تیز کر کے وائرل بخار اور سوزش سے لڑنے کی طاقت دیتا ہے۔',
  },
  arjun: {
    madeFrom: 'ارجن کے درخت (Terminalia arjuna) کی خشک اندرونی چھال',
    activeIngredients: 'Arjunolic Acid، Arjunin، Flavonoids، Coenzyme Q10 اور Tannins',
    mechanism: 'دل کے پٹھوں کو تقویت دے کر پمپنگ صلاحیت بہتر بناتا اور شریانوں کا دباؤ متوازن رکھتا ہے۔',
  },
  lahsan: {
    madeFrom: 'دیسی لہسن (Allium sativum) کی کلیاں',
    activeIngredients: 'Allicin، S-Allyl Cysteine، Diallyl Disulfide اور Organosulfur مرکبات',
    mechanism: 'شریانوں میں چکنائی اور کولیسٹرول کم کر کے نائٹرک آکسائیڈ بڑھاتا اور خون کے دباؤ کو کم کرتا ہے۔',
  },
  choti_chandan: {
    madeFrom: 'اسرول / چھوٹی چندن (Rauwolfia serpentina) کی خشک جڑ',
    activeIngredients: 'Reserpine، Ajmaline، Serpentinine اور Indole Alkaloids',
    mechanism: 'ہمدرد اعصابی نظام (sympathetic nerves) کے سگنلز نرم کر کے بلند فشار خون کو نیچے لاتا ہے۔',
  },
  gokhru: {
    madeFrom: 'گوکھرو / بکھڑا (Tribulus terrestris) کا خشک کانٹے دار پھل',
    activeIngredients: 'Protodioscin (Steroidal Saponins)، Harman Alkaloids اور Flavonoids',
    mechanism: 'قدرتی پیشاب آور اثر سے گردے و مثانے کی ریت اور چھوٹی پتھری کے اخراج کو آسان بناتا ہے۔',
  },
  pathar_chat: {
    madeFrom: 'پتھر چٹ (Bergenia ciliata / Kalanchoe pinnata) کی جڑ اور موٹے پتے',
    activeIngredients: 'Bergenin، Arbutin، Gallic Acid اور Catechin',
    mechanism: 'پیشاب میں کیلشیم آکسیلیٹ کے کرسٹل جمنے سے روک کر پتھری توڑنے اور سوزش کم کرنے میں معاون ہے۔',
  },
  neem: {
    madeFrom: 'نیم (Azadirachta indica) کے پتے، چھال اور بیج',
    activeIngredients: 'Azadirachtin، Nimbin، Nimbidin اور Quercetin',
    mechanism: 'طاقتور اینٹی فنگل، اینٹی بیکٹیریل اور خون مصفیٰ عمل سے جلدی خارش، دانوں اور جراثیم کا خاتمہ کرتا ہے۔',
  },
  shahtra: {
    madeFrom: 'شاہترہ / پِت پاپڑا (Fumaria indica) کا مکمل خشک پودا',
    activeIngredients: 'Protopine، Fumaric Acid، Fumariine اور Alkaloids',
    mechanism: 'جگر اور خون میں جمع شدہ گرم صفراوی مادے صاف کر کے خارش، پھوڑوں اور ایگزیما میں راحت دیتا ہے۔',
  },
  amla: {
    madeFrom: 'آملہ (Phyllanthus emblica) کا تازہ یا خشک گودا دار پھل',
    activeIngredients: 'قدرتی Vitamin C (Ascorbic Acid)، Emblicanin A & B، Ellagic Acid اور Tannins',
    mechanism: 'طاقتور اینٹی آکسیڈنٹ تحفظ دے کر بالوں کی جڑوں، آنکھوں کی بینائی اور ہاضمے کو مضبوط کرتا ہے۔',
  },
  suranjan: {
    madeFrom: 'سورنجانِ شیریں (Colchicum luteum / autumnale sweet variety) کی سفید زیرِ زمین گانٹھ',
    activeIngredients: 'قدرتی Colchicine (معتدل مقدار)، Luteolin اور Alkaloids',
    mechanism: 'جوڑوں میں یورک ایسڈ کرسٹلز کے باعث پیدا ہونے والی سوزش اور سفید خلیات کے شدید دردناک حملے کو روکتا ہے۔',
  },
  asgandh: {
    madeFrom: 'اسگندھ ناگوری (Withania somnifera) کی خشک جڑ',
    activeIngredients: 'Withanolides (Withaferin A)، Sitoindosides اور Somniferine',
    mechanism: 'تناؤ کے ہارمون کارٹیسول کو کم کر کے پٹھوں، ہڈیوں اور اعصاب کی تعمیرِ نو کرتا ہے۔',
  },
  haldi: {
    madeFrom: 'دیسی ہلدی (Curcuma longa) کی خشک پیلی جڑ (rhizome)',
    activeIngredients: 'Curcuminoids (Curcumin، Demethoxycurcumin) اور Turmerone',
    mechanism: 'سوزش پیدا کرنے والے COX-2 اور NF-kB راستوں کو قدرتی طور پر بند کر کے زخم و جوڑ شفا بخشتا ہے۔',
  },
  jamun_karela: {
    madeFrom: 'جامن کی گٹھلی (Syzygium cumini) اور خشک کریلا (Momordica charantia)',
    activeIngredients: 'Jamboline، Ellagic Acid، Charantin اور Polypeptide-p',
    mechanism: 'آنتوں میں شوگر کے جذب ہونے کی رفتار کم کر کے لبلبے کے خلیات کی انسولین کارکردگی بہتر بناتا ہے۔',
  },
  methi: {
    madeFrom: 'میتھی دانہ (Trigonella foenum-graecum) کے پیلے بیج',
    activeIngredients: '4-Hydroxyisoleucine، Diosgenin، Trigonelline اور Galactomannan فائبر',
    mechanism: 'خون میں گلوکوز کا اتار چڑھاؤ متوازن کر کے کمر، جوڑوں اور ہارمونل کمزوری کو سہارا دیتا ہے۔',
  },
  ashoka_lodh: {
    madeFrom: 'اشوک کی چھال (Saraca asoca) اور پٹھانی لودھ (Symplocos racemosa)',
    activeIngredients: 'Catechin، Epicatechin، Loturine اور Tannins',
    mechanism: 'رحم کے عضلات کو طاقت دے کر ہارمونل توازن بحال اور غیر معمولی رطوبت یا اخراج کو کنٹرول کرتا ہے۔',
  },
  shatavari: {
    madeFrom: 'ستاور (Asparagus racemosus) کی خشک جڑ',
    activeIngredients: 'Shatavarins I–IV (Steroidal Saponins) اور Isoflavones',
    mechanism: 'خواتین کے ہارمونل اور غذائی نظام کو متوازن کر کے خشکی دور کرتا اور جسمانی طاقت بڑھاتا ہے۔',
  },
  mussli_safaid: {
    madeFrom: 'سفید موصلی (Chlorophytum borivilianum) کی خشک سفید جڑیں',
    activeIngredients: 'Stigmasterol، Hecogenin، Saponins اور Polysaccharides',
    mechanism: 'تولیدی و جسمانی بافتوں کو غذائیت اور توانائی فراہم کر کے عمومی کمزوری اور تھکاوٹ دور کرتا ہے۔',
  },
  gulab: {
    madeFrom: 'سرخ و گلابی گلاب (Rosa damascena) کی تازہ پتیاں اور بھاپ سے کشید کردہ عرق',
    activeIngredients: 'Citronellol، Geraniol، Nerol اور Phenylethyl Alcohol',
    mechanism: 'جلد، آنکھوں اور معدے کی تیز حرارت و سرخی کو ٹھنڈک پہنچا کر نرم سکون دیتا ہے۔',
  },
  sandal_safaid: {
    madeFrom: 'صندل سفید (Santalum album) کی خوشبودار قلبِ چوب (heartwood)',
    activeIngredients: 'Alpha-Santalol اور Beta-Santalol',
    mechanism: 'جگر، دل اور مثانے کی تیز گرمی کو ٹھنڈا کر کے پیشاب کی جلن اور تپش میں راحت دیتا ہے۔',
  },
  aloe_vera: {
    madeFrom: 'گھیکوار / ایلوویرا (Aloe barbadensis miller) کے تازہ گودے اور رس',
    activeIngredients: 'Acemannan، Aloin، Salicylic Acid اور Enzymes',
    mechanism: 'جلی ہوئی یا متاثرہ جلد و آنتوں کی جھلی کی مرمت تیز کر کے سوزش اور خشکی ختم کرتا ہے۔',
  },
  shahad: {
    madeFrom: 'شہد کی مکھیوں (Apis mellifera) کا تیار کردہ خالص قدرتی شہد',
    activeIngredients: 'قدرتی Fructose/Glucose، Enzymes، Phenolic Acids اور Hydrogen Peroxide',
    mechanism: 'جراثیم کش اور سوزش کم کرنے والے عمل سے گلے کی خراش، کھانسی اور زخموں کو شفا بخشتا ہے۔',
  },
  khatmi: {
    madeFrom: 'ختمی (Althaea officinalis) کے خشک بیج، پھول اور جڑ',
    activeIngredients: 'Mucilage Polysaccharides، Pectin اور Flavonoids',
    mechanism: 'گلے، پھیپھڑوں اور پیشاب کی نالیوں کی اندرونی جھلی پر نرم حفاظتی غلاف چڑھا کر خراش روکتا ہے۔',
  },
  zaitoon: {
    madeFrom: 'زیتون (Olea europaea) کے پھل کا خالص ورجن تیل اور پتے',
    activeIngredients: 'Oleocanthal، Oleuropein، Hydroxytyrosol اور Monounsaturated Fats',
    mechanism: 'شریانوں کی سوزش کم کر کے دل کی حفاظت کرتا اور جوڑوں و خشکی میں قدرتی چکنائی فراہم کرتا ہے۔',
  },
  barg_sadaf: {
    madeFrom: 'برگِ صدف / سداب (Ruta graveolens) یا مروارید صدف کے مرکب اجزاء',
    activeIngredients: 'Rutin، Alkaloids (Graveoline) اور قدرتی کیلشیم کاربونیٹ',
    mechanism: 'دماغی اور عصبی تشنج کم کر کے تیزابیت اور سر چکرانے کی علامات کو معتدل کرتا ہے۔',
  },
  badyan_khattai: {
    madeFrom: 'بادیانِ خطائی / ستارہ سونف (Illicium verum) کے خشک ستارہ نما پھل',
    activeIngredients: 'Trans-Anethole، Shikimic Acid اور Limonene',
    mechanism: 'وائرل نزلے، سرد بلغمی کھانسی اور پیٹ کی گیس کو گرم تحلیل سے صاف کرتا ہے۔',
  },
  badi_elaichi: {
    madeFrom: 'بڑی الائچی (Amomum subulatum) کے سیاہ بیج اور پھلی',
    activeIngredients: '1,8-Cineole، Alpha-Terpineol اور Limonene',
    mechanism: 'معدے کے منہ کو تقویت دے کر متلی، قے اور سانس کی بدبو کو دور کرتا ہے۔',
  },
  rasaut: {
    madeFrom: 'دارہلد (Berberis aristata) کی جڑ کے گاڑھے خشک عرق (رسونت)',
    activeIngredients: 'Berberine، Oxyacanthine اور Palmatine',
    mechanism: 'خون اور بافتوں کی سوجن سکیڑ کر خونی بواسیر، آنکھ کی لالی اور جراثیمی ورم کو کم کرتا ہے۔',
  },
  tukhme_balango: {
    madeFrom: 'تخمِ بالنگو / لال موری (Lallemantia royleana) کے باریک سیاہ بیج',
    activeIngredients: 'قدرتی Mucilage (لعاب)، Linolenic Acid اور Mineral Salts',
    mechanism: 'پانی میں پھول کر معدے اور مثانے کی غیر ضروری گرمی جذب کر کے ٹھنڈک و تراوٹ دیتا ہے۔',
  },
  khar_khasak_saad: {
    madeFrom: 'ناگرموتھا / سعد کوفی (Cyperus rotundus) کی خوشبودار زیرِ زمین گانٹھ',
    activeIngredients: 'Cyperene، Alpha-Cyperone اور Flavonoids',
    mechanism: 'بچوں اور بڑوں کے ہاضمے کی رطوبت متوازن کر کے اسہال، مروڑ اور بدہضمی روکتا ہے۔',
  },
  reetha_shikakai: {
    madeFrom: 'ریٹھا (Sapindus mukorossi) اور سکاکائی (Acacia concinna) کی خشک پھلیاں',
    activeIngredients: 'قدرتی Saponins، Lupeol اور Vitamins A, C, D',
    mechanism: 'سر کی جلد کو کیمیکل سے پاک صفائی دے کر خشکی ختم کرتا اور بالوں کی جڑیں مضبوط رکھتا ہے۔',
  },
  arnica_harbal_malkangni: {
    madeFrom: 'مالکنگنی (Celastrus paniculatus) کے بیجوں کا روغن اور آرنیکا کے پھول',
    activeIngredients: 'Celastrine، Sesquiterpene Alkaloids اور Flavonoids',
    mechanism: 'مردہ یا کمزور اعصاب اور منجمد جوڑوں میں مقامی حرارت و دورانِ خون بحال کرتا ہے۔',
  },
  zarishk_anaar: {
    madeFrom: 'زرشک شیریں (Berberis vulgaris) اور انار دانہ/پھول (Punica granatum)',
    activeIngredients: 'Berberine، Punicalagins، Anthocyanins اور Vitamin C',
    mechanism: 'جگر اور معدے کی صفراوی حدت کم کر کے متلی، یرقان اور خون کی کمی میں طاقت دیتا ہے۔',
  },
};

export function getHerbComposition(herb: Herb): HerbCompositionInfo {
  const exact = HERB_COMPOSITION_MAP[herb.id];
  if (exact) return exact;
  return {
    madeFrom: `${herb.urduName} (${herb.name}) کے مصدقہ نباتاتی اجزاء`,
    activeIngredients: `${herb.keynotes.slice(0, 2).join('، ')} سے متعلق قدرتی فائٹو کیمیکلز`,
    mechanism: `طبِ یونانی میں مزاج (${herb.mizaj}) کے مطابق متعلقہ عضو کی رطوبت و حرارت متوازن کر کے شفا میں معاونت کرتی ہے۔`,
  };
}
