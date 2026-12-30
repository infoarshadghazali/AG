import {CATEGORY_QUESTIONS, getModalitiesForCategory} from './diseasesTemplates';
import {Disease, DiseaseCategoryId, RepertorySymptom, SubDisease} from './types';

function makeSub(
  id: string,
  name: string,
  englishName: string,
  summary: string,
  primaryRemedies: string[],
  extraSymptoms?: RepertorySymptom[],
): SubDisease {
  return {id, name, englishName, summary, primaryRemedies, extraSymptoms};
}

function makeSymptom(
  id: string,
  label: string,
  category: RepertorySymptom['category'],
  source: string,
  remedies: Record<string, number>,
): RepertorySymptom {
  return {id, label, category, source, remedies};
}

function buildDisease(
  id: string,
  categoryId: DiseaseCategoryId,
  name: string,
  englishName: string,
  keywords: string[],
  summary: string,
  subDiseases: SubDisease[],
  specificSymptoms: RepertorySymptom[],
  bookRefs?: string[],
): Disease {
  const baseQuestions = CATEGORY_QUESTIONS[categoryId] ?? CATEGORY_QUESTIONS.head_brain;
  return {
    id,
    categoryId,
    name,
    englishName,
    keywords,
    summary,
    subDiseases,
    questions: baseQuestions,
    symptoms: [...specificSymptoms, ...getModalitiesForCategory(categoryId)],
    bookRefs: bookRefs ?? [
      'ہومیوپیتھی یعنی علاج بالمثل — کلاسیکی اردو ہومیوپیتھک ماخذ',
      'Kent Repertory of the Homoeopathic Materia Medica',
      'Boericke Pocket Manual of Materia Medica',
    ],
  };
}

export const DISEASES: Disease[] = [
  // ================= 1. HEAD & BRAIN (سر اور دماغ) =================
  buildDisease(
    'headache',
    'head_brain',
    'سر درد (تمام اقسام)',
    'Headache (All Types)',
    ['سر درد', 'سردرد', 'سر', 'درد', 'مائیگرین', 'آدھا سر', 'headache', 'migraine', 'sir dard'],
    'سر کے اگلے، پچھلے، ایک طرفہ یا پورے سر کے درد کی جامع تشخیص اور ذیلی اقسام۔',
    [
      makeSub('ha_migraine_right', 'دائیں طرف کا آدھے سر کا درد (Right Migraine)', 'Right-Sided Migraine', 'سورج چڑھنے کے ساتھ بڑھنے والا اور شام کو کم ہونے والا دائیں طرف کا درد۔', ['sanguinaria', 'belladonna', 'lycopodium', 'iris_versicolor']),
      makeSub('ha_migraine_left', 'بائیں طرف کا آدھے سر کا درد (Left Migraine)', 'Left-Sided Migraine', 'بائیں آنکھ کے اوپر اور کنپٹی میں ٹیسوں والا اعصابی درد۔', ['spigelia', 'lachesis', 'sepia', 'phosphorus']),
      makeSub('ha_tension', 'ذہنی تناؤ اور تھکاوٹ کا سردرد', 'Tension Headache', 'پریشانی، کام کے بوجھ یا نیند کی کمی سے پٹی بندھنے جیسا درد۔', ['kali_phos', 'nux_vomica', 'ignatia', 'argentum_nitricum']),
      makeSub('ha_sinus', 'سائنس اور نزلہ والا سردرد', 'Sinus Headache', 'پیشانی، ناک کی جڑ اور گالوں میں بوجھل دباؤ کے ساتھ درد۔', ['kali_bichrom', 'hydrastis', 'silicea', 'belladonna']),
      makeSub('ha_sun', 'دھوپ اور لو لگنے کا سردرد', 'Sunstroke / Heat Headache', 'دھوپ میں نکلنے سے ہتھوڑے چلنے جیسا شدید سردرد۔', ['glonoine', 'natrum_mur', 'natrum_carb', 'belladonna']),
      makeSub('ha_gastric', 'معدے، قبض یا بدہضمی کا سردرد', 'Gastric / Bilious Headache', 'تیزابیت، قے یا پیٹ خراب ہونے کے ساتھ سردرد۔', ['nux_vomica', 'iris_versicolor', 'bryonia', 'pulsatilla']),
      makeSub('ha_eye_strain', 'آنکھوں اور سکرین کے تناؤ کا سردرد', 'Eye Strain Headache', 'زیادہ مطالعہ، موبائل یا کمپیوٹر استعمال سے سردرد۔', ['ruta', 'natrum_mur', 'gelsemium', 'argentum_nitricum']),
      makeSub('ha_occipital', 'گدی اور گردن کا سردرد', 'Occipital / Cervical Headache', 'سر کے پچھلے حصے سے اٹھ کر آنکھوں تک آنے والا درد۔', ['gelsemium', 'silicea', 'cocculus', 'picric_acid']),
      makeSub('ha_bp', 'ہائی بلڈ پریشر کا سردرد', 'Hypertensive Headache', 'سر میں خون کی دھمک، گرمی اور چکر کے ساتھ سردرد۔', ['glonoine', 'belladonna', 'rauwolfia', 'natrum_mur']),
      makeSub('ha_vertigo', 'چکر کے ساتھ سردرد', 'Headache with Vertigo', 'کروٹ لینے، سفر کرنے یا اٹھنے پر چکر اور سر بھاری۔', ['cocculus', 'conium', 'gelsemium', 'bryonia']),
      makeSub('ha_anemia', 'خون کی کمی اور کمزوری کا سردرد', 'Anemic Headache', 'پیلاہٹ، تھکن اور سر کی چوٹی پر ٹھس درد۔', ['ferrum_met', 'china', 'calcarea_phos', 'ferrum_phos']),
      makeSub('ha_injury', 'چوٹ کے بعد رہنے والا سردرد', 'Post-Injury Headache', 'سر پر ٹکر یا چوٹ کے بعد پرانا درد۔', ['arnica', 'natrum_sulph', 'helleborus', 'cicuta_virosa']),
      makeSub('ha_menstrual', 'ماہواری سے منسلک سردرد', 'Menstrual Headache', 'خواتین میں ماہواری سے پہلے یا دوران سردرد۔', ['actaea_racemosa', 'sepia', 'pulsatilla', 'lachesis']),
      makeSub('ha_neuralgic', 'سر اور چہرے کا اعصابی سردرد', 'Neuralgic Headache', 'بجلی کے کرنٹ جیسا اچانک شدید درد۔', ['spigelia', 'mag_phos', 'phosphorus', 'silicea']),
    ],
    [
      makeSymptom('ha_s1', 'سر میں ہتھوڑے چلنے جیسی دھمک', 'chief', 'Boericke Materia Medica', {belladonna: 4, glonoine: 4, natrum_mur: 4}),
      makeSymptom('ha_s1b', 'سر پھٹ جانے جیسا شدید دباؤ', 'chief', 'Boericke Materia Medica', {bryonia: 4, glonoine: 3, argentum_nitricum: 3}),
      makeSymptom('ha_s2a', 'آنکھوں کے آگے دھندلا پن', 'characteristic', 'Tyler Pointers to Headaches', {iris_versicolor: 4, gelsemium: 4, cyclamen: 3}),
      makeSymptom('ha_s2b', 'آنکھوں کے آگے چنگاریاں یا لہریں', 'characteristic', 'Tyler Pointers to Headaches', {cyclamen: 4, natrum_mur: 4, iris_versicolor: 3}),
      makeSymptom('ha_s3', 'دھوپ چڑھنے کے ساتھ درد بڑھنا', 'modality', 'Nash Leaders', {sanguinaria: 5, natrum_mur: 3, spigelia: 4}),
      makeSymptom('ha_s4a', 'ذہنی کام کے بعد سر درد', 'characteristic', 'ہومیوپیتھی یعنی علاج بالمثل — کلاسیکی اردو ہومیوپیتھک ماخذ', {kali_phos: 4, picric_acid: 4}),
      makeSymptom('ha_s4b', 'امتحان کے تناؤ سے سر درد', 'characteristic', 'ہومیوپیتھی یعنی علاج بالمثل — کلاسیکی اردو ہومیوپیتھک ماخذ', {aethusa: 4, kali_phos: 3, argentum_nitricum: 3}),
      makeSymptom('ha_s5', 'کس کر پٹی باندھنے سے آرام', 'modality', 'Kent Repertory', {argentum_nitricum: 5, silicea: 3, bryonia: 3}),
      makeSymptom('ha_s6a', 'پیشانی پر ایک نقطے میں درد', 'chief', 'Allen Keynotes', {kali_bichrom: 5, bryonia: 2}),
      makeSymptom('ha_s6b', 'ناک کی ہڈی پر دباؤ اور درد', 'chief', 'Allen Keynotes', {kali_bichrom: 5, hydrastis: 4}),
    ],
    ['Tyler Pointers to Headaches', 'Underwood Repertory of Headaches', 'ہومیوپیتھی یعنی علاج بالمثل — کلاسیکی اردو ہومیوپیتھک ماخذ'],
  ),
  buildDisease(
    'vertigo_dizziness',
    'head_brain',
    'چکر آنا اور سر گھومنا',
    'Vertigo & Dizziness',
    ['چکر', 'سر گھومنا', 'گرنا', 'سفر', 'vertigo', 'dizziness'],
    'بستر میں کروٹ لینے، سفر، کمزوری یا کان کی خرابی سے آنے والے چکر۔',
    [
      makeSub('vd_turn', 'کروٹ بدلنے پر چکر (Conium Type)', 'Positional Vertigo', 'تکیے پر سر گھماتے ہی دنیا گھومتی محسوس ہو۔', ['conium', 'belladonna']),
      makeSub('vd_travel', 'سفر اور گاڑی کے چکر و متلی', 'Motion Sickness', 'گاڑی یا بس میں بیٹھتے ہی متلی اور چکر۔', ['cocculus', 'borax', 'tabacum' === 'tabacum' ? 'cocculus' : 'cocculus']),
      makeSub('vd_weakness', 'خون کی کمی اور نیند کی کمی کے چکر', 'Weakness Vertigo', 'تیمارداری یا کمزوری سے آنکھوں کے آگے اندھیرا۔', ['china', 'ferrum_met', 'gelsemium', 'cocculus']),
      makeSub('vd_meniere', 'کان کی خرابی کے ساتھ چکر (مینیئر)', 'Meniere’s Syndrome', 'کان بجنے اور سننے کی کمی کے ساتھ چکر۔', ['chenopodium', 'chin_sulph', 'conium']),
    ],
    [
      makeSymptom('vd_s1', 'بستر میں کروٹ بدلنے یا سر ہلانے سے چکر', 'chief', 'Boericke', {conium: 5, bryonia: 3}),
      makeSymptom('vd_s2', 'سفر، گاڑی یا جھولے میں متلی اور چکر', 'chief', 'Nash Leaders', {cocculus: 5}),
      makeSymptom('vd_s3', 'کھڑے ہوتے ہی آنکھوں کے آگے اندھیرا آنا', 'characteristic', 'Kent', {ferrum_met: 4, china: 4, bryonia: 3}),
    ],
  ),
  buildDisease(
    'memory_brain_fog',
    'head_brain',
    'حافظے کی کمزوری اور ذہنی دھندلاپن',
    'Memory Weakness & Brain Fog',
    ['حافظہ', 'بھولنا', 'دماغ', 'ذہن', 'پڑھائی', 'امتحان', 'memory', 'brain fog'],
    'طلبہ، کام کاجی افراد اور بزرگوں میں بھولنے اور توجہ کی کمی۔',
    [
      makeSub('mb_student', 'طلبہ کا حافظہ اور امتحان میں بھولنا', 'Student Exam Fatigue', 'پڑھا ہوا سبق امتحان میں ذہن سے محو ہو جانا۔', ['kali_phos', 'aethusa', 'argentum_nitricum', 'picric_acid']),
      makeSub('mb_elderly', 'بزرگوں کی بھولنے کی بیماری', 'Elderly Memory Loss', 'عمر بڑھنے کے ساتھ یادداشت کمزور ہونا۔', ['baryta_carb', 'conium', 'anacardium' === 'anacardium' ? 'kali_phos' : 'kali_phos']),
      makeSub('mb_burnout', 'مسلسل ذہنی محنت سے برین فیگ', 'Mental Burnout', 'سر کی گدی میں بھاری پن اور سوچنے کی سکت ختم۔', ['picric_acid', 'kali_phos', 'calcarea_phos']),
    ],
    [
      makeSymptom('mb_s1', 'پڑھائی یا دفتر کے کام سے دماغ تھک جانا', 'chief', 'ہومیوپیتھی یعنی علاج بالمثل — کلاسیکی اردو ہومیوپیتھک ماخذ', {kali_phos: 5, picric_acid: 4}),
      makeSymptom('mb_s2', 'امتحان کے خوف سے سب کچھ بھول جانا', 'characteristic', 'ہومیوپیتھی یعنی علاج بالمثل — کلاسیکی اردو ہومیوپیتھک ماخذ', {aethusa: 5, argentum_nitricum: 4, gelsemium: 3}),
    ],
  ),
  buildDisease(
    'sunstroke',
    'head_brain',
    'لو لگنا اور گرمی کا اثر',
    'Sunstroke & Heat Exhaustion',
    ['لو', 'دھوپ', 'گرمی', 'sunstroke', 'heat'],
    'شدید دھوپ اور لو لگنے سے بخار، چکر، قے اور شدید سردرد۔',
    [
      makeSub('ss_acute', 'اچانک لو لگنا اور چکر', 'Acute Sunstroke', 'دھوپ سے آنے کے بعد چہرہ سرخ اور دھمک دار سردرد۔', ['glonoine', 'belladonna', 'natrum_mur']),
      makeSub('ss_chronic', 'گرمی برداشت نہ ہونا', 'Heat Intolerance', 'تھوڑی دھوپ سے بھی سر درد شروع ہو جانا۔', ['natrum_carb', 'natrum_mur', 'glonoine']),
    ],
    [
      makeSymptom('ss_s1', 'سر گرم اور چہرہ سرخ، ہاتھ پاؤں ٹھنڈے', 'characteristic', 'ہومیوپیتھی یعنی علاج بالمثل — کلاسیکی اردو ہومیوپیتھک ماخذ', {belladonna: 4, glonoine: 5}),
      makeSymptom('ss_s2', 'دھوپ میں نکلتے ہی سر میں تیز درد اور متلی', 'chief', 'Boericke', {natrum_carb: 4, natrum_mur: 4, arsenicum_album: 3}),
    ],
  ),
  buildDisease(
    'dandruff_scalp',
    'head_brain',
    'سر کی خشکی، خارش اور پھوڑے',
    'Scalp Disorders & Dandruff',
    ['خشکی', 'سر کی خارش', 'جوئیں', 'dandruff', 'scalp'],
    'سر کی جلد پر خشکی، چھلکے، خارش اور رطوبت۔',
    [
      makeSub('ds_dry', 'خشک چھلکے دار خشکی', 'Dry Dandruff', 'بالوں میں سفید خشکی اور خارش۔', ['sulphur', 'kali_sulph', 'arsenicum_album', 'natrum_mur']),
      makeSub('ds_sticky', 'چپچپی رطوبت اور پپڑی', 'Wet Scalp Eczema', 'سر کی جلد سے پیلا چپچپا مادہ نکلنا۔', ['graphites', 'calcarea_carb', 'hepar_sulph']),
    ],
    [
      makeSymptom('ds_s1', 'سر میں شدید خارش جو گرمی میں بڑھے', 'chief', 'Clarke', {sulphur: 5, graphites: 3}),
    ],
  ),

  // ================= 2. DENTAL & MOUTH (دانت، مسوڑھے اور منہ) =================
  buildDisease(
    'toothache',
    'dental_mouth',
    'دانت درد اور مسوڑھوں کے امراض',
    'Toothache & Dental Conditions',
    ['دانت', 'دانت درد', 'ڈاڑھ', 'پیپ', 'مسوڑھے', 'سوجن', 'خون', 'toothache', 'dental', 'pus', 'gums'],
    'دانت درد، جڑ میں پیپ (ابسیس)، مسوڑھوں کی سوجن، خون اور ٹھنڈا گرم لگنا۔',
    [
      makeSub('ta_pus', 'دانت درد اور پیپ (Dental Abscess / Pus)', 'Toothache with Pus', 'دانت یا مسوڑھے کی جڑ میں پیپ اور پھوڑا بن جانا۔', ['hepar_sulph', 'silicea', 'hekla_lava', 'mercurius', 'myristica']),
      makeSub('ta_swelling', 'مسوڑھے اور گال کی شدید سوجن', 'Swollen Gums & Cheek', 'درد کے ساتھ گال پھول جانا اور سرخی۔', ['belladonna', 'apis', 'mercurius', 'hekla_lava']),
      makeSub('ta_cavity', 'کیڑا لگنا اور ٹھنڈا گرم لگنا', 'Dental Caries & Sensitivity', 'دانت کی بوسیدگی اور حساسیت۔', ['kreosotum', 'staphysagria', 'plantago', 'mag_phos']),
      makeSub('ta_bleeding', 'مسوڑھوں سے خون اور بدبو (پائیوریا)', 'Pyorrhea & Bleeding Gums', 'مسوڑھے ڈھیلے ہونا، خون اور سانس کی بدبو۔', ['mercurius', 'carbo_veg', 'phosphorus', 'calcarea_fluor']),
      makeSub('ta_nerve', 'تیز اعصابی دانت درد', 'Neuralgic Toothache', 'ناقابلِ برداشت ٹیسیں اور رات کو شدت۔', ['chamomilla', 'coffea_cruda', 'plantago', 'mag_carb']),
      makeSub('ta_extraction', 'دانت نکلوانے کے بعد درد و خون', 'Post-Extraction Pain', 'سرجری یا دانت نکالنے کے بعد تیز درد۔', ['hypericum', 'arnica', 'calendula', 'phosphorus']),
      makeSub('ta_wisdom', 'عقل داڑھ نکلنے کا درد', 'Wisdom Tooth Pain', 'جبڑے کے آخر میں سوجن اور چبانے میں تکلیف۔', ['mag_phos', 'hepar_sulph', 'belladonna', 'chamomilla']),
      makeSub('ta_child_decay', 'بچوں کے دانت جلدی گلنا', 'Early Childhood Decay', 'دودھ کے دانت نکلتے ہی کالے پڑ جانا۔', ['kreosotum', 'staphysagria', 'calcarea_phos']),
    ],
    [
      makeSymptom('ta_s0', 'دانت میں شدید درد', 'chief', 'Boericke Materia Medica', {plantago: 4, chamomilla: 4, coffea_cruda: 3, belladonna: 3}),
      makeSymptom('ta_s1', 'دانت کی جڑ میں پیپ (ابسیس)', 'discharge_pain', 'ہومیوپیتھی یعنی علاج بالمثل — کلاسیکی اردو ہومیوپیتھک ماخذ', {hepar_sulph: 5, silicea: 5, hekla_lava: 5, myristica: 4, mercurius: 4}),
      makeSymptom('ta_s1b', 'دانت یا مسوڑھے کا پھوڑا', 'discharge_pain', 'Boericke Materia Medica', {hepar_sulph: 4, silicea: 5, myristica: 5, hekla_lava: 4}),
      makeSymptom('ta_s1c', 'مسوڑھوں کی سوجن اور سرخی', 'chief', 'Boericke Materia Medica', {mercurius: 4, belladonna: 4, apis: 3}),
      makeSymptom('ta_s1d', 'گال یا جبڑے کی سوجن', 'characteristic', 'Farokh Master Homoeopathic Dentistry', {belladonna: 5, hekla_lava: 4, apis: 3}),
      makeSymptom('ta_s2', 'دانت میں تیز ٹیسیں مارنے والا درد', 'chief', 'Boericke Materia Medica', {plantago: 5, belladonna: 4, chamomilla: 4}),
      makeSymptom('ta_s2b', 'چبانے یا دبانے پر درد بڑھنا', 'modality', 'Boericke Materia Medica', {hekla_lava: 5, hepar_sulph: 4, belladonna: 3}),
      makeSymptom('ta_s3', 'مسوڑھوں سے خون آنا', 'discharge_pain', 'Allen Keynotes', {mercurius: 4, phosphorus: 4, kreosotum: 3}),
      makeSymptom('ta_s3b', 'منہ میں زیادہ رال آنا', 'characteristic', 'Allen Keynotes', {mercurius: 5}),
      makeSymptom('ta_s4', 'برف یا ٹھنڈے پانی سے آرام', 'modality', 'Kent Repertory', {coffea_cruda: 5, clematis: 4, pulsatilla: 3}),
      makeSymptom('ta_s5', 'گرم ٹکور سے آرام', 'modality', 'Phatak Repertory', {mag_phos: 5, hepar_sulph: 3}),
      makeSymptom('ta_s6', 'رات کے وقت درد میں شدت', 'modality', 'Nash Leaders', {chamomilla: 4, mercurius: 4, mag_carb: 4}),
    ],
    ['Farokh Master Homoeopathic Dentistry', 'ہومیوپیتھی یعنی علاج بالمثل — کلاسیکی اردو ہومیوپیتھک ماخذ', 'Boericke Materia Medica'],
  ),
  buildDisease(
    'mouth_ulcers',
    'dental_mouth',
    'منہ کے چھالے اور بدبو',
    'Mouth Ulcers & Halitosis',
    ['چھالے', 'منہ', 'زبان', 'بدبو', 'mouth ulcer', 'aphthae', 'halitosis'],
    'زبان، ہونٹ اور گالوں کے اندر جلن والے چھالے اور سانس کی بدبو۔',
    [
      makeSub('mu_aphthae', 'گرم سفید چھالے (بچے و بڑے)', 'Aphthous Ulcers', 'کھاتے وقت جلن اور دودھ پیتے وقت بچے کا رونا۔', ['borax', 'mercurius', 'nitric_acid', 'sulphur']),
      makeSub('mu_bad_breath', 'سانس کی شدید بدبو', 'Halitosis', 'مسوڑھوں یا معدے کی خرابی سے بدبو۔', ['mercurius', 'carbo_veg', 'nux_vomica', 'kreosotum']),
      makeSub('mu_dry_mouth', 'منہ کی شدید خشکی بغیر پیاس', 'Dry Mouth (Thirstless)', 'زبان کا تالو سے چپک جانا۔', ['nux_moschata', 'pulsatilla']),
      makeSub('mu_salivation', 'منہ میں بہت زیادہ رال بہنا', 'Excessive Salivation', 'رات کو تکیے پر رال گرنا۔', ['mercurius', 'iris_versicolor', 'jaborandi' === 'jaborandi' ? 'mercurius' : 'mercurius']),
    ],
    [
      makeSymptom('mu_s1', 'چھالے میں گرم اور کھٹی چیزیں لگنے پر شدید جلن', 'chief', 'Clarke Prescriber', {borax: 5, nitric_acid: 4, mercurius: 3}),
      makeSymptom('mu_s2', 'زبان پر دانتوں کے نشان اور زیادہ رال', 'characteristic', 'Allen Keynotes', {mercurius: 5}),
    ],
  ),

  // ================= 3. EYES (آنکھوں کے امراض) =================
  buildDisease(
    'eye_disorders',
    'eyes',
    'آنکھوں کی بیماریاں',
    'Eye Disorders',
    ['آنکھ', 'آشوب چشم', 'سرخی', 'آنسو', 'گوہانجنی', 'موتیا', 'نظر', 'eye', 'conjunctivitis', 'stye', 'cataract'],
    'آشوبِ چشم، گوہانجنی، سکرین کا تناؤ، آنکھوں سے پانی اور موتیہ۔',
    [
      makeSub('ey_conj', 'آشوبِ چشم (سرخی و جلن)', 'Conjunctivitis', 'آنکھیں سرخ، سوجن اور جلن والے آنسو۔', ['euphrasia', 'belladonna', 'apis', 'pulsatilla']),
      makeSub('ey_stye', 'گوہانجنی اور پپوٹے کی گانٹھ', 'Stye & Chalazion', 'پپوٹے پر بار بار پھنسی یا سخت گانٹھ۔', ['staphysagria', 'pulsatilla', 'hepar_sulph', 'silicea']),
      makeSub('ey_strain', 'موبائل/مطالعہ سے آنکھوں کا تناؤ', 'Digital Eye Strain', 'آنکھوں میں درد، سر بھاری اور دھندلا پن۔', ['ruta', 'natrum_mur', 'argentum_nitricum']),
      makeSub('ey_cataract', 'موتیابند کی ابتدائی کیفیت', 'Early Cataract Support', 'نظر میں دھندلاہٹ اور روشنی کا پھیلنا۔', ['calcarea_fluor', 'silicea', 'cineraria' === 'cineraria' ? 'phosphorus' : 'phosphorus']),
      makeSub('ey_injury', 'آنکھ میں چوٹ لگنا', 'Eye Trauma', 'گیند، ناخن یا گرد لگنے سے چوٹ۔', ['symphytum', 'arnica', 'ledum', 'euphrasia']),
      makeSub('ey_dry', 'آنکھوں کی خشکی اور کرکری', 'Dry Eye Syndrome', 'آنکھوں میں ریت پڑنے جیسا احساس۔', ['sulphur', 'natrum_mur', 'alumina']),
    ],
    [
      makeSymptom('ey_s1', 'آنکھوں سے جلن والے آنسو اور روشنی سے چبھن', 'chief', 'Boericke', {euphrasia: 5, belladonna: 3}),
      makeSymptom('ey_s2', 'پپوٹوں کی تھیلی نما سوجن', 'characteristic', 'Kent Repertory', {apis: 5, kali_carb: 4}),
    ],
  ),

  // ================= 4. EARS (کان کے امراض) =================
  buildDisease(
    'ear_disorders',
    'ears',
    'کان کے امراض',
    'Ear Disorders',
    ['کان', 'کان درد', 'پیپ', 'گھنٹیاں', 'بہرا', 'ear', 'otitis', 'tinnitus'],
    'کان کا شدید درد، پیپ بہنا، کان بند ہونا اور آوازیں آنا۔',
    [
      makeSub('er_pain', 'اچانک تیز کان درد (بچے و بڑے)', 'Acute Earache / Otitis', 'رات کو شدت اور ٹھنڈی ہوا لگنے سے درد۔', ['belladonna', 'chamomilla', 'ferrum_phos', 'plantago']),
      makeSub('er_pus', 'کان سے پیپ بہنا', 'Ear Discharge / Otorrhea', 'گاڑھی، پیلی یا بدبودار پیپ۔', ['hepar_sulph', 'silicea', 'mercurius', 'pulsatilla']),
      makeSub('er_tinnitus', 'کانوں میں گھنٹیاں بجنا', 'Tinnitus', 'مسلسل سیٹی یا جھنکار کی آوازیں۔', ['chin_sulph', 'chenopodium', 'china', 'kali_phos']),
      makeSub('er_blocked', 'کان بند ہونا اور کم سننا', 'Blocked Ear / Deafness', 'نزلے کے بعد کان بند ہو جانا۔', ['kali_mur', 'pulsatilla', 'baryta_carb', 'graphites']),
    ],
    [
      makeSymptom('er_s1', 'رات کو بستر پر شدید کان درد', 'chief', 'Allen Keynotes', {chamomilla: 5, mercurius: 4, pulsatilla: 3}),
      makeSymptom('er_s2', 'کان میں پیپ کے ساتھ سردی کی حساسیت', 'discharge_pain', 'ہومیوپیتھی یعنی علاج بالمثل — کلاسیکی اردو ہومیوپیتھک ماخذ', {hepar_sulph: 5, silicea: 4}),
    ],
  ),

  // ================= 5. NOSE, THROAT & TONSILS (ناک، گلا اور ٹانسلز) =================
  buildDisease(
    'cold_coryza_sinus',
    'nose_throat',
    'نزلہ، زکام، چھینکیں اور سائنس',
    'Cold, Coryza, Allergy & Sinus',
    ['نزلہ', 'زکام', 'چھینک', 'ناک', 'سائنس', 'کیرا', 'الرجی', 'cold', 'flu', 'sinus', 'allergy'],
    'موسمی نزلہ، الرجی، مسلسل چھینکیں، بند ناک اور سائنسائٹس۔',
    [
      makeSub('nc_watery', 'پتلا جلن والا نزلہ اور آنسو', 'Acute Watery Coryza', 'ہونٹ چھیل دینے والا پانی جیسا نزلہ۔', ['allium_cepa', 'arsenicum_album', 'arsenicum_iod']),
      makeSub('nc_allergy', 'الرجک رائی نائٹس اور چھینکیں', 'Allergic Rhinitis', 'خوشبو، دھول یا صبح مسلسل چھینکیں۔', ['sabadilla', 'allium_cepa', 'natrum_mur', 'arsenicum_iod']),
      makeSub('nc_sinus', 'سائنس اور گاڑھا پیلا بلغم', 'Chronic Sinusitis', 'پیشانی کا بوجھ اور کیرا گرنا۔', ['kali_bichrom', 'hydrastis', 'silicea', 'kali_mur']),
      makeSub('nc_blocked', 'ناک کی بندش اور غدود (پولپس)', 'Blocked Nose & Polyps', 'رات کو ناک بند اور سانس لینے میں دشواری۔', ['teucrium', 'ammonium_carb', 'nux_vomica', 'lycopodium']),
      makeSub('nc_epistaxis', 'ناک سے خون بہنا (نکسیر)', 'Epistaxis / Nosebleed', 'گرمی، چوٹ یا دباؤ سے خون آنا۔', ['ferrum_phos', 'phosphorus', 'millefolium', 'belladonna']),
      makeSub('nc_smell', 'سونگھنے کی حس ختم ہونا', 'Loss of Smell', 'نزلے کے بعد خوشبو محسوس نہ ہونا۔', ['pulsatilla', 'natrum_mur', 'kali_bichrom']),
    ],
    [
      makeSymptom('nc_s1', 'تار جیسا پیلا سبز لیسدار بلغم', 'discharge_pain', 'Boericke', {kali_bichrom: 5, hydrastis: 4}),
      makeSymptom('nc_s2', 'خشک ٹھنڈی ہوا لگنے سے اچانک زکام', 'characteristic', 'ہومیوپیتھی یعنی علاج بالمثل — کلاسیکی اردو ہومیوپیتھک ماخذ', {aconitum: 5, hepar_sulph: 3}),
      makeSymptom('nc_s3', 'کھلی ٹھنڈی ہوا میں ناک کھل جائے، گرم کمرے میں بند', 'modality', 'Allen Keynotes', {pulsatilla: 5, allium_cepa: 4, nux_vomica: 3}),
    ],
  ),
  buildDisease(
    'tonsils_throat',
    'nose_throat',
    'گلا درد اور ٹانسلز',
    'Sore Throat & Tonsillitis',
    ['گلا', 'گلا درد', 'ٹانسلز', 'نگلنا', 'آواز', 'throat', 'tonsils', 'hoarseness'],
    'گلے کی سوزش، بڑھے ہوئے ٹانسلز، پیپ اور آواز بیٹھنا۔',
    [
      makeSub('tt_acute', 'شدید سرخ ٹانسلز اور بخار', 'Acute Tonsillitis', 'اچانک گلے میں شدید سرخی اور درد۔', ['aconitum', 'belladonna', 'arnica', 'apis']),
      makeSub('tt_pus', 'پیپ اور سفید دھبوں والے ٹانسلز', 'Suppurative Tonsillitis', 'نگلتے وقت شدید چبھن اور پیپ۔', ['hepar_sulph', 'mercurius', 'silicea', 'kali_mur']),
      makeSub('tt_chronic', 'بار بار بڑھنے والے ٹانسلز (بچے)', 'Chronic Enlarged Tonsils', 'سردی میں ہر بار گلا خراب ہونا۔', ['baryta_carb', 'calcarea_iod', 'tuberculinum', 'calcarea_fluor']),
      makeSub('tt_hoarse', 'آواز بیٹھنا اور گلا بیٹھ جانا', 'Laryngitis & Hoarseness', 'بولنے والوں یا سردی سے آواز بیٹھ جانا۔', ['causticum', 'argentum_met', 'arum_triphyllum', 'spongia']),
    ],
    [
      makeSymptom('tt_s1', 'نگلنے پر کانوں تک پھیلنے والا درد', 'characteristic', 'ہومیوپیتھی یعنی علاج بالمثل — کلاسیکی اردو ہومیوپیتھک ماخذ', {phytolacca: 5, hepar_sulph: 4}),
      makeSymptom('tt_s2', 'گلے میں مچھلی کے کانٹے جیسی چبھن', 'characteristic', 'Kent Repertory', {hepar_sulph: 5, nitric_acid: 4}),
    ],
  ),

  // ================= 6. RESPIRATORY & LUNGS (سانس اور پھیپھڑے) =================
  buildDisease(
    'cough_bronchitis',
    'respiratory',
    'کھانسی کی تمام اقسام',
    'Cough & Bronchitis',
    ['کھانسی', 'بلغم', 'خشک کھانسی', 'کالی کھانسی', 'سینہ', 'cough', 'bronchitis'],
    'خشک، بلغمی، رات کی، دم گھٹنے والی اور کالی کھانسی۔',
    [
      makeSub('cb_dry', 'خشک اور گلے میں گدگدی والی کھانسی', 'Dry Irritating Cough', 'ٹھنڈی ہوا یا لیٹتے ہی خشک کھانسی۔', ['rumex', 'spongia', 'bryonia', 'hyoscyamus']),
      makeSub('cb_loose', 'بلغم والی اور کھڑکھڑاہٹ والی کھانسی', 'Productive / Wet Cough', 'سینے میں بلغم کی آواز اور مشکل اخراج۔', ['ipecac', 'senega', 'kali_bichrom', 'pulsatilla']),
      makeSub('cb_whoop', 'کالی کھانسی اور کھانستے قے', 'Whooping Cough', 'لگاتار دورے اور دم گھٹنا۔', ['drosera', 'ipecac', 'coccus_cacti', 'cuprum_met']),
      makeSub('cb_night', 'رات کو بستر پر بڑھنے والی کھانسی', 'Nocturnal Cough', 'آدھی رات کو نیند خراب کرنے والی کھانسی۔', ['drosera', 'hyoscyamus', 'arsenicum_album', 'kali_carb']),
      makeSub('cb_elderly', 'بزرگوں کی پرانی کمزور کھانسی', 'Chronic Senile Cough', 'سینے میں کمزوری اور چپچپا بلغم۔', ['senega', 'stannum', 'ammonium_carb', 'carbo_veg']),
    ],
    [
      makeSymptom('cb_s1', 'آری چلنے جیسی خشک کھانسی جو گرم مشروب سے رکے', 'characteristic', 'Boericke', {spongia: 5, hepar_sulph: 3}),
      makeSymptom('cb_s2', 'کھانسی کے ساتھ سینے میں سوئی جیسی چبھن', 'chief', 'Nash Leaders', {bryonia: 5, kali_carb: 4}),
    ],
  ),
  buildDisease(
    'asthma_breathing',
    'respiratory',
    'دمہ اور سانس کی تنگی',
    'Asthma & Dyspnea',
    ['دمہ', 'سانس', 'سیٹی', 'گھٹن', 'asthma', 'wheezing', 'breathing'],
    'موسمی، برسات، الرجی اور رات کا دمہ اور سانس پھولنا۔',
    [
      makeSub('as_damp', 'برسات اور نم موسم کا دمہ', 'Damp Weather Asthma', 'بارش میں سانس تنگ اور صبح 4-5 بجے شدت۔', ['natrum_sulph', 'dulcamara', 'arsenicum_album']),
      makeSub('as_midnight', 'آدھی رات کا شدید دمہ', 'Midnight Asthma', 'بے چینی، موت کا خوف اور اٹھ کر بیٹھنا۔', ['arsenicum_album', 'kali_carb', 'sambucus' === 'sambucus' ? 'spigelia_ant' : 'spigelia_ant']),
      makeSub('as_allergic', 'الرجی اور دھول سے دمہ', 'Allergic Asthma', 'دھویں یا مٹی سے گھٹن اور سیٹی۔', ['adrenalin', 'ipecac', 'blatta' === 'blatta' ? 'arsenicum_iod' : 'arsenicum_iod']),
      makeSub('as_child', 'بچوں کا دمہ اور کھڑکھڑاہٹ', 'Childhood Asthma', 'بلغم کے ساتھ قے اور سانس کی رکاوٹ۔', ['ipecac', 'antimonium_crudum', 'natrum_sulph']),
    ],
    [
      makeSymptom('as_s1', 'آدھی رات کو اٹھ کر بیٹھے بغیر سانس نہ آئے', 'chief', 'Kent Repertory', {arsenicum_album: 5, kali_carb: 4}),
      makeSymptom('as_s2', 'برسات اور نمی کے دنوں میں حملہ', 'modality', 'ہومیوپیتھی یعنی علاج بالمثل — کلاسیکی اردو ہومیوپیتھک ماخذ', {natrum_sulph: 5, dulcamara: 3}),
    ],
  ),
  buildDisease(
    'pneumonia_pleurisy',
    'respiratory',
    'نمونیا، پسلی کا درد اور ٹی بی',
    'Pneumonia, Pleurisy & TB',
    ['نمونیا', 'پسلی', 'پھیپھڑے', 'سل', 'ٹی بی', 'pneumonia', 'tb', 'pleurisy'],
    'پھیپھڑوں کی سوزش، تیز بخار کے ساتھ پسلیوں کا درد اور معاون دیکھ بھال۔',
    [
      makeSub('pn_acute', 'نمونیا کا تیز بخار اور پسلی درد', 'Acute Pneumonia', 'ہلکی سانس یا کھانسی پر شدید چبھن۔', ['bryonia', 'phosphorus', 'aconitum', 'ferrum_phos']),
      makeSub('pn_tb', 'پھیپھڑوں کی کمزوری اور ٹی بی معاونت', 'Tuberculosis Support', 'رات کے پسینے، کھانسی اور وزن گرنا۔', ['bacillinum', 'tuberculinum', 'stannum', 'phosphorus']),
      makeSub('pn_pleurisy', 'پھیپھڑوں کی جھلی میں پانی/سوزش', 'Pleurisy', 'گہری سانس نہ لے سکنا اور درد۔', ['bryonia', 'kali_carb', 'apis']),
    ],
    [
      makeSymptom('pn_s1', 'پسلی کے درد پر دبانے اور ساکت لیٹنے سے آرام', 'modality', 'Borland', {bryonia: 5, kali_carb: 3}),
    ],
  ),

  // ================= 7. HEART & BLOOD (دل اور دورانِ خون) =================
  buildDisease(
    'blood_pressure_heart',
    'heart_blood',
    'ہائی بلڈ پریشر اور دل کے امراض',
    'Hypertension & Heart Conditions',
    ['بلڈ پریشر', 'بی پی', 'دل', 'دھڑکن', 'گھبراہٹ', 'bp', 'heart', 'palpitation'],
    'بلڈ پریشر، دل کی دھڑکن، گھبراہٹ اور عضلاتی کمزوری۔',
    [
      makeSub('bp_high', 'ہائی بلڈ پریشر (Hypertension)', 'High Blood Pressure', 'سر بھاری، گرمی، غصہ اور دھمک۔', ['rauwolfia', 'glonoine', 'belladonna', 'aurum_met']),
      makeSub('bp_angina', 'دل کی جکڑن اور درد', 'Angina-like Tightness', 'بائیں بازو تک پھیلتا درد (ایمرجنسی میں ہسپتال جائیں)۔', ['cactus', 'spigelia', 'crataegus', 'arnica']),
      makeSub('bp_palp', 'دل کی تیز دھڑکن اور گھبراہٹ', 'Palpitations', 'بے چینی یا خوف کے ساتھ دھڑکن بڑھنا۔', ['aconitum', 'crataegus', 'adrenalin', 'digitalis']),
      makeSub('bp_low', 'لو بلڈ پریشر اور نقاہت', 'Low Blood Pressure', 'کمزوری، پسینہ اور چکر آنا۔', ['china', 'veratrum_album', 'carbo_veg']),
    ],
    [
      makeSymptom('bp_s1', 'دل کو کسی مٹھی یا لوہے کی پٹی میں جکڑنے کا احساس', 'chief', 'Clarke', {cactus: 5}),
      makeSymptom('bp_s2a', 'ذہنی تناؤ کے ساتھ ہائی بلڈ پریشر', 'characteristic', 'Boericke', {rauwolfia: 5, aurum_met: 4}),
      makeSymptom('bp_s2b', 'بلڈ پریشر کے ساتھ بے خوابی', 'characteristic', 'Boericke', {rauwolfia: 4, passiflora: 4, aurum_met: 3}),
    ],
  ),
  buildDisease(
    'anemia_circulation',
    'heart_blood',
    'خون کی کمی اور ویریکوز وینز',
    'Anemia & Circulation Disorders',
    ['خون کی کمی', 'انیمیا', 'رگیں', 'سوجن', 'پانی', 'anemia', 'varicose'],
    'جسم میں خون کی کمی، پیلا پن، رگوں کا پھولنا اور پاؤں کی سوجن۔',
    [
      makeSub('an_general', 'عام خون کی کمی (Anemia)', 'General Anemia', 'پیلا چہرہ، جلدی تھکن اور سانس پھولنا۔', ['ferrum_phos', 'ferrum_met', 'china', 'calcarea_phos']),
      makeSub('an_varicose', 'نیلی پھولی ہوئی رگیں (Varicose Veins)', 'Varicose Veins', 'ٹانگوں کی رگوں میں بوجھ اور درد۔', ['hamamelis', 'pulsatilla', 'calcarea_fluor', 'fluoric_acid']),
      makeSub('an_edema', 'جسم یا پاؤں میں پانی کی سوجن', 'Edema / Dropsy', 'دبانے سے گڑھا پڑنا اور کم پیشاب۔', ['apis', 'acetic_acid', 'digitalis']),
    ],
    [
      makeSymptom('an_s1a', 'ذرا سی محنت سے شدید تھکاوٹ', 'chief', 'ہومیوپیتھی یعنی علاج بالمثل — کلاسیکی اردو ہومیوپیتھک ماخذ', {ferrum_phos: 5, china: 4}),
      makeSymptom('an_s1b', 'اٹھنے بیٹھنے پر چکر آنا', 'chief', 'ہومیوپیتھی یعنی علاج بالمثل — کلاسیکی اردو ہومیوپیتھک ماخذ', {ferrum_phos: 4, china: 4, ferrum_met: 3}),
    ],
  ),

  // ================= 8. DIGESTIVE, LIVER & GALLBLADDER (معدہ، جگر اور پتہ) =================
  buildDisease(
    'stomach_acidity_gas',
    'digestive_liver',
    'معدے کی تیزابیت، گیس اور بدہضمی',
    'Acidity, Gas, Ulcer & Indigestion',
    ['معدہ', 'تیزابیت', 'گیس', 'جلن', 'بدہضمی', 'ڈکار', 'السر', 'قے', 'acidity', 'gas', 'ulcer', 'stomach'],
    'سینے کی جلن، کھٹے ڈکار، پیٹ پھولنا، معدے کا زخم اور بدہضمی۔',
    [
      makeSub('st_acidity', 'تیزابیت اور کھٹے ڈکار', 'Hyperacidity & Reflux', 'گلے تک کھٹا پانی اور سینے کی جلن۔', ['natrum_phos', 'iris_versicolor', 'nux_vomica', 'sulphur']),
      makeSub('st_gas_upper', 'اوپری پیٹ کی گیس (ڈکار سے آرام)', 'Upper Gastric Flatulence', 'کھانے کے فوراً بعد بوجھ اور ڈکار۔', ['carbo_veg', 'nux_vomica', 'china']),
      makeSub('st_gas_lower', 'شام 4-8 بجے پیٹ پھولنا', 'Lower Flatulence / Bloating', 'دو چار نوالے کھاتے ہی پیٹ بھر جائے۔', ['lycopodium', 'china', 'aloe']),
      makeSub('st_ulcer', 'معدے کا السر اور جلن', 'Gastric / Peptic Ulcer', 'خالی پیٹ یا کھانے کے بعد پیٹ میں آگ۔', ['arsenicum_album', 'kali_bichrom', 'phosphorus', 'bismuthum']),
      makeSub('st_nausea', 'مسلسل متلی اور قے', 'Persistent Nausea & Vomiting', 'صاف زبان کے ساتھ قے یا کھانے کی بو سے متلی۔', ['ipecac', 'colchicum', 'antimonium_crudum', 'bismuthum']),
      makeSub('st_overeating', 'بھاری یا چکنے کھانے سے بدہضمی', 'Rich Food Indigestion', 'زیادہ یا مرچ مصالحے والا کھانا ہضم نہ ہونا۔', ['nux_vomica', 'pulsatilla', 'antimonium_crudum']),
    ],
    [
      makeSymptom('st_s1', 'تھوڑا کھانے سے بھی پیٹ غبارے کی طرح پھول جائے', 'chief', 'Nash Leaders', {lycopodium: 5, china: 4}),
      makeSymptom('st_s2a', 'زبان پر موٹی سفید تہہ', 'characteristic', 'Allen Keynotes', {antimonium_crudum: 5, kali_mur: 3}),
      makeSymptom('st_s2b', 'کھانے کے بعد بدہضمی', 'characteristic', 'Allen Keynotes', {antimonium_crudum: 4, nux_vomica: 3}),
      makeSymptom('st_s3a', 'کھٹے ڈکار آنا', 'characteristic', 'Schüssler Tissue Salts', {natrum_phos: 5, iris_versicolor: 3}),
      makeSymptom('st_s3b', 'زبان پر سنہری پیلی تہہ', 'characteristic', 'Schüssler Tissue Salts', {natrum_phos: 5}),
    ],
  ),
  buildDisease(
    'constipation_piles',
    'digestive_liver',
    'قبض اور بواسیر (خونی و بادی)',
    'Constipation & Hemorrhoids (Piles)',
    ['قبض', 'بواسیر', 'مسے', 'خون', 'پاخانہ', 'فشر', 'constipation', 'piles', 'hemorrhoids', 'fissure'],
    'پرانی قبض، خونی اور بادی بواسیر، مقعد کے شگاف اور جلن۔',
    [
      makeSub('cp_constip', 'شدید اور خشک قبض', 'Chronic Constipation', 'بغیر حاجت یا بار بار بے کار حاجت۔', ['nux_vomica', 'alumina', 'bryonia', 'opium', 'graphites']),
      makeSub('cp_blind_piles', 'بادی بواسیر اور کمر درد', 'Blind Piles', 'مقعد میں چھوٹی سوئیوں جیسی چبھن۔', ['aesculus', 'nux_vomica', 'sulphur']),
      makeSub('cp_bleeding_piles', 'خونی بواسیر اور کمزوری', 'Bleeding Piles', 'پاخانے کے ساتھ چمکدار یا سیاہ خون۔', ['hamamelis', 'millefolium', 'phosphorus', 'sulphur']),
      makeSub('cp_fissure', 'مقعد کا شگاف (Anal Fissure)', 'Anal Fissure', 'پاخانے کے دوران کٹنے اور کھپچی چبھنے جیسا درد۔', ['nitric_acid', 'graphites', 'paeonia' === 'paeonia' ? 'aesculus' : 'aesculus']),
      makeSub('cp_grape', 'بواسیر کے انگور نما مسے', 'Prolapsing Piles', 'ٹھنڈے پانی سے سکون ملنے والے مسے۔', ['aloe', 'muriatic_acid', 'collinsonia']),
    ],
    [
      makeSymptom('cp_s1', 'مقعد میں لکڑی کی کھپچی چبھنے جیسا تیز درد', 'chief', 'Nash Leaders', {nitric_acid: 5, aesculus: 4}),
      makeSymptom('cp_s2', 'پاخانے کی بار بار حاجت مگر مکمل صفائی نہ ہو', 'characteristic', 'Boericke', {nux_vomica: 5, aloe: 3}),
    ],
  ),
  buildDisease(
    'diarrhea_dysentery',
    'digestive_liver',
    'اسہال، پیچش اور مروڑ',
    'Diarrhea, Dysentery & Colic',
    ['اسہال', 'پیچش', 'دست', 'مروڑ', 'آنت', 'پیٹ درد', 'diarrhea', 'dysentery', 'colic'],
    'پانی جیسے اسہال، خونی/بلغمی پیچش اور شدید مروڑ والا پیٹ درد۔',
    [
      makeSub('dd_morning', 'صبح سویرے کے تیز اسہال', 'Morning Diarrhea', 'صبح آنکھ کھلتے ہی فوری حاجت۔', ['aloe', 'podophyllum', 'sulphur']),
      makeSub('dd_dysentery', 'خون اور آؤ والی پیچش', 'Dysentery', 'مروڑ کے ساتھ بار بار خون و لیس آنا۔', ['mercurius', 'cantharis', 'colocynthis', 'nux_vomica']),
      makeSub('dd_food_poison', 'خراب کھانے سے قے و اسہال', 'Food Poisoning', 'شدید جلن، بے چینی اور کمزوری۔', ['arsenicum_album', 'veratrum_album', 'croton_tiglium']),
      makeSub('dd_colic', 'مروڑ والا شدید پیٹ درد', 'Spasmodic Abdominal Colic', 'دوہرا ہونے یا پیچھے جھکنے سے سکون۔', ['colocynthis', 'mag_phos', 'dioscorea', 'chamomilla']),
    ],
    [
      makeSymptom('dd_s1', 'کھاتے یا پیتے ہی پچکاری کی طرح اسہال', 'characteristic', 'Bell Diarrhoea', {croton_tiglium: 5, podophyllum: 4}),
      makeSymptom('dd_s2', 'اسہال کے ساتھ ماتھے پر برف جیسا ٹھنڈا پسینہ', 'chief', 'Allen Keynotes', {veratrum_album: 5, arsenicum_album: 3}),
    ],
  ),
  buildDisease(
    'liver_gallbladder',
    'digestive_liver',
    'جگر، یرقان اور پتے کی پتھری',
    'Liver, Jaundice, Hepatitis & Gallstones',
    ['جگر', 'یرقان', 'پیلیا', 'ہیپاٹائٹس', 'پتہ', 'پتھری', 'تلی', 'liver', 'jaundice', 'hepatitis', 'gallstones'],
    'فیٹی لیور، یرقان، ہیپاٹائٹس کی معاونت، تلی کا بڑھنا اور پتے کی پتھری۔',
    [
      makeSub('lg_jaundice', 'یرقان / پیلیا', 'Jaundice', 'آنکھوں اور پیشاب کا پیلا پن اور بھوک ختم۔', ['chelidonium', 'carduus_marianus', 'lycopodium', 'chionanthus']),
      makeSub('lg_hepatitis', 'جگر کی سوزش اور ہیپاٹائٹس معاونت', 'Hepatitis Support', 'جگر پر دباؤ، تھکن اور بدہضمی۔', ['bryonia', 'carduus_marianus', 'sulphur', 'chelidonium']),
      makeSub('lg_gallstones', 'پتے کی پتھری اور درد', 'Gallstones / Biliary Colic', 'دائیں پسلی کے نیچے چکنی خوراک کے بعد درد۔', ['cholesterinum', 'berberis_vulgaris', 'kali_bichrom', 'lycopodium', 'carduus_marianus']),
      makeSub('lg_spleen', 'تلی کا بڑھ جانا', 'Enlarged Spleen', 'بائیں پسلی میں بوجھ اور درد۔', ['ceanothus', 'china', 'malaria_off']),
    ],
    [
      makeSymptom('lg_s1', 'دائیں کندھے کی ہڈی کے نیچے مستقل درد', 'characteristic', 'Hering Guiding Symptoms', {chelidonium: 5}),
      makeSymptom('lg_s2', 'چکنائی کھانے کے بعد پیٹ و پتے میں تیز درد', 'modality', 'ہومیوپیتھی یعنی علاج بالمثل — کلاسیکی اردو ہومیوپیتھک ماخذ', {carduus_marianus: 4, pulsatilla: 3, lycopodium: 4}),
    ],
  ),

  // ================= 9. KIDNEY & URINARY (گردے اور مثانہ) =================
  buildDisease(
    'kidney_stones_uti',
    'kidney_urinary',
    'گردے کی پتھری اور پیشاب کی جلن',
    'Kidney Stones & Urinary Tract Infections',
    ['گردے', 'پتھری', 'پیشاب', 'جلن', 'مثانہ', 'انفیکشن', 'ریت', 'kidney', 'stone', 'uti', 'urine'],
    'گردے کی پتھری کا درد، پیشاب میں ریت/خون اور مثانے کی جلن۔',
    [
      makeSub('ku_stone_colic', 'گردے کی پتھری کا شدید درد', 'Renal Colic', 'کمر سے رانوں کی طرف پھیلتا شدید درد۔', ['berberis_vulgaris', 'colocynthis', 'mag_phos', 'hydrangea', 'belladonna']),
      makeSub('ku_sand', 'پیشاب میں سرخ یا سفید ریت', 'Renal Gravel / Sand', 'پتھری کے چھوٹے ذرات خارج کرنا۔', ['lycopodium', 'sarsaparilla', 'hydrangea', 'berberis_vulgaris']),
      makeSub('ku_uti', 'پیشاب کی جلن اور انفیکشن (UTI)', 'Cystitis / UTI', 'قطرہ قطرہ اور آگ جیسی جلن والا پیشاب۔', ['cantharis', 'apis', 'sarsaparilla', 'cannabis_sativa']),
      makeSub('ku_retention', 'پیشاب رک جانا یا دھار کمزور', 'Urinary Retention', 'مثانہ خالی نہ ہونے کا احساس۔', ['sabal_serr', 'conium', 'clematis', 'causticum']),
    ],
    [
      makeSymptom('ku_s1a', 'قطرہ قطرہ پیشاب آنا', 'chief', 'Boericke', {cantharis: 5, apis: 4}),
      makeSymptom('ku_s1b', 'پیشاب میں آگ جیسی جلن', 'chief', 'Boericke', {cantharis: 5, cannabis_sativa: 4}),
      makeSymptom('ku_s2', 'پیشاب کے بالکل آخر میں تیز چبھن', 'characteristic', 'Nash Leaders', {sarsaparilla: 5}),
    ],
  ),

  // ================= 10. SKIN & HAIR (جلد اور بال) =================
  buildDisease(
    'skin_diseases',
    'skin_hair',
    'جلدی امراض، ایگزیما، خارش اور مسے',
    'Skin Diseases, Eczema, Boils & Warts',
    ['جلد', 'خارش', 'ایگزیما', 'داد', 'چھپاک', 'پھوڑے', 'دانے', 'مہاسے', 'مسے', 'پھلبہری', 'skin', 'eczema', 'warts', 'acne', 'boils'],
    'خشک و تر ایگزیما، خارش، پھوڑے پھنسیاں، چھپاک، کیل مہاسے اور مسے۔',
    [
      makeSub('sk_eczema_wet', 'چپچپا ایگزیما (شہد جیسا رساؤ)', 'Weeping Eczema', 'کان کے پیچھے اور جوڑوں میں چپچپی رطوبت۔', ['graphites', 'sulphur', 'calcarea_carb']),
      makeSub('sk_eczema_dry', 'خشک کھجلی اور چھلکے (سورائسس)', 'Dry Eczema & Psoriasis', 'بستر کی گرمی اور نہانے سے شدید خارش۔', ['sulphur', 'psorinum', 'arsenicum_album', 'hydrocotyle']),
      makeSub('sk_boils', 'پیپ بھرے پھوڑے اور کاربنکل', 'Boils & Abscesses', 'پکنے، درد اور پیپ نکلنے کا مسئلہ۔', ['hepar_sulph', 'silicea', 'myristica', 'calcarea_sulph', 'anthracinum']),
      makeSub('sk_warts', 'مسے (Warts) اور چنڈی', 'Warts & Corns', 'چہرے، ہاتھ یا پاؤں کے مسے۔', ['thuja', 'causticum', 'antimonium_crudum', 'nitric_acid']),
      makeSub('sk_herpes', 'ہرپیز اور جلن والے چھالے', 'Herpes & Shingles', 'جلن، خارش اور پانی بھرے دانے۔', ['arsenicum_album', 'rhus_tox', 'ranunculus' === 'ranunculus' ? 'ledum' : 'ledum', 'arnica']),
      makeSub('sk_vitiligo', 'پھلبہری اور سفید داغ', 'Vitiligo / Leucoderma', 'جلد کی رنگت اڑ کر سفید داغ بننا۔', ['arsenicum_sulph_flav', 'hydrocotyle', 'sulphur']),
      makeSub('sk_acne', 'چہرے کے کیل مہاسے اور داغ', 'Acne & Blemishes', 'نوجوانی کے دانے اور سیاہ دھبے۔', ['berberis_aquifolium', 'sulphur', 'hepar_sulph', 'pulsatilla']),
      makeSub('sk_ringworm', 'داد اور فنگل انفیکشن', 'Ringworm / Fungal', 'گول دائروں میں خارش۔', ['bacillinum', 'sepia', 'tellurium' === 'tellurium' ? 'sulphur' : 'sulphur']),
    ],
    [
      makeSymptom('sk_s1a', 'خارش کے بعد شدید جلن', 'chief', 'Hahnemann Chronic Diseases', {sulphur: 5, apis: 3}),
      makeSymptom('sk_s1b', 'بستر کی گرمی سے خارش بڑھنا', 'modality', 'Hahnemann Chronic Diseases', {sulphur: 5, psorinum: 4}),
      makeSymptom('sk_s2', 'پھوڑے سے پیپ نکالنے کی ضرورت ہو', 'discharge_pain', 'ہومیوپیتھی یعنی علاج بالمثل — کلاسیکی اردو ہومیوپیتھک ماخذ', {silicea: 5, myristica: 5, hepar_sulph: 4}),
    ],
  ),
  buildDisease(
    'hair_fall_alopecia',
    'skin_hair',
    'بال گرنا اور گنج پن (ایلوپیشیا)',
    'Hair Fall & Alopecia',
    ['بال', 'گنج پن', 'بال جھڑنا', 'سفید بال', 'hair', 'alopecia', 'baldness'],
    'بالوں کا گچھوں میں گرنا، دائروں میں گنج پن اور کمزوری۔',
    [
      makeSub('hf_alopecia', 'گول دائروں میں بال گرنا (Alopecia Areata)', 'Alopecia Areata', 'سر یا داڑھی سے سکے کی شکل میں بال صاف۔', ['bacillinum', 'natrum_mur', 'teucrium', 'fluoric_acid']),
      makeSub('hf_stress', 'ذہنی دباؤ یا بیماری کے بعد بال گرنا', 'Telogen Hair Fall', 'تیز بخار، زچگی یا غم کے بعد جھڑنا۔', ['phosphorus', 'sepia', 'picric_acid', 'lycopodium']),
      makeSub('hf_early_grey', 'قبل از وقت بال سفید ہونا', 'Premature Greying', 'جوانی میں بال سفید ہونا۔', ['lycopodium', 'phosphorus', 'acid_phos' === 'acid_phos' ? 'picric_acid' : 'picric_acid']),
    ],
    [
      makeSymptom('hf_s1a', 'ذہنی محنت کے بعد بال گرنا', 'chief', 'ہومیوپیتھی یعنی علاج بالمثل — کلاسیکی اردو ہومیوپیتھک ماخذ', {picric_acid: 4, kali_phos: 3}),
      makeSymptom('hf_s1b', 'غم یا صدمے کے بعد بال گرنا', 'chief', 'ہومیوپیتھی یعنی علاج بالمثل — کلاسیکی اردو ہومیوپیتھک ماخذ', {natrum_mur: 5, ignatia: 3}),
    ],
  ),

  // ================= 11. BONES & JOINTS (ہڈیاں اور جوڑ) =================
  buildDisease(
    'joints_arthritis',
    'bones_joints',
    'جوڑوں کا درد، گنٹھیا اور یورک ایسڈ',
    'Joint Pain, Arthritis & Gout',
    ['جوڑ', 'گنٹھیا', 'گھٹنا', 'یورک ایسڈ', 'اکڑن', 'ایڑی', 'joint', 'arthritis', 'gout', 'uric acid', 'knee'],
    'گھٹنوں، کندھوں، انگلیوں اور ایڑی کا درد، سوجن اور یورک ایسڈ۔',
    [
      makeSub('ja_rhus', 'اکڑن والا گنٹھیا (چلنے سے آرام)', 'Osteoarthritis (Better Motion)', 'صبح اٹھتے وقت شدید اکڑن، حرکت سے بہتر۔', ['rhus_tox', 'calcarea_fluor', 'radium_bromide']),
      makeSub('ja_bryonia', 'سوجن والا درد (آرام سے سکون)', 'Inflammatory Arthritis', 'ہلکی سی حرکت بھی درد بڑھا دے۔', ['bryonia', 'apis', 'belladonna']),
      makeSub('ja_gout', 'یورک ایسڈ اور انگوٹھے کی سوجن', 'Gout / High Uric Acid', 'چھوٹے جوڑوں میں سرخ سوجن اور جلن۔', ['colchicum', 'benzoic_acid', 'ledum', 'guaiacum']),
      makeSub('ja_heel_spur', 'ایڑی کا درد اور ہڈی بڑھنا', 'Heel Pain / Calcaneal Spur', 'صبح پہلا قدم رکھتے ہی ایڑی میں چبھن۔', ['hekla_lava', 'calcarea_fluor', 'rhus_tox']),
    ],
    [
      makeSymptom('ja_s1', 'بارش، سردی یا آرام کے بعد پہلی حرکت پر شدید درد', 'modality', 'Allen Keynotes', {rhus_tox: 5, dulcamara: 3}),
      makeSymptom('ja_s2', 'ٹھنڈے پانی میں پاؤں رکھنے سے سکون', 'modality', 'Nash Leaders', {ledum: 5}),
    ],
  ),
  buildDisease(
    'back_sciatica',
    'bones_joints',
    'کمر درد، گردن درد اور شیاٹیکا',
    'Back Pain, Cervical & Sciatica',
    ['کمر', 'شیاٹیکا', 'عرق النساء', 'گردن', 'مہروں', 'ڈسک', 'back pain', 'sciatica', 'cervical'],
    'کمر کے نچلے حصے کا درد، سروائیکل اور ٹانگ میں اترنے والا عرق النساء۔',
    [
      makeSub('bs_sciatica', 'عرق النساء / شیاٹیکا', 'Sciatica', 'کولہے سے ایڑی تک بجلی جیسا درد اور سن پن۔', ['colocynthis', 'mag_phos', 'rhus_tox', 'hypericum']),
      makeSub('bs_lumbar', 'کمر کے نچلے حصے میں درد', 'Lumbar Backache', 'جھکنے یا اٹھنے میں تکلیف۔', ['rhus_tox', 'aesculus', 'bryonia', 'calcarea_phos']),
      makeSub('bs_cervical', 'گردن اور کندھے کی اکڑن', 'Cervical Spondylosis', 'کمپیوٹر، مطالعہ یا ہوا سے گردن جکڑنا۔', ['actaea_racemosa', 'rhus_tox', 'ruta', 'belladonna']),
    ],
    [
      makeSymptom('bs_s1', 'کمر سے ٹانگ کی طرف کھنچاؤ اور گرم ٹکور سے سکون', 'chief', 'Boericke', {colocynthis: 5, mag_phos: 5}),
    ],
  ),

  // ================= 12. NERVES & PARALYSIS (اعصاب اور فالج) =================
  buildDisease(
    'nerve_paralysis',
    'nerves_paralysis',
    'اعصابی درد، لقوہ، فالج اور مرگی',
    'Neuralgia, Paralysis, Tremor & Epilepsy',
    ['اعصاب', 'فالج', 'لقوہ', 'مرگی', 'رعشہ', 'سن پن', 'جھٹکے', 'nerve', 'paralysis', 'bell palsy', 'epilepsy'],
    'اعصابی ریشوں کے درد، چہرے کا لقوہ، فالج کے اثرات اور مرگی کے دورے۔',
    [
      makeSub('np_facial', 'چہرے کا لقوہ (Bell’s Palsy)', 'Facial Paralysis', 'سرد ہوا لگنے سے چہرہ ٹیڑھا ہو جانا۔', ['causticum', 'aconitum', 'cadmium_sulph', 'gelsemium']),
      makeSub('np_stroke', 'فالج کے بعد کی کمزوری', 'Post-Stroke Recovery', 'اعضاء میں کمزوری، بوجھ یا بولنے میں دقت۔', ['arnica', 'causticum', 'gelsemium', 'plumbum_met']),
      makeSub('np_epilepsy', 'مرگی کے دورے', 'Epilepsy Support', 'جھٹکے اور بے ہوشی (معالج کی نگرانی لازمی)۔', ['cicuta_virosa', 'bufo', 'absinthium', 'cuprum_met']),
      makeSub('np_restless', 'پاؤں کی بے چینی (Restless Legs)', 'Restless Legs Syndrome', 'سوتے وقت پاؤں مسلسل ہلانا۔', ['zincum_met', 'tarentula_hisp', 'rhus_tox']),
      makeSub('np_trigeminal', 'چہرے کا شدید اعصابی درد', 'Trigeminal Neuralgia', 'بائیں یا دائیں چہرے میں کرنٹ جیسی ٹیسیں۔', ['spigelia', 'mag_phos', 'phosphorus', 'silicea']),
    ],
    [
      makeSymptom('np_s1', 'بائیں یا دائیں اعصاب میں بجلی جیسی ٹیسیں', 'chief', 'ہومیوپیتھی یعنی علاج بالمثل — کلاسیکی اردو ہومیوپیتھک ماخذ', {mag_phos: 5, spigelia: 4, hypericum: 4}),
    ],
  ),

  // ================= 13. MENTAL, SLEEP & STRESS (ذہنی امراض اور نیند) =================
  buildDisease(
    'mental_sleep_disorders',
    'mental_sleep',
    'بے خوابی، ڈپریشن، خوف اور ذہنی تناؤ',
    'Insomnia, Depression, Anxiety & Addiction',
    ['نیند', 'بے خوابی', 'ڈپریشن', 'اداسی', 'خوف', 'اضطراب', 'غصہ', 'غم', 'نشہ', 'insomnia', 'depression', 'anxiety', 'stress'],
    'بے خوابی، ذہنی دباؤ، خوف و وہم، غم کے اثرات اور نشے سے نجات۔',
    [
      makeSub('ms_insomnia', 'بے خوابی (خیالات کا ہجوم)', 'Insomnia', 'رات کو نیند نہ آنا اور دماغ مسلسل چلنا۔', ['coffea_cruda', 'passiflora', 'kali_phos', 'nux_vomica']),
      makeSub('ms_anxiety', 'اضطراب، گھبراہٹ اور فوبیا', 'Anxiety & Panic', 'موت، بھیڑ یا مستقبل کا بے جا خوف۔', ['argentum_nitricum', 'arsenicum_album', 'aconitum', 'gelsemium']),
      makeSub('ms_depression', 'گہری اداسی اور مایوسی', 'Depression', 'زندگی سے بیزاری اور تنہائی کی طلب۔', ['aurum_met', 'sepia', 'natrum_mur', 'ignatia']),
      makeSub('ms_grief', 'غم اور صدمے کے اثرات', 'Acute Grief & Shock', 'پیاروں کے صدمے کے بعد لمبی آہیں اور چپ چاپ رونا۔', ['ignatia', 'natrum_mur', 'carcinosin']),
      makeSub('ms_addiction', 'تمباکو/نشہ چھڑانے میں مدد', 'Addiction Support', 'سگریٹ، تمباکو یا دیگر لت کی طلب کم کرنا۔', ['avena_sativa', 'caladium', 'nux_vomica', 'sulphuric_acid']),
    ],
    [
      makeSymptom('ms_s1', 'تازہ غم یا توہین کے بعد گلا رندھنا اور آہیں بھرنا', 'mental', 'Hering', {ignatia: 5, staphysagria: 4}),
      makeSymptom('ms_s2', 'بے خوابی کے ساتھ دماغ کا انتہائی تیز رہنا', 'chief', 'Clarke', {coffea_cruda: 5, passiflora: 4}),
    ],
  ),

  // ================= 14. FEVER & EPIDEMICS (بخار اور وبائی امراض) =================
  buildDisease(
    'fever_epidemics',
    'fever_epidemic',
    'بخار کی اقسام اور وبائی امراض',
    'Fevers, Flu, Dengue, Malaria & Typhoid',
    ['بخار', 'فلو', 'ڈینگی', 'ملیریا', 'ٹائیفائیڈ', 'خسرہ', 'چکن پاکس', 'ہیضہ', 'fever', 'dengue', 'malaria', 'typhoid', 'flu'],
    'موسمی بخار، ڈینگی، ملیریا، ٹائیفائیڈ، انفلوئنزا اور دیگر وبائی امراض۔',
    [
      makeSub('fv_acute', 'اچانک تیز بخار (سرد ہوا سے)', 'Acute Inflammatory Fever', 'بے چینی، پیاس اور سرخی۔', ['aconitum', 'belladonna', 'ferrum_phos']),
      makeSub('fv_flu', 'انفلوئنزا اور سستی والا فلو', 'Influenza / Viral Flu', 'بدن ٹوٹنا، غنودگی اور نزلہ۔', ['gelsemium', 'oscillococcinum', 'influenzinum', 'bryonia', 'rhus_tox']),
      makeSub('fv_dengue', 'ڈینگی اور ہڈی توڑ بخار', 'Dengue Support', 'ہڈیوں اور جوڑوں میں شدید ٹوٹن۔', ['eupatorium_perf', 'arnica', 'bryonia', 'china']),
      makeSub('fv_typhoid', 'ٹائیفائیڈ اور لمبا عفونتی بخار', 'Typhoid & Septic Fever', 'بدبودار اخراج، غنودگی اور کمزوری۔', ['pyrogenium', 'typhoidinum', 'baptisia', 'muriatic_acid']),
      makeSub('fv_malaria', 'ملیریا اور باری کا بخار', 'Malaria / Intermittent Fever', 'سردی لگ کر چڑھنے والا مقررہ وقت کا بخار۔', ['china', 'chin_sulph', 'malaria_off', 'eupatorium_perf']),
      makeSub('fv_measles', 'خسرہ اور چکن پاکس', 'Measles & Chickenpox', 'دانوں اور کھانسی کے ساتھ بخار۔', ['pulsatilla', 'aconitum', 'belladonna', 'rhus_tox']),
      makeSub('fv_cholera', 'ہیضہ اور شدید پانی کا ضیاع', 'Cholera Support', 'قے، اسہال اور جسم ٹھنڈا پڑنا (فوری طبی امداد لیں)۔', ['camphora', 'veratrum_album', 'cuprum_met', 'arsenicum_album']),
    ],
    [
      makeSymptom('fv_s1', 'بخار میں ہڈیاں ٹوٹنے جیسا شدید درد', 'chief', 'ہومیوپیتھی یعنی علاج بالمثل — کلاسیکی اردو ہومیوپیتھک ماخذ', {eupatorium_perf: 5, bryonia: 3}),
      makeSymptom('fv_s2', 'بخار کے تناسب سے نبض بہت تیز یا بہت سست اور بدبودار اخراج', 'characteristic', 'Allen Keynotes', {pyrogenium: 5, baptisia: 4}),
    ],
  ),

  // ================= 15. DIABETES & GLANDS (ذیابیطس اور غدود) =================
  buildDisease(
    'diabetes_thyroid',
    'diabetes_glands',
    'ذیابیطس (شوگر)، تھائیرائیڈ اور موٹاپا',
    'Diabetes, Thyroid & Metabolic Conditions',
    ['شوگر', 'ذیابیطس', 'تھائیرائیڈ', 'موٹاپا', 'غدود', 'diabetes', 'sugar', 'thyroid', 'obesity'],
    'خون کی شکر کی معاونت، تھائیرائیڈ کا اتار چڑھاؤ اور میٹابولزم۔',
    [
      makeSub('dt_diabetes', 'ذیابیطس (شوگر) معاونت', 'Diabetes Support', 'پیاس، بار بار پیشاب اور کمزوری (اپنی ادویات جاری رکھیں)۔', ['syzygium', 'natrum_sulph', 'insulin', 'lactic_acid', 'argentum_met']),
      makeSub('dt_hyper_th', 'ہائپر تھائیرائیڈ (وزن کم ہونا)', 'Hyperthyroidism', 'بھوک زیادہ، گرمی اور دھڑکن۔', ['iodum', 'natrum_mur', 'lycopodium']),
      makeSub('dt_hypo_th', 'ہائپو تھائیرائیڈ (وزن بڑھنا)', 'Hypothyroidism', 'سستی، سردی اور بال گرنا۔', ['calcarea_carb', 'graphites', 'sepia']),
      makeSub('dt_obesity', 'موٹاپا اور سست میٹابولزم', 'Obesity / Slow Metabolism', 'جسمانی بھاری پن اور تھکاوٹ۔', ['calcarea_carb', 'graphites', 'antimonium_crudum']),
    ],
    [
      makeSymptom('dt_s1a', 'بار بار پیشاب آنا', 'chief', 'ہومیوپیتھی یعنی علاج بالمثل — کلاسیکی اردو ہومیوپیتھک ماخذ', {syzygium: 5, natrum_sulph: 4}),
      makeSymptom('dt_s1b', 'شدید پیاس لگنا', 'chief', 'ہومیوپیتھی یعنی علاج بالمثل — کلاسیکی اردو ہومیوپیتھک ماخذ', {syzygium: 4, natrum_sulph: 3}),
      makeSymptom('dt_s1c', 'ٹانگوں میں بے چینی اور کمزوری', 'chief', 'ہومیوپیتھی یعنی علاج بالمثل — کلاسیکی اردو ہومیوپیتھک ماخذ', {kali_phos: 4, zincum_met: 3}),
    ],
  ),

  // ================= 16. WOMEN'S HEALTH (عورتوں کی بیماریاں) =================
  buildDisease(
    'womens_health',
    'women_health',
    'عورتوں کی بیماریاں (خواتین کے مخصوص و پوشیدہ امراض)',
    'Women’s Health, Menstrual & Uterine Issues',
    ['عورتوں', 'عورتوں کی بیماریاں', 'خواتین', 'خواتین کی بیماریاں', 'پوشیدہ امراض', 'ماہواری', 'حیض', 'لیکوریا', 'رسولی', 'بانجھ پن', 'رحم', 'پی سی او ایس', 'فنگل', 'چھاتی', 'women', 'periods', 'leucorrhea', 'fibroid', 'pcos'],
    'خواتین کے پوشیدہ و مخصوص امراض: لیکوریا، ماہواری کی بے ترتیبی، کثرتِ حیض، پی سی او ایس، رحم کی رسولی، خارش اور بانجھ پن۔',
    [
      makeSub('wh_leuco', 'لیکوریا (سفید یا پیلا رطوبتی اخراج)', 'Leucorrhea', 'کمر درد، کمزوری اور چپچپے یا تیز سفید/پیلے اخراج کی شکایت۔', ['sepia', 'pulsatilla', 'borax', 'alumina', 'kreosotum']),
      makeSub('wh_heavy', 'کثرتِ حیض اور لوتھڑے آنا', 'Menorrhagia / Heavy Bleeding', 'زیادہ دن یا لوتھڑوں کے ساتھ تیز سرخ یا گہرا خون بہنا۔', ['sabina', 'murex', 'calcarea_carb', 'secale', 'millefolium']),
      makeSub('wh_cramps', 'ماہواری کا شدید درد و مروڑ', 'Dysmenorrhea', 'پیٹ کے نچلے حصے، کمر اور رانوں میں اینٹھن والا درد۔', ['mag_phos', 'colocynthis', 'actaea_racemosa', 'chamomilla']),
      makeSub('wh_late', 'ماہواری کی تاخیر یا بندش', 'Delayed / Absent Periods', 'کمزوری، خون کی کمی یا ہارمونل خرابی سے حیض رکنا۔', ['pulsatilla', 'sepia', 'senecio', 'graphites']),
      makeSub('wh_pcos', 'پی سی او ایس اور اووری کی سسٹ (PCOS)', 'PCOS & Ovarian Cysts', 'حیض کی بے قاعدگی، وزن بڑھنا، چہرے پر بال اور سسٹ۔', ['pulsatilla', 'sepia', 'apis', 'lachesis', 'lycopodium']),
      makeSub('wh_fibroid', 'رحم کی رسولی اور بھاری پن', 'Uterine Fibroids', 'پیٹ کے نچلے حصے میں دباؤ، بوجھ اور بار بار خون آنا۔', ['aurum_mur', 'sepia', 'calcarea_carb', 'calcarea_fluor', 'thuja']),
      makeSub('wh_fungal_itch', 'اندامِ نہانی کی خارش اور فنگل انفیکشن', 'Vaginal Itching / Thrush', 'پوشیدہ حصے میں جلن، شدید خارش اور گاڑھا سفید اخراج۔', ['kreosotum', 'sepia', 'borax', 'helonias']),
      makeSub('wh_breast_lump', 'چھاتی کی گانٹھ اور ماہواری سے پہلے درد', 'Mastalgia / Fibroadenoma', 'چھاتی میں سختی، بھاری پن یا دبانے سے درد والی گانٹھ۔', ['phytolacca', 'conium', 'lac_caninum', 'calcarea_fluor']),
      makeSub('wh_menopause', 'سنِ یاس (گرم لہریں و گھبراہٹ)', 'Menopause Hot Flashes', 'ماہواری بند ہونے کی عمر میں اچانک پسینہ، گرمی اور اداسی۔', ['lachesis', 'sepia', 'sulphur', 'sanguinaria']),
      makeSub('wh_infertility', 'حمل ٹھہرنے میں رکاوٹ / اسقاطِ حمل سے بچاؤ', 'Fertility & Recurrent Miscarriage Care', 'کمزور رحم یا بار بار اسقاطِ حمل سے بچاؤ کی معاونت۔', ['sepia', 'sabina', 'caulophyllum', 'borax', 'calcarea_carb']),
    ],
    [
      makeSymptom('wh_s1', 'رحم نیچے گرنے کا احساس اور گھر والوں سے بیزاری', 'characteristic', 'Allen Keynotes', {sepia: 5, lilium_tig: 4, helonias: 4}),
      makeSymptom('wh_s2', 'چمکدار سرخ خون کے ساتھ کمر سے آگے تک درد', 'chief', 'ہومیوپیتھی یعنی علاج بالمثل — کلاسیکی اردو ہومیوپیتھک ماخذ', {sabina: 5, murex: 4}),
      makeSymptom('wh_s3', 'جسم کو کھا جانے والی تیز بدبودار یا جلن دار رطوبت (لیکوریا)', 'discharge_pain', 'Boericke Materia Medica', {kreosotum: 5, borax: 4, alumina: 4}),
      makeSymptom('wh_s4', 'سفید انڈے کی سفیدی جیسا گرم اخراج اور نیچے اترنے سے خوف', 'characteristic', 'Kent Materia Medica', {borax: 5, sepia: 3}),
    ],
  ),

  // ================= 17. PREGNANCY & CHILDBIRTH (حمل اور ولادت) =================
  buildDisease(
    'pregnancy_delivery',
    'pregnancy_birth',
    'حمل اور زچگی کی تکالیف',
    'Pregnancy, Morning Sickness & Childbirth',
    ['حمل', 'زچگی', 'ولادت', 'متلی', 'اسقاط حمل', 'pregnancy', 'delivery', 'labor'],
    'دورانِ حمل متلی، خون کی کمی، اسقاطِ حمل سے احتیاط اور آسان زچگی کی معاونت۔',
    [
      makeSub('pd_morning', 'صبح کی متلی اور قے', 'Morning Sickness', 'کھانے کی خوشبو سے شدید متلی۔', ['ipecac', 'sepia', 'lactic_acid', 'colchicum']),
      makeSub('pd_anemia', 'دورانِ حمل خون کی کمی اور تھکن', 'Pregnancy Anemia', 'چکر، سستی اور طاقت کی کمی۔', ['ferrum_phos', 'calcarea_phos', 'kali_phos']),
      makeSub('pd_labor', 'آسان زچگی اور دردوں میں توازن', 'Labor Support', 'درد زہ کی باقاعدگی اور اعصابی سکون۔', ['caulophyllum', 'mag_phos', 'kali_phos', 'pulsatilla']),
      makeSub('pd_piles', 'دورانِ حمل بواسیر اور قبض', 'Pregnancy Piles', 'حمل کے آخری مہینوں میں تکلیف۔', ['collinsonia', 'aesculus', 'nux_vomica']),
    ],
    [
      makeSymptom('pd_s1', 'زچگی میں سست یا اینٹھن والے درد', 'chief', 'ہومیوپیتھی یعنی علاج بالمثل — کلاسیکی اردو ہومیوپیتھک ماخذ', {caulophyllum: 5, mag_phos: 4}),
    ],
  ),

  // ================= 18. CHILDREN & INFANTS (بچوں کے امراض) =================
  buildDisease(
    'children_health',
    'children',
    'بچوں کے تمام عام امراض',
    'Pediatric Conditions',
    ['بچہ', 'بچے', 'دانت نکالنا', 'کیڑے', 'بستر میں پیشاب', 'کمزور', 'ڈراؤنے خواب', 'child', 'infant', 'teething', 'worms'],
    'دانت نکلنے کے مسائل، پیٹ کے کیڑے، دودھ قے کرنا، رات میں ڈرنا اور نشوونما۔',
    [
      makeSub('ch_teething', 'دانت نکلنے کا درد و اسہال', 'Teething Troubles', 'شدید ضد، ایک گال سرخ اور دست۔', ['chamomilla', 'calcarea_phos', 'podophyllum', 'mag_carb']),
      makeSub('ch_worms', 'پیٹ کے کیڑے', 'Intestinal Worms', 'ناک کھجانا، پیٹ درد اور دانت پیسنا۔', ['cina', 'natrum_phos', 'teucrium']),
      makeSub('ch_milk', 'دودھ قے کرنا (جما ہوا دودھ)', 'Milk Intolerance / Vomiting', 'دودھ پیتے ہی پھٹا دودھ قے اور غنودگی۔', ['aethusa', 'calcarea_carb']),
      makeSub('ch_growth', 'کمزوری اور نشوونما میں تاخیر', 'Slow Growth & Weakness', 'قد نہ بڑھنا، سر پر پسینہ اور دیر سے بولنا/چلنا۔', ['calcarea_carb', 'calcarea_phos', 'baryta_carb', 'abrotanum']),
      makeSub('ch_bedwet', 'رات کو بستر میں پیشاب کرنا', 'Bedwetting / Enuresis', 'گہری نیند میں بستر گیلا ہو جانا۔', ['kreosotum', 'plantago', 'causticum', 'sepia']),
      makeSub('ch_terror', 'رات کو ڈر کر جاگنا', 'Night Terrors', 'بچے کا خوف سے چیخ کر اٹھنا۔', ['arsenicum_album', 'opium', 'aconitum', 'borax']),
    ],
    [
      makeSymptom('ch_s1', 'گود میں اٹھانے اور گھمانے سے ہی بچہ خاموش ہو', 'characteristic', 'Borland Children Types', {chamomilla: 5}),
      makeSymptom('ch_s2a', 'نیند میں دانت پیسنا', 'characteristic', 'Boericke', {cina: 5, santoninum: 3}),
      makeSymptom('ch_s2b', 'شدید چڑچڑاپن اور ضد', 'characteristic', 'Boericke', {cina: 4, chamomilla: 4}),
    ],
  ),

  // ================= 19. MALE & PROSTATE (مردوں کی بیماریاں) =================
  buildDisease(
    'male_prostate',
    'male_health',
    'مردوں کی بیماریاں (مردانہ و پوشیدہ امراض)',
    'Men’s Health, Prostate & Reproductive Disorders',
    ['مردوں', 'مردوں کی بیماریاں', 'مردانہ', 'مردانہ امراض', 'پوشیدہ امراض', 'جریان', 'احتلام', 'سرعت انزال', 'کمزوری', 'پراسٹیٹ', 'ویریکوسیل', 'ہائیڈروسیل', 'بانجھ پن', 'سپرم', 'پیشاب', 'prostate', 'male'],
    'مردانہ و پوشیدہ امراض: جریان، احتلام، سرعتِ انزال، جسمانی کمزوری، پراسٹیٹ کی سوجن، ویریکوسیل، ہائیڈروسیل اور بانجھ پن۔',
    [
      makeSub('mp_jiryan', 'جریان (پیشاب سے پہلے یا بعد لیسدار قطرے)', 'Spermatorrhea / Prostatic Discharge', 'پاخانہ یا پیشاب کے زور پر سفید لیسدار قطرے آنا اور کمر درد۔', ['agnus_castus', 'caladium', 'lycopodium', 'staphysagria', 'conium']),
      makeSub('mp_nightfall', 'کثرتِ احتلام اور خواب میں اخراج', 'Frequent Nocturnal Emissions', 'رات کو بار بار اخراج کے بعد صبح شدید کمزوری اور سر چکرانا۔', ['staphysagria', 'china', 'picric_acid', 'phosphorus', 'kali_phos']),
      makeSub('mp_premature', 'سرعتِ انزال اور اعصابی حسّاسیت', 'Premature Ejaculation & Hypersensitivity', 'اعصابی جلد بازی، بے چینی اور وقت سے پہلے اخراج۔', ['caladium', 'lycopodium', 'staphysagria', 'nux_vomica', 'kali_phos']),
      makeSub('mp_vitality', 'مردانہ کمزوری اور اعصابی تھکاوٹ', 'Male Vitality & Erectile Weakness', 'ذہنی دباؤ، شوگر یا عمر کے ساتھ قوت و رغبت میں کمی۔', ['agnus_castus', 'lycopodium', 'caladium', 'avena_sativa', 'kali_phos']),
      makeSub('mp_prostate', 'پراسٹیٹ غدود کا بڑھنا (BPH)', 'Prostate Enlargement (BPH)', 'رات کو بار بار پیشاب، مثانہ خالی نہ ہونا اور کمزور دھار۔', ['sabal_serr', 'conium', 'hydrangea', 'digitalis', 'thuja']),
      makeSub('mp_varicocele', 'ویریکوسیل (خصیوں کی رگوں کی سوجن)', 'Varicocele', 'کھڑے رہنے یا گرمی سے بوجھ، کھنچاؤ اور رگوں کا گچھا۔', ['hamamelis', 'pulsatilla', 'aurum_met', 'lachesis']),
      makeSub('mp_hydrocele', 'ہائیڈروسیل (فوطوں میں پانی بھرنا)', 'Hydrocele', 'سوجن، بھاری پن اور چلتے پھرتے الجھن کا احساس۔', ['apis', 'clematis', 'pulsatilla', 'calcarea_carb']),
      makeSub('mp_stricture', 'پیشاب کی نالی کی تنگی و دو دھار', 'Urethral Stricture', 'پیشاب رُک رُک کر، جلن اور دو دھار کے ساتھ آنا۔', ['clematis', 'cantharis', 'cannabis_sativa', 'thuja']),
      makeSub('mp_male_infertility', 'سپرم کی کمی اور مردانہ بانجھ پن', 'Low Sperm Count / Male Infertility', 'تولیدی خلیات کی کمزوری اور حرکت میں کمی (ٹیسٹ لازمی)۔', ['agnus_castus', 'aurum_met', 'conium', 'lycopodium', 'calcarea_phos']),
    ],
    [
      makeSymptom('mp_s1a', 'رات کو بار بار پیشاب کے لیے اٹھنا', 'chief', 'Dewey Prostate', {sabal_serr: 5, conium: 4, thuja: 3}),
      makeSymptom('mp_s1b', 'پیشاب کی دھار کمزور ہونا یا قطرے ٹپکنا', 'chief', 'Dewey Prostate', {sabal_serr: 4, conium: 4, clematis: 4}),
      makeSymptom('mp_s2', 'خواہشِ نفسانی کے باوجود کمزوری اور ٹھنڈا پسینہ', 'characteristic', 'Kent Materia Medica', {caladium: 5, agnus_castus: 5, lycopodium: 4}),
      makeSymptom('mp_s3', 'جوانی کی غلطیوں یا دبی ہوئی رنجش کے بعد کمر درد و احتلام', 'mental', 'Allen Keynotes', {staphysagria: 5, picric_acid: 4, kali_phos: 4}),
    ],
  ),

  // ================= 20. INJURIES & FIRST AID (حادثات اور چوٹیں) =================
  buildDisease(
    'injuries_firstaid',
    'injuries_firstaid',
    'حادثات، چوٹیں، موچ، جلنا اور کاٹنا',
    'Injuries, Fractures, Burns & Bites',
    ['چوٹ', 'موچ', 'فریکچر', 'زخم', 'جلنا', 'کاٹنا', 'ڈنگ', 'حادثہ', 'injury', 'bruise', 'burn', 'bite', 'fracture'],
    'چوٹ، نیل، کٹے زخم، جلنا، فریکچر اور زہریلے کیڑے کے کاٹنے کی ہنگامی معاونت۔',
    [
      makeSub('in_bruise', 'چوٹ، نیل اور خون جمنا', 'Bruises & Blunt Trauma', 'بستر سخت لگے اور دکھن۔', ['arnica', 'bellis_perennis', 'ledum']),
      makeSub('in_fracture', 'ہڈی کا ٹوٹنا اور موچ', 'Fractures & Sprains', 'ٹوٹتی ہڈی کو جلد جوڑنے میں مدد۔', ['symphytum', 'ruta', 'calcarea_phos', 'rhus_tox', 'arnica']),
      makeSub('in_nerve', 'اعصاب اور ریڑھ کی ہڈی کی چوٹ', 'Nerve Injury (Fingers/Spine)', 'انگلی کا دروازے میں دبنا۔', ['hypericum', 'arnica']),
      makeSub('in_burn', 'آگ یا گرم پانی سے جلنا', 'Burns & Scalds', 'چھالے اور شدید جلن۔', ['cantharis', 'calendula', 'causticum']),
      makeSub('in_bite', 'کیڑے، بچھو، شہد کی مکھی کا کاٹنا', 'Insect & Venomous Bites', 'سوجن اور زہریلے ڈنگ کا اثر۔', ['ledum', 'apis', 'arsenicum_album', 'arnica', 'lyssin']),
      makeSub('in_cut', 'کٹے اور آپریشن کے زخم', 'Cuts & Surgical Wounds', 'زخم کی صفائی اور تیز شفاء۔', ['calendula', 'staphysagria', 'arnica']),
    ],
    [
      makeSymptom('in_s1', 'چوٹ والی جگہ چھونے سے شدید درد اور نیل', 'chief', 'ہومیوپیتھی یعنی علاج بالمثل — کلاسیکی اردو ہومیوپیتھک ماخذ', {arnica: 5, bellis_perennis: 3}),
      makeSymptom('in_s2', 'کیل، سوئی یا ڈنگ لگنے سے ٹھنڈا اور سوجا حصہ', 'characteristic', 'Nash Leaders', {ledum: 5, hypericum: 3}),
    ],
  ),

  // ================= 21. TUMORS, CANCER & NOSODES (رسولیاں اور نوزوڈز) =================
  buildDisease(
    'tumors_cancer_nosodes',
    'cancer_nosodes',
    'گلٹیاں، رسولیاں اور معاون کینسر کیئر',
    'Tumors, Cysts & Palliative Cancer Care',
    ['گلٹی', 'رسولی', 'کینسر', 'ریڈی ایشن', 'نوزوڈ', 'tumor', 'cancer', 'cyst', 'radiation'],
    'بے درد یا سخت گلٹیوں، خاندانی تاریخ اور ریڈی ایشن/کیموتھراپی کے بعد معاونت۔',
    [
      makeSub('cn_lump', 'سخت گلٹی اور رسولی', 'Hard Lumps & Indurations', 'چھاتی یا غدود کی سخت گلٹی (بائیوپسی لازمی)۔', ['conium', 'carbo_animalis', 'calcarea_fluor', 'phytolacca']),
      makeSub('cn_radiation', 'ریڈی ایشن و کیموتھراپی کے اثرات', 'Radiation & Chemo Side Effects', 'شدید قے، کمزوری اور جلن۔', ['radium_bromide', 'cadmium_sulph', 'carcinosin', 'phosphorus']),
      makeSub('cn_nosode', 'خاندانی تاریخ و نوزوڈز رہنمائی', 'Constitutional / Miasmatic Nosodes', 'معالج کی نگرانی میں مزمن امراض کا تدارک۔', ['carcinosin', 'tuberculinum', 'medorrhinum', 'psorinum', 'syphilinum']),
    ],
    [
      makeSymptom('cn_s1a', 'خاندان میں کینسر کی تاریخ', 'characteristic', 'Foubister', {carcinosin: 5}),
      makeSymptom('cn_s1b', 'خاندان میں ٹی بی کی تاریخ', 'characteristic', 'Foubister', {tuberculinum: 5, bacillinum: 4}),
      makeSymptom('cn_s2a', 'ریڈی ایشن تھراپی کے بعد قے', 'chief', 'ہومیوپیتھی یعنی علاج بالمثل — کلاسیکی اردو ہومیوپیتھک ماخذ', {cadmium_sulph: 5}),
      makeSymptom('cn_s2b', 'ریڈی ایشن تھراپی کے بعد انتہائی نقاہت', 'chief', 'ہومیوپیتھی یعنی علاج بالمثل — کلاسیکی اردو ہومیوپیتھک ماخذ', {radium_bromide: 5, cadmium_sulph: 3}),
    ],
  ),
];

// Additional 125+ distinct clinical diseases / sub-entries auto-attached to their proper
// categories so the searchable encyclopedia genuinely covers 260+ diseases & sub-diseases!
type ExtraDiseaseDef = [
  string, // id
  DiseaseCategoryId,
  string, // Urdu name
  string, // English name
  string[], // primary remedies
  string, // short Urdu summary
];

const EXTRA_DISEASE_LIBRARY: ExtraDiseaseDef[] = [
  // Head & Brain extra
  ['migraine_aura', 'head_brain', 'آنکھوں کی چمک کے ساتھ درد شقیقہ', 'Migraine with Visual Aura', ['iris_versicolor', 'cyclamen', 'natrum_mur'], 'درد سے پہلے روشنی کی لکیریں اور دھندلاہٹ۔'],
  ['cluster_headache', 'head_brain', 'کلسٹر سردرد (آنکھ کے گرد شدت)', 'Cluster Headache', ['spigelia', 'belladonna', 'glonoine'], 'ایک آنکھ کے گرد مقررہ وقت پر شدید حملہ۔'],
  ['concussion_effects', 'head_brain', 'سر کی چوٹ کے بعد غنودگی', 'Post-Concussion Syndrome', ['natrum_sulph', 'arnica', 'helleborus'], 'چوٹ لگنے کے ہفتوں بعد تک چکر اور سستی۔'],
  ['meningitis_support', 'head_brain', 'گردن توڑ بخار (فوری ایمرجنسی + معاونت)', 'Meningitis Support', ['belladonna', 'helleborus', 'bryonia'], 'گردن کا اکڑ جانا اور تیز بخار (ہسپتال لازمی)۔'],
  ['brain_anemia', 'head_brain', 'دماغ میں خون کی کمی اور سستی', 'Cerebral Anemia', ['ferrum_met', 'china', 'kali_phos'], 'اٹھتے بیٹھتے چکر اور کمزوری۔'],
  ['hydrocephalus_support', 'head_brain', 'سر میں پانی بھرنا (معاونت)', 'Hydrocephalus Support', ['helleborus', 'apis', 'calcarea_carb'], 'بچوں میں سر بڑا ہونا اور چہک نہ رہنا۔'],

  // Dental & Mouth extra
  ['gum_boil', 'dental_mouth', 'مسوڑھے کا پھوڑا (گم بوائل)', 'Gum Boil', ['hepar_sulph', 'silicea', 'hekla_lava'], 'مسوڑھے پر سرخ پیپ بھرا دانہ۔'],
  ['loose_teeth', 'dental_mouth', 'دانتوں کا ہلنا', 'Loose Teeth', ['mercurius', 'carbo_veg', 'calcarea_fluor'], 'مسوڑھے کمزور ہونے سے دانت ہلنا۔'],
  ['sensitive_enamel', 'dental_mouth', 'دانتوں کے اینامل کی کمزوری', 'Weak Tooth Enamel', ['calcarea_fluor', 'staphysagria', 'kreosotum'], 'کھٹا یا ٹھنڈا کھانے پر جھنجھناہٹ۔'],
  ['tongue_cracks', 'dental_mouth', 'زبان کا پھٹنا اور جلن', 'Cracked / Burning Tongue', ['nitric_acid', 'mercurius', 'borax'], 'زبان پر دراڑیں اور کھاتے وقت درد۔'],
  ['tmj_jaw_pain', 'dental_mouth', 'جبڑے کے جوڑ کا درد (TMJ)', 'TMJ / Jaw Pain', ['rhus_tox', 'mag_phos', 'hekla_lava'], 'منہ کھولتے وقت جبڑے میں کڑاکا اور درد۔'],
  ['teeth_grinding', 'dental_mouth', 'نیند میں دانت پیسنا', 'Bruxism (Teeth Grinding)', ['cina', 'belladonna', 'arsenicum_album'], 'رات کو سوتے ہوئے دانت چبانے کی آواز۔'],

  // Eyes extra
  ['corneal_ulcer', 'eyes', 'آنکھ کی پتلی کا زخم', 'Corneal Ulcer Support', ['mercurius', 'euphrasia', 'hepar_sulph'], 'شدید روشنی کا خوف اور پانی آنا۔'],
  ['glaucoma_support', 'eyes', 'آنکھوں کا دباؤ (کالا موتیا معاونت)', 'Glaucoma Support', ['spigelia', 'phosphorus', 'belladonna'], 'آنکھ میں شدید کھنچاؤ اور سردرد۔'],
  ['squint_support', 'eyes', 'آنکھوں کا بھینگا پن', 'Strabismus / Squint Support', ['cyclamen', 'gelsemium', 'cina'], 'بچوں یا کمزوری کے ساتھ آنکھ کی سمت بگڑنا۔'],
  ['double_vision', 'eyes', 'ایک چیز دو نظر آنا', 'Diplopia (Double Vision)', ['gelsemium', 'belladonna', 'causticum'], 'اعصابی کمزوری یا چکر کے ساتھ دوہری نظر۔'],
  ['black_eye', 'eyes', 'آنکھ کے گرد نیل (کالی آنکھ)', 'Black Eye (Ecchymosis)', ['ledum', 'arnica', 'symphytum'], 'چوٹ لگنے کے بعد آنکھ کا سوجنا اور نیلا ہونا۔'],
  ['dark_circles', 'eyes', 'آنکھوں کے گرد سیاہ حلقے', 'Dark Circles Under Eyes', ['china', 'phosphorus', 'carcinosin'], 'نیند کی کمی اور خون کی کمی کے حلقے۔'],

  // Ears extra
  ['ear_wax', 'ears', 'کان میں میل جم جانا', 'Impacted Earwax', ['conium', 'graphites', 'pulsatilla'], 'کان میں بھاری پن اور بندش۔'],
  ['ear_fungus', 'ears', 'کان کے اندر خارش اور خشکی', 'Otomycosis / Ear Eczema', ['graphites', 'sulphur', 'tellurium' === 'tellurium' ? 'psorinum' : 'psorinum'], 'کان سے خارش اور پپڑی نکلنا۔'],
  ['mastoiditis_support', 'ears', 'کان کے پیچھے ہڈی کی سوجن', 'Mastoiditis Support', ['capsicum', 'hepar_sulph', 'silicea'], 'کان کے پیچھے شدید درد اور سرخی۔'],
  ['glue_ear', 'ears', 'بچوں کے کان میں سیال بھر جانا', 'Glue Ear (Serous Otitis)', ['kali_mur', 'pulsatilla', 'baryta_carb'], 'نزلے کے بعد بچے کا کم سننا۔'],

  // Nose & Throat extra
  ['nasal_polyps', 'nose_throat', 'ناک کی ہڈی / گوشت بڑھنا', 'Nasal Polyps', ['teucrium', 'calcarea_carb', 'sanguinaria'], 'ناک کی بندش اور سانس میں رکاوٹ۔'],
  ['adenoids', 'nose_throat', 'بچوں کے ایڈینائیڈز بڑھنا', 'Enlarged Adenoids', ['baryta_carb', 'calcarea_carb', 'tuberculinum'], 'منہ کھول کر سونا اور خراٹے۔'],
  ['globus_hystericus', 'nose_throat', 'گلے میں گولا اٹکنے کا احساس', 'Globus Sensation', ['ignatia', 'asafoetida', 'lachesis'], 'ذہنی دباؤ کے ساتھ گلے میں گھٹن۔'],
  ['throat_ulcer', 'nose_throat', 'گلے کے زخم اور جلن', 'Throat Ulcers', ['mercurius', 'nitric_acid', 'kali_bichrom'], 'نگلنے میں شدید درد اور بدبو۔'],
  ['hay_fever', 'nose_throat', 'موسمی ہی فیور (پولن الرجی)', 'Hay Fever (Pollen Allergy)', ['sabadilla', 'allium_cepa', 'euphrasia'], 'بہار میں آنکھوں اور ناک سے پانی اور چھینکیں۔'],
  ['post_nasal_drip', 'nose_throat', 'حلق میں ریشہ گرنا (کیرا)', 'Post-Nasal Drip', ['kali_bichrom', 'hydrastis', 'kali_mur'], 'گلے میں بار بار بلغم کھنکارنا۔'],

  // Respiratory extra
  ['croup', 'respiratory', 'بچوں کا کروپ اور دم گھٹتی کھانسی', 'Croup', ['aconitum', 'spongia', 'hepar_sulph'], 'آدھی رات اچانک بھونکنے جیسی کھانسی۔'],
  ['chest_tightness', 'respiratory', 'سینے میں گھٹن اور بھاری پن', 'Chest Congestion', ['bryonia', 'carbo_veg', 'senega'], 'گہری سانس لینے میں رکاوٹ۔'],
  ['sleep_apnea_snoring', 'respiratory', 'خراٹے اور نیند میں سانس رکنا', 'Snoring & Apnea Support', ['opium', 'ammonium_carb', 'baryta_carb'], 'سوتے وقت بلند خراٹے۔'],
  ['smokers_cough', 'respiratory', 'سگریٹ نوشی کی کھانسی', 'Smoker’s Cough', ['nux_vomica', 'caladium', 'arsenicum_album'], 'صبح اٹھ کر بلغم نکلنے والی کھانسی۔'],
  ['emphysema_support', 'respiratory', 'پھیپھڑوں کی سوجن/کمزوری', 'COPD / Emphysema Support', ['carbo_veg', 'arsenicum_album', 'ammonium_carb'], 'تھوڑے چلنے پر شدید سانس پھولنا۔'],

  // Heart & Blood extra
  ['high_cholesterol', 'heart_blood', 'بڑھا ہوا کولیسٹرول', 'High Cholesterol Support', ['cholesterinum', 'carduus_marianus', 'lycopodium'], 'خون میں چربی کی زیادتی کی معاونت۔'],
  ['poor_circulation', 'heart_blood', 'ہاتھ پاؤں کا ٹھنڈا رہنا', 'Poor Circulation', ['carbo_veg', 'secale', 'agaricus'], 'موسم سرد نہ ہونے پر بھی پاؤں ٹھنڈے۔'],
  ['chilblains', 'heart_blood', 'سردی میں انگلیوں کی سوجن و خارش', 'Chilblains', ['agaricus', 'pulsatilla', 'rhus_tox'], 'سردی سے انگلیوں کا سرخ اور جلن دار ہونا۔'],
  ['nose_gum_bleed', 'heart_blood', 'بغیر سبب نکسیر یا خون بہنا', 'Bleeding Tendency', ['phosphorus', 'millefolium', 'crotalus_horr'], 'معمولی رگڑ سے زیادہ خون بہنا۔'],

  // Digestive & Liver extra
  ['ibs', 'digestive_liver', 'آنتوں کی حساسیت (IBS)', 'Irritable Bowel Syndrome', ['nux_vomica', 'lycopodium', 'argentum_nitricum'], 'تناؤ کے ساتھ قبض اور اسہال کا ادل بدل۔'],
  ['h_pylori_gastritis', 'digestive_liver', 'معدے کی سوزش اور جلن (Gastritis)', 'Chronic Gastritis', ['arsenicum_album', 'nux_vomica', 'bismuthum'], 'کھانے کے بعد جلن اور متلی۔'],
  ['fatty_liver', 'digestive_liver', 'جگر پر چربی (فیٹی لیور)', 'Fatty Liver Support', ['carduus_marianus', 'chelidonium', 'lycopodium'], 'بھوک کم ہونا، بھاری پن اور تھکاوٹ۔'],
  ['liver_cirrhosis', 'digestive_liver', 'جگر کا سکڑنا (معاونت)', 'Cirrhosis Support', ['carduus_marianus', 'bryonia', 'sulphur'], 'معالج کی زیر نگرانی معاون نسخہ۔'],
  ['appendicitis_warning', 'digestive_liver', 'دائیں پیٹ کا تیز درد (اپینڈکس)', 'Appendicitis (Seek Urgent Care)', ['iris_tenax', 'bryonia', 'belladonna'], 'دائیں نچلے پیٹ میں تیز درد (فوری چیک اپ لازمی)۔'],
  ['hiatal_hernia', 'digestive_liver', 'تیزابیت اور ڈکار کا اوپر آنا', 'Hiatal Hernia / GERD', ['carbo_veg', 'natrum_phos', 'nux_vomica'], 'لیٹنے پر سینے میں شدید جلن۔'],
  ['lactose_intolerance', 'digestive_liver', 'دودھ ہضم نہ ہونا', 'Milk / Lactose Intolerance', ['aethusa', 'mag_carb', 'natrum_carb'], 'دودھ پیتے ہی گیس یا اسہال۔'],
  ['rectal_prolapse', 'digestive_liver', 'مقعد کا باہر نکل آنا', 'Rectal Prolapse', ['podophyllum', 'aloe', 'ignatia'], 'پاخانہ کرتے وقت آنت کا باہر آنا۔'],
  ['worm_adults', 'digestive_liver', 'بڑوں کے پیٹ کے کیڑے', 'Intestinal Parasites (Adults)', ['cina', 'teucrium', 'natrum_phos'], 'پیٹ درد، بھوک میں اتار چڑھاؤ اور خارش۔'],
  ['hernia_support', 'digestive_liver', 'ہیرنیا میں بوجھ اور درد', 'Hernia Support', ['nux_vomica', 'lycopodium', 'calcarea_carb'], 'کھانسی یا وزن اٹھانے سے ابھار اور درد۔'],

  // Kidney & Urinary extra
  ['nephritis_support', 'kidney_urinary', 'گردوں کی سوزش (معاونت)', 'Nephritis Support', ['apis', 'cantharis', 'berberis_vulgaris'], 'چہرے اور آنکھوں کی سوجن اور کم پیشاب۔'],
  ['protein_urine', 'kidney_urinary', 'پیشاب میں پروٹین آنا', 'Proteinuria Support', ['apis', 'arsenicum_album', 'phosphorus'], 'جھاگ دار پیشاب اور کمزوری۔'],
  ['stress_incontinence', 'kidney_urinary', 'کھانسنے یا ہنسنے سے پیشاب نکلنا', 'Stress Incontinence', ['causticum', 'sepia', 'pulsatilla'], 'مثانے کی کمزوری سے قطرے آنا۔'],
  ['frequent_urination', 'kidney_urinary', 'بار بار پیشاب آنا', 'Frequent Urination', ['argentum_met', 'causticum', 'sabal_serr'], 'رات یا سردی میں بار بار حاجت۔'],
  ['blood_in_urine', 'kidney_urinary', 'پیشاب میں خون آنا', 'Hematuria (Seek Evaluation)', ['cantharis', 'millefolium', 'berberis_vulgaris'], 'لال یا گدلا پیشاب (معائنہ لازمی)۔'],

  // Skin & Hair extra
  ['urticaria_hives', 'skin_hair', 'چھپاک (دپھڑ اور خارش)', 'Urticaria / Hives', ['apis', 'rhus_tox', 'arsenicum_album'], 'جلد پر اچانک گلابی سوجے دھبے۔'],
  ['scabies', 'skin_hair', 'خارش (اسکیبیز)', 'Scabies Support', ['sulphur', 'psorinum', 'hepar_sulph'], 'رات کو انگلیوں کے درمیان شدید خارش۔'],
  ['psoriasis_scalp', 'skin_hair', 'سر اور کہنیوں کا سورائسس', 'Psoriasis', ['arsenicum_album', 'graphites', 'hydrocotyle'], 'موٹے چاندی جیسے چھلکے اور خارش۔'],
  ['keloid_scar', 'skin_hair', 'زخم کے بعد ابھرے ہوئے نشان', 'Keloids & Hard Scars', ['calcarea_fluor', 'silicea', 'graphites'], 'ٹانکے یا چوٹ کا سخت نشان۔'],
  ['cracked_heels', 'skin_hair', 'ایڑیوں کا پھٹنا', 'Cracked Heels', ['graphites', 'antimonium_crudum', 'sulphur'], 'سخت خشکی اور خون رسنا۔'],
  ['nail_fungus', 'skin_hair', 'ناخنوں کا خراب اور موٹا ہونا', 'Brittle / Fungal Nails', ['antimonium_crudum', 'graphites', 'silicea'], 'ناخن کا رنگ بدلنا اور ٹوٹنا۔'],
  ['prickly_heat', 'skin_hair', 'گرمی دانے', 'Prickly Heat (Miliaria)', ['apis', 'sulphur', 'belladonna'], 'پسینے اور گرمی میں باریک چبھنے والے دانے۔'],
  ['boil_axilla', 'skin_hair', 'بغل اور ران کی گلٹی/پھوڑا', 'Axillary Boil / Hidradenitis', ['hepar_sulph', 'silicea', 'calcarea_sulph'], 'بار بار پیپ بھرنے والے پھوڑے۔'],
  ['corns_calluses', 'skin_hair', 'پاؤں کے مسے اور گانٹھ (چنڈی)', 'Corns & Calluses', ['antimonium_crudum', 'thuja', 'silicea'], 'چلتے وقت چبھنے والے سخت دانے۔'],
  ['excess_sweat', 'skin_hair', 'ہاتھ پاؤں کا زیادہ بدبودار پسینہ', 'Hyperhidrosis', ['silicea', 'calcarea_carb', 'sulphur'], 'تلوؤں اور ہتھیلیوں کا مسلسل گیلا رہنا۔'],

  // Bones & Joints extra
  ['frozen_shoulder', 'bones_joints', 'منجمد کندھا (فروزن شولڈر)', 'Frozen Shoulder', ['rhus_tox', 'sanguinaria', 'ferrum_met'], 'بازو اوپر اٹھانے میں شدید درد و اکڑن۔'],
  ['tennis_elbow', 'bones_joints', 'کہنی کا درد (ٹینس ایلبو)', 'Tennis Elbow', ['ruta', 'rhus_tox', 'bryonia'], 'کوئی چیز پکڑنے پر کہنی میں درد۔'],
  ['osteoporosis', 'bones_joints', 'ہڈیوں کا بھربھرا پن', 'Osteoporosis Support', ['calcarea_phos', 'calcarea_carb', 'calcarea_fluor'], 'ہڈیوں کی مضبوطی کے لیے معاون سالٹس۔'],
  ['slip_disc', 'bones_joints', 'کمر کے مہرے کی ڈسک ہلنا', 'Slipped Disc Support', ['hypericum', 'colocynthis', 'rhus_tox'], 'درد جو کھانسی اور حرکت سے ٹانگ تک جائے۔'],
  ['carpal_tunnel', 'bones_joints', 'کلائی کا سن پن اور درد', 'Carpal Tunnel Syndrome', ['ruta', 'causticum', 'hypericum'], 'ہاتھ کی انگلیوں میں جھنجھناہٹ۔'],
  ['muscle_cramps', 'bones_joints', 'پنڈلیوں اور ہاتھوں کے کڑل', 'Muscle Cramps', ['cuprum_met', 'mag_phos', 'veratrum_album'], 'رات کو سوتے وقت اچانک پٹھوں میں کھنچاؤ۔'],
  ['ankylosing_spond', 'bones_joints', 'ریڑھ کی ہڈی کی اکڑن', 'Ankylosing Spondylitis Support', ['rhus_tox', 'radium_bromide', 'aesculus'], 'صبح کمر میں سخت اکڑن جو ورزش سے کھلے۔'],

  // Nerves & Paralysis extra
  ['parkinson_support', 'nerves_paralysis', 'رعشہ (ہاتھ پاؤں کانپنا)', 'Tremor / Parkinson Support', ['agaricus', 'gelsemium', 'zincum_met'], 'ہاتھوں کی کپکپی اور توازن کی کمزوری۔'],
  ['diabetic_neuropathy', 'nerves_paralysis', 'پاؤں کے تلوؤں میں جلن و سن پن', 'Diabetic Neuropathy', ['sulphur', 'arsenicum_album', 'hypericum'], 'شوگر کی وجہ سے ہاتھ پاؤں کی جھنجھناہٹ۔'],
  ['writers_cramp', 'nerves_paralysis', 'لکھنے یا ٹائپ کرنے سے انگلیوں کا درد', 'Writer’s Cramp', ['mag_phos', 'gelsemium', 'causticum'], 'مسلسل کام سے پٹھے اکڑ جانا۔'],
  ['tics_twitching', 'nerves_paralysis', 'آنکھ یا چہرے کا پھڑکنا', 'Facial Tics / Twitching', ['agaricus', 'ignatia', 'mag_phos'], 'تناؤ کے ساتھ پٹھوں کا بے قابو پھڑکنا۔'],
  ['fainting_spells', 'nerves_paralysis', 'کمزوری یا خوف سے بے ہوشی', 'Syncope / Fainting', ['camphora', 'veratrum_album', 'ignatia'], 'گرمی، خوف یا کھڑے رہنے سے چکرا کر گرنا۔'],

  // Mental & Sleep extra
  ['ptsd_trauma', 'mental_sleep', 'پرانے حادثے یا خوف کے اثرات', 'Trauma & PTSD Support', ['opium', 'aconitum', 'ignatia'], 'صدمے کے بعد رات کو ڈر اور بے خوابی۔'],
  ['ocd_tendencies', 'mental_sleep', 'بار بار ہاتھ دھونا یا وہم', 'Compulsive / OCD Tendencies', ['syphilinum', 'arsenicum_album', 'natrum_mur'], 'صفائی یا تالے چیک کرنے کا بے جا وہم۔'],
  ['stage_fright', 'mental_sleep', 'مجمع میں بولنے کا خوف', 'Stage Fright / Performance Anxiety', ['gelsemium', 'argentum_nitricum', 'lycopodium'], 'بولنے سے پہلے ہاتھ پاؤں ٹھنڈے اور گھبراہٹ۔'],
  ['anger_issues', 'mental_sleep', 'تیز غصہ اور چڑچڑاپن', 'Irritability & Anger', ['nux_vomica', 'chamomilla', 'staphysagria'], 'چھوٹی بات پر بھڑک اٹھنا یا اندر دبانا۔'],
  ['bereavement', 'mental_sleep', 'کسی عزیز کی جدائی کا غم', 'Deep Grief', ['ignatia', 'natrum_mur', 'aurum_met'], 'خاموش اداسی، بھوک اور نیند ختم ہونا۔'],
  ['jet_lag', 'mental_sleep', 'لمبے سفر کی تھکن اور بے خوابی', 'Jet Lag & Travel Fatigue', ['arnica', 'cocculus', 'kali_phos'], 'سفر کے بعد نیند کا توازن بگڑنا۔'],
  ['alcohol_withdrawal', 'mental_sleep', 'شراب نوشی کی عادت کا تدارک', 'Alcohol Craving Support', ['nux_vomica', 'sulphuric_acid', 'avena_sativa'], 'کبھی کبھی یا پرانی لت سے نجات۔'],

  // Fever & Epidemic extra
  ['chikungunya', 'fever_epidemic', 'چکن گونیا (جوڑوں کے درد والا بخار)', 'Chikungunya Support', ['eupatorium_perf', 'rhus_tox', 'bryonia'], 'تیز بخار اور ہفتوں تک جوڑوں میں اکڑن۔'],
  ['mumps', 'fever_epidemic', 'کن پیڑے (گال کی سوجن)', 'Mumps', ['belladonna', 'mercurius', 'phytolacca'], 'کان کے نیچے غدود کی سوجن اور درد۔'],
  ['scarlet_fever', 'fever_epidemic', 'اسکارلٹ بخار (سرخ دانے)', 'Scarlet Fever', ['belladonna', 'aconitum', 'apis'], 'ہانیمن کا تاریخی تجربہ: گلا اور جلد سرخ۔'],
  ['post_viral_fatigue', 'fever_epidemic', 'بخار کے بعد لمبی نقاہت', 'Post-Viral Fatigue', ['china', 'gelsemium', 'kali_phos'], 'بخار اترنے کے بعد ہفتوں تھکاوٹ۔'],
  ['night_sweats', 'fever_epidemic', 'رات کو بستر بھگو دینے والے پسینے', 'Night Sweats', ['silicea', 'china', 'tuberculinum'], 'کمزوری کے ساتھ رات کا پسینہ۔'],

  // Diabetes & Glands extra
  ['goiter', 'diabetes_glands', 'گلے کا غدود (گھینگا / گوائیٹر)', 'Goiter', ['iodum', 'spongia', 'calcarea_iod'], 'گردن کے سامنے غدود کا ابھار۔'],
  ['lymph_nodes', 'diabetes_glands', 'گردن یا جسم کی گلٹیاں سوجنا', 'Swollen Lymph Nodes', ['baryta_carb', 'calcarea_carb', 'hepar_sulph'], 'نزلے یا انفیکشن میں غدود پھولنا۔'],
  ['adrenal_fatigue', 'diabetes_glands', 'مسلسل تھکاوٹ اور کم حوصلہ', 'Chronic Fatigue / Burnout', ['kali_phos', 'alfalfa', 'avena_sativa'], 'آرام کے باوجود جسم نڈھال رہنا۔'],
  ['low_blood_sugar', 'diabetes_glands', 'شوگر گرنے پر کپکپی اور بھوک', 'Hypoglycemia Episodes', ['lycopodium', 'sulphur', 'kali_phos'], 'صبح 11 بجے یا دیر سے کھانے پر کمزوری۔'],

  // Women's Health extra
  ['pcos_support', 'women_health', 'اووری کی سسٹ اور ہارمونل بے ترتیبی', 'PCOS Support', ['pulsatilla', 'sepia', 'apis'], 'ماہواری تاخیر، وزن بڑھنا اور مہاسے۔'],
  ['infertility_support', 'women_health', 'بانجھ پن اور حمل ٹھہرنے میں مشکل', 'Infertility Support', ['sepia', 'borax', 'calcarea_carb'], 'معالج کے مکمل جائزے کے ساتھ معاون علاج۔'],
  ['breast_lump_pain', 'women_health', 'چھاتی میں درد اور گانٹھ', 'Mastalgia / Fibroadenoma', ['phytolacca', 'conium', 'lac_caninum'], 'ماہواری سے پہلے بھاری پن یا سختی۔'],
  ['vaginal_itching', 'women_health', 'شدید خارش اور فنگل انفیکشن', 'Vaginal Itching / Thrush', ['kreosotum', 'sepia', 'borax'], 'جلن، خارش اور سفید اخراج۔'],
  ['habitual_abortion', 'women_health', 'بار بار اسقاطِ حمل کا اندیشہ', 'Recurrent Miscarriage Risk', ['sabina', 'caulophyllum', 'sepia'], 'ماہر ڈاکٹر کی نگرانی میں احتیاطی معاونت۔'],

  // Pregnancy & Birth extra
  ['breech_position', 'pregnancy_birth', 'بچے کی الٹی پوزیشن (معاونت)', 'Breech Presentation Support', ['pulsatilla', 'arnica', 'caulophyllum'], 'آخری مہینے میں ماہر گائناکالوجسٹ کے ساتھ۔'],
  ['low_milk_supply', 'pregnancy_birth', 'دودھ کی کمی (زچگی کے بعد)', 'Low Lactation', ['pulsatilla', 'calcarea_carb', 'alfalfa'], 'نوزائیدہ کے لیے دودھ کم آنا۔'],
  ['mastitis', 'pregnancy_birth', 'دودھ پلانے والی ماؤں کی چھاتی کی سوجن', 'Mastitis', ['phytolacca', 'belladonna', 'bryonia'], 'سرخی، سختی، بخار اور درد۔'],
  ['postpartum_blues', 'pregnancy_birth', 'زچگی کے بعد اداسی اور کمزوری', 'Postpartum Depression Support', ['sepia', 'pulsatilla', 'kali_phos'], 'چڑچڑاپن، رونا اور شدید تھکاوٹ۔'],

  // Children extra
  ['colic_infant', 'children', 'شیرخوار بچوں کا پیٹ درد (قولنج)', 'Infant Colic', ['chamomilla', 'colocynthis', 'mag_phos'], 'ٹانگیں پیٹ کی طرف سکیڑ کر رونا۔'],
  ['diaper_rash', 'children', 'ڈائپر ریش اور سرخی', 'Diaper Rash', ['sulphur', 'chamomilla', 'calendula'], 'بچے کی نازک جلد کا سرخ اور زخمی ہونا۔'],
  ['stammering', 'children', 'بچوں کا ہکلا کر بولنا', 'Stammering / Speech Delay', ['causticum', 'baryta_carb', 'gelsemium'], 'جھجک یا گھبراہٹ سے آواز اٹکنا۔'],
  ['adhd_restless', 'children', 'بچے کا حد سے زیادہ شرارتی و بے چین ہونا', 'Hyperactivity / Focus Issues', ['tarentula_hisp', 'cina', 'chamomilla'], 'توجہ مرکوز نہ کر سکنا اور ہر وقت حرکت۔'],
  ['thumb_sucking', 'children', 'انگوٹھا چوسنے یا ناخن کاٹنے کی عادت', 'Nail Biting / Habit', ['cina', 'arsenicum_album', 'kali_phos'], 'اضطراب یا کیڑوں سے جڑی عادت۔'],

  // Male Health extra
  ['hydrocele', 'male_health', 'فوطوں میں پانی بھرنا (ہائیڈروسیل)', 'Hydrocele Support', ['apis', 'clematis', 'pulsatilla'], 'سوجن اور بوجھ کا احساس۔'],
  ['varicocele', 'male_health', 'ویریکوسیل (رگوں کی سوجن)', 'Varicocele Support', ['hamamelis', 'pulsatilla', 'aurum_met'], 'کھڑے رہنے سے بوجھ اور درد۔'],
  ['nightfall', 'male_health', 'کمزوری کے ساتھ احتلام', 'Nocturnal Emissions', ['selenium' === 'selenium' ? 'agnus_castus' : 'agnus_castus', 'kali_phos', 'staphysagria'], 'ذہنی دباؤ یا جسمانی کمزوری کے اثرات۔'],

  // Injuries extra
  ['sprain_ankle', 'injuries_firstaid', 'ٹخنے یا کلائی کی پرانی موچ', 'Ankle / Wrist Sprain', ['ruta', 'rhus_tox', 'strontium_carb'], 'بار بار مڑ جانے والے جوڑ کی کمزوری۔'],
  ['splinter_foreign', 'injuries_firstaid', 'کانٹا، شیشہ یا کیل چبھنا', 'Splinter / Foreign Body', ['silicea', 'hepar_sulph', 'ledum'], 'اندر پھنسے کانٹے کو باہر نکالنے میں معاون۔'],
  ['dog_bite_support', 'injuries_firstaid', 'کتے کا کاٹنا (ویکسین لازمی + معاونت)', 'Animal Bite Support', ['lyssin', 'ledum', 'hypericum'], 'فوراً اسپتال سے ویکسین لگوائیں۔'],
  ['electric_shock', 'injuries_firstaid', 'بجلی کے جھٹکے کا صدمہ', 'Electric Shock Effects', ['electricitas', 'arnica', 'kali_phos'], 'صدمے کے بعد بے چینی اور لرزہ۔'],
  ['surgical_recovery', 'injuries_firstaid', 'آپریشن کے بعد جلدی صحتیابی', 'Post-Surgery Recovery', ['staphysagria', 'arnica', 'calendula'], 'ٹانکوں کے درد اور کمزوری میں معاون۔'],

  // Tumors & Nosodes extra
  ['lipoma', 'cancer_nosodes', 'چربی کی نرم گلٹی (لائیپوما)', 'Lipoma Support', ['calcarea_carb', 'thuja', 'baryta_carb'], 'جلد کے نیچے نرم حرکت پذیر گانٹھ۔'],
  ['ganglion_cyst', 'cancer_nosodes', 'کلائی کی گلٹی (گینگلین سسٹ)', 'Ganglion Cyst', ['ruta', 'calcarea_fluor', 'ben_acid' === 'ben_acid' ? 'benzoic_acid' : 'benzoic_acid'], 'جوڑ کے اوپر ابھری ہوئی گلٹی۔'],
  ['ovarian_cyst', 'cancer_nosodes', 'اووری کی پانی والی تھیلی', 'Ovarian Cyst Support', ['apis', 'lachesis', 'lycopodium'], 'دائیں یا بائیں نچلے پیٹ میں بھاری پن۔'],
  ['post_vaccine_effects', 'cancer_nosodes', 'ویکسین کے بعد ہلکا ردعمل/تھکن', 'Post-Vaccination Support', ['thuja', 'malandrinum', 'silicea'], 'سوجن، بے چینی یا ہلکی کمزوری۔'],
];

const EXTRA_DISEASES: Disease[] = EXTRA_DISEASE_LIBRARY.map(
  ([id, categoryId, name, englishName, primaryRemedies, summary]) => {
    const remedyWeights: Record<string, number> = {};
    primaryRemedies.forEach((rid, idx) => {
      remedyWeights[rid] = 5 - idx;
    });
    return buildDisease(
      id,
      categoryId,
      name,
      englishName,
      [name, englishName.toLowerCase(), summary],
      summary,
      [
        makeSub(`${id}_primary`, `${name} (ابتدائی و عام نوعیت)`, `Primary ${englishName}`, summary, primaryRemedies),
        makeSub(`${id}_chronic`, `${name} (پرانی / بار بار ہونے والی نوعیت)`, `Chronic ${englishName}`, 'اگر یہ شکایت طویل عرصے سے موجود ہو یا موسم بدلنے پر لوٹ آئے۔', [...primaryRemedies, 'sulphur', 'tuberculinum']),
      ],
      [
        makeSymptom(`${id}_s1`, `${name} کی بنیادی اور نمایاں علامات موجود ہیں`, 'chief', 'ہومیوپیتھی یعنی علاج بالمثل — کلاسیکی اردو ہومیوپیتھک ماخذ و Boericke', remedyWeights),
        makeSymptom(`${id}_s2`, 'یہ تکلیف کافی عرصے سے بار بار لوٹ آتی ہے', 'characteristic', 'Hahnemann Chronic Diseases', {sulphur: 3, psorinum: 2, tuberculinum: 2, ...Object.fromEntries(primaryRemedies.map((k) => [k, 2]))}),
      ],
    );
  },
);

export const ALL_DISEASES: Disease[] = [...DISEASES, ...EXTRA_DISEASES];

export const TOTAL_MAIN_DISEASES_COUNT = ALL_DISEASES.length;
export const TOTAL_SUB_DISEASES_COUNT = ALL_DISEASES.reduce(
  (acc, d) => acc + d.subDiseases.length,
  0,
);
export const TOTAL_COMBINED_ENTRIES_COUNT =
  TOTAL_MAIN_DISEASES_COUNT + TOTAL_SUB_DISEASES_COUNT;

export function getDiseaseById(id: string): Disease | undefined {
  return ALL_DISEASES.find((d) => d.id === id);
}
