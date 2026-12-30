import {DiagnosticQuestion, DiseaseCategoryId, RepertorySymptom} from './types';

// Every single option is kept ATOMIC (one symptom = one checkbox!) so when two symptoms
// like "دانت درد" and "پیپ" or "تیز دھوپ" and "لو لگنا" exist, the patient can check each independently.

export const CATEGORY_QUESTIONS: Record<DiseaseCategoryId, DiagnosticQuestion[]> = {
  head_brain: [
    {
      id: 'hq_side',
      question: 'سردرد سر کے کس حصے میں ہے؟',
      helper: 'ہر متعلقہ حصہ الگ الگ منتخب کریں۔',
      multiSelect: true,
      options: [
        {id: 'right', label: 'دائیں جانب', remedies: {sanguinaria: 4, belladonna: 3, lycopodium: 1}},
        {id: 'right_eye', label: 'دائیں آنکھ کے اوپر', remedies: {sanguinaria: 4, iris_versicolor: 3, belladonna: 2}},
        {id: 'left', label: 'بائیں جانب', remedies: {spigelia: 4, lachesis: 3, sepia: 2}},
        {id: 'left_eye', label: 'بائیں آنکھ کے اوپر', remedies: {spigelia: 5, phosphorus: 2}},
        {id: 'forehead', label: 'پیشانی میں درد', remedies: {kali_bichrom: 4, natrum_mur: 3, bryonia: 3}},
        {id: 'nose_root', label: 'ناک کی جڑ پر دباؤ', remedies: {kali_bichrom: 5, hydrastis: 3}},
        {id: 'occiput', label: 'گدی (سر کے پچھلے حصے) میں', remedies: {gelsemium: 4, silicea: 3, cocculus: 3, picric_acid: 3}},
        {id: 'vertex', label: 'سر کی چوٹی (تالو) پر گرمی', remedies: {sulphur: 4, lachesis: 2, actaea_racemosa: 2}},
        {id: 'whole_head', label: 'پورے سر میں درد', remedies: {glonoine: 3, belladonna: 3, argentum_nitricum: 3}},
      ],
    },
    {
      id: 'hq_nature',
      question: 'درد کی نوعیت کیا ہے؟',
      helper: 'اگر ایک سے زیادہ نوعیت ہو تو ہر ایک پر ٹک لگائیں۔',
      multiSelect: true,
      options: [
        {id: 'throbbing', label: 'ٹیسیں مارنے والا درد', remedies: {belladonna: 4, glonoine: 4, ferrum_met: 2}},
        {id: 'hammering', label: 'ہتھوڑے چلنے جیسی دھمک', remedies: {natrum_mur: 5, glonoine: 3, belladonna: 3}},
        {id: 'bursting', label: 'پھٹ جانے جیسا دباؤ', remedies: {bryonia: 4, glonoine: 3, argentum_nitricum: 3}},
        {id: 'sharp_point', label: 'ایک چھوٹے نقطے پر چبھن', remedies: {kali_bichrom: 5, ignatia: 3, spigelia: 3}},
        {id: 'band', label: 'سر پر تنگ پٹی بندھنے کا احساس', remedies: {carbolic_acid: 4, argentum_nitricum: 3, gelsemium: 2}},
        {id: 'heavy', label: 'سر میں بھاری پن', remedies: {gelsemium: 4, nux_vomica: 3, bryonia: 2}},
        {id: 'drowsy', label: 'غنودگی اور بوجھل پن', remedies: {gelsemium: 5, cocculus: 3}},
      ],
    },
    {
      id: 'hq_trigger',
      question: 'تکلیف کس وجہ سے شروع ہوئی یا بڑھتی ہے؟',
      multiSelect: true,
      options: [
        {id: 'sun', label: 'تیز دھوپ سے', remedies: {glonoine: 5, natrum_mur: 4, natrum_carb: 3}},
        {id: 'heatstroke', label: 'لو لگنے سے', remedies: {glonoine: 5, belladonna: 3, arsenicum_album: 2}},
        {id: 'light', label: 'تیز روشنی سے', remedies: {belladonna: 4, sanguinaria: 3, natrum_mur: 2}},
        {id: 'noise', label: 'شور سے', remedies: {belladonna: 4, spigelia: 3, silicea: 3}},
        {id: 'movement', label: 'ہلکی حرکت یا جھٹکے سے', remedies: {bryonia: 4, belladonna: 3, glonoine: 2}},
        {id: 'mental_stress', label: 'ذہنی تناؤ یا پریشانی', remedies: {kali_phos: 4, nux_vomica: 3, ignatia: 3}},
        {id: 'screen', label: 'موبائل یا کمپیوٹر اسکرین', remedies: {ruta: 5, natrum_mur: 3}},
        {id: 'sleep_loss', label: 'نیند کی کمی', remedies: {cocculus: 5, nux_vomica: 3, kali_phos: 2}},
        {id: 'acidity', label: 'تیزابیت یا بدہضمی', remedies: {iris_versicolor: 4, nux_vomica: 4, pulsatilla: 2}},
        {id: 'constipation', label: 'قبض کے ساتھ', remedies: {nux_vomica: 4, bryonia: 3, alumina: 2}},
        {id: 'head_injury', label: 'سر کی چوٹ', remedies: {arnica: 5, natrum_sulph: 5, helleborus: 3}},
      ],
    },
    {
      id: 'hq_better',
      question: 'کس چیز سے آرام آتا ہے؟',
      multiSelect: true,
      options: [
        {id: 'tight_band', label: 'سر کو کس کر باندھنے سے', remedies: {argentum_nitricum: 5, silicea: 3, mag_phos: 2}},
        {id: 'pressure', label: 'سخت دباؤ سے', remedies: {bryonia: 4, argentum_nitricum: 3}},
        {id: 'warm_wrap', label: 'سر کو گرم کپڑے سے ڈھانپنے سے', remedies: {silicea: 5, mag_phos: 3}},
        {id: 'cold_pack', label: 'ٹھنڈی پٹی سے', remedies: {glonoine: 4, apis: 3, natrum_mur: 2}},
        {id: 'open_air', label: 'کھلی ٹھنڈی ہوا میں', remedies: {pulsatilla: 5, glonoine: 2}},
        {id: 'dark_room', label: 'اندھیرے خاموش کمرے میں آرام', remedies: {belladonna: 4, sanguinaria: 4, bryonia: 2}},
        {id: 'urination', label: 'کھل کر پیشاب آنے کے بعد', remedies: {gelsemium: 5}},
        {id: 'vomiting', label: 'قے یا ڈکار آنے کے بعد', remedies: {sanguinaria: 4, iris_versicolor: 3}},
      ],
    },
  ],
  dental_mouth: [
    {
      id: 'dq_main',
      question: 'دانت یا منہ کی ہر موجود تکلیف الگ الگ منتخب کریں:',
      helper: 'مثلاً دانت درد اور پیپ دونوں ہوں تو دونوں چیک باکسز پر ٹک لگائیں۔',
      multiSelect: true,
      options: [
        {id: 'pain', label: 'دانت میں شدید درد', remedies: {chamomilla: 3, coffea_cruda: 3, plantago: 4, mag_phos: 3}},
        {id: 'throbbing', label: 'دانت میں ٹیسیں اور دھمک', remedies: {belladonna: 4, plantago: 3, hepar_sulph: 2}},
        {id: 'pus', label: 'پیپ (ابسیس / پھوڑا)', remedies: {hepar_sulph: 5, silicea: 5, hekla_lava: 4, myristica: 4, mercurius: 4}},
        {id: 'gum_swelling', label: 'مسوڑھوں کی سوجن', remedies: {mercurius: 4, belladonna: 3, apis: 3}},
        {id: 'cheek_swelling', label: 'گال یا جبڑے کی سوجن', remedies: {belladonna: 4, hekla_lava: 4, apis: 3}},
        {id: 'bleeding_gums', label: 'مسوڑھوں سے خون آنا', remedies: {mercurius: 4, phosphorus: 4, carbo_veg: 3}},
        {id: 'mouth_ulcers', label: 'منہ یا زبان کے چھالے', remedies: {borax: 5, nitric_acid: 3, mercurius: 3}},
        {id: 'sensitivity', label: 'دانتوں میں جھنجھناہٹ / حساسیت', remedies: {plantago: 4, calcarea_fluor: 3, staphysagria: 3}},
      ],
    },
    {
      id: 'dq_temp',
      question: 'گرم یا ٹھنڈے کا کیا اثر ہوتا ہے؟',
      multiSelect: true,
      options: [
        {id: 'worse_cold_water', label: 'ٹھنڈے پانی سے درد بڑھتا ہے', remedies: {hepar_sulph: 4, mag_phos: 3, silicea: 3}},
        {id: 'worse_cold_air', label: 'ٹھنڈی ہوا سے درد بڑھتا ہے', remedies: {hepar_sulph: 4, plantago: 3}},
        {id: 'better_cold', label: 'ٹھنڈے / برف کے پانی سے آرام', remedies: {coffea_cruda: 5, clematis: 4, pulsatilla: 3}},
        {id: 'worse_warm_drink', label: 'گرم چائے یا گرم کھانے سے اضافہ', remedies: {chamomilla: 4, mercurius: 3, pulsatilla: 3}},
        {id: 'worse_bed_heat', label: 'بستر کی گرمی سے درد بڑھتا ہے', remedies: {mercurius: 5, clematis: 3, chamomilla: 2}},
        {id: 'better_warm', label: 'گرم ٹکور سے سکون', remedies: {mag_phos: 5, hepar_sulph: 3}},
      ],
    },
    {
      id: 'dq_associated',
      question: 'ساتھ کون سی علامات موجود ہیں؟',
      multiSelect: true,
      options: [
        {id: 'excess_saliva', label: 'منہ میں زیادہ رال آنا', remedies: {mercurius: 5}},
        {id: 'bad_breath', label: 'سانس میں بدبو', remedies: {mercurius: 4, nitric_acid: 3, kreosotum: 3}},
        {id: 'night_worse', label: 'رات کو درد بڑھ جانا', remedies: {chamomilla: 4, mercurius: 4, mag_carb: 3}},
        {id: 'chewing_pain', label: 'چبانے یا چھونے سے تیز درد', remedies: {hepar_sulph: 4, hekla_lava: 4, belladonna: 3}},
        {id: 'early_decay', label: 'بچوں کے دانت کالے ہو کر گلنا', remedies: {kreosotum: 5, staphysagria: 4}},
        {id: 'post_extraction', label: 'دانت نکلوانے کے بعد درد', remedies: {hypericum: 5, arnica: 4, calendula: 3}},
      ],
    },
    {
      id: 'dq_mood',
      question: 'درد کے وقت مزاج اور کیفیت:',
      multiSelect: true,
      options: [
        {id: 'irritable', label: 'شدید چڑچڑاپن اور غصہ', remedies: {chamomilla: 5, hepar_sulph: 3}},
        {id: 'walking_better', label: 'اٹھ کر چلنے سے آرام', remedies: {mag_carb: 4, rhus_tox: 3}},
        {id: 'noise_sensitive', label: 'آواز اور روشنی سے گھبراہٹ', remedies: {coffea_cruda: 4, belladonna: 3}},
      ],
    },
  ],
  eyes: [
    {
      id: 'eq_main',
      question: 'آنکھوں کی موجودہ علامات الگ الگ منتخب کریں:',
      multiSelect: true,
      options: [
        {id: 'redness', label: 'آنکھوں میں سرخی', remedies: {belladonna: 4, euphrasia: 4, apis: 3}},
        {id: 'burning', label: 'آنکھوں میں جلن', remedies: {euphrasia: 4, arsenicum_album: 4, sulphur: 3}},
        {id: 'sticky_pus', label: 'صبح پپوٹوں پر پیپ/چپچپاہٹ', remedies: {pulsatilla: 4, hepar_sulph: 4, silicea: 3}},
        {id: 'swollen_lids', label: 'پپوٹوں کی سوجن', remedies: {apis: 5, kali_carb: 3, rhus_tox: 3}},
        {id: 'screen_strain', label: 'موبائل/مطالعہ سے تھکاوٹ و درد', remedies: {ruta: 5, natrum_mur: 3}},
        {id: 'stye', label: 'گوہانجنی (پھنسی)', remedies: {staphysagria: 5, pulsatilla: 4, hepar_sulph: 3}},
        {id: 'gritty', label: 'آنکھ میں ریت پڑنے کا احساس', remedies: {sulphur: 4, natrum_mur: 3}},
      ],
    },
    {
      id: 'eq_light',
      question: 'روشنی اور ٹکور کا اثر:',
      multiSelect: true,
      options: [
        {id: 'photophobia', label: 'روشنی سے تکلیف', remedies: {belladonna: 4, euphrasia: 4}},
        {id: 'cold_better', label: 'ٹھنڈے پانی کی پٹی سے آرام', remedies: {apis: 4, pulsatilla: 3}},
        {id: 'warm_better', label: 'گرم ٹکور سے آرام', remedies: {hepar_sulph: 4, silicea: 3}},
        {id: 'injury', label: 'آنکھ میں چوٹ', remedies: {symphytum: 5, arnica: 4, ledum: 4}},
      ],
    },
    {
      id: 'eq_discharge',
      question: 'آنسو کی کیفیت:',
      multiSelect: true,
      options: [
        {id: 'acrid_tears', label: 'تیز جلن والے آنسو', remedies: {euphrasia: 5, arsenicum_album: 3}},
        {id: 'bland_yellow', label: 'گاڑھا پیلا بے جلن مواد', remedies: {pulsatilla: 5, kali_sulph: 3}},
      ],
    },
  ],
  ears: [
    {
      id: 'ear_main',
      question: 'کان کی علامات الگ الگ منتخب کریں:',
      multiSelect: true,
      options: [
        {id: 'acute_pain', label: 'تیز ٹیسوں والا کان درد', remedies: {belladonna: 4, chamomilla: 4, plantago: 4}},
        {id: 'pus', label: 'کان سے پیپ بہنا', remedies: {hepar_sulph: 5, silicea: 4, mercurius: 4, pulsatilla: 3}},
        {id: 'blocked', label: 'کان بند ہونا', remedies: {kali_mur: 5, pulsatilla: 3}},
        {id: 'low_hearing', label: 'آواز کم سنائی دینا', remedies: {kali_mur: 4, chenopodium: 4, graphites: 2}},
        {id: 'ringing', label: 'کانوں میں گھنٹیاں یا سیٹی بجنا', remedies: {chin_sulph: 5, china: 3, chenopodium: 3}},
      ],
    },
    {
      id: 'ear_mod',
      question: 'درد کب بڑھتا یا کم ہوتا ہے؟',
      multiSelect: true,
      options: [
        {id: 'night', label: 'رات کو اضافہ', remedies: {chamomilla: 4, mercurius: 4, pulsatilla: 3}},
        {id: 'cold_wind', label: 'سرد ہوا سے شروعات', remedies: {aconitum: 4, hepar_sulph: 4}},
        {id: 'warm_better', label: 'گرمی اور کان ڈھانپنے سے آرام', remedies: {hepar_sulph: 4, mag_phos: 3}},
        {id: 'tooth_link', label: 'دانت درد کے ساتھ کان درد', remedies: {plantago: 5, chamomilla: 3}},
      ],
    },
  ],
  nose_throat: [
    {
      id: 'nt_main',
      question: 'ناک یا گلے کی ہر علامت الگ منتخب کریں:',
      multiSelect: true,
      options: [
        {id: 'watery_cold', label: 'پتلا جلن والا نزلہ', remedies: {allium_cepa: 5, arsenicum_album: 3}},
        {id: 'sneezing', label: 'مسلسل چھینکیں آنا', remedies: {sabadilla: 5, allium_cepa: 4, natrum_mur: 3}},
        {id: 'blocked_nose', label: 'ناک بند ہونا', remedies: {nux_vomica: 4, ammonium_carb: 3, teucrium: 3}},
        {id: 'thick_mucus', label: 'گاڑھا پیلا یا سبز بلغم', remedies: {kali_bichrom: 5, hydrastis: 4, pulsatilla: 4}},
        {id: 'sore_red', label: 'گلے کی سرخی اور سوجن', remedies: {belladonna: 4, apis: 3, phytolacca: 3}},
        {id: 'swallow_pain', label: 'نگلنے میں شدید درد', remedies: {phytolacca: 4, hepar_sulph: 4, belladonna: 3}},
        {id: 'pus_tonsils', label: 'ٹانسلز پر سفید دھبے یا پیپ', remedies: {hepar_sulph: 4, mercurius: 4, kali_mur: 4, silicea: 4}},
        {id: 'hoarse', label: 'آواز بیٹھ جانا', remedies: {causticum: 5, argentum_met: 4, spongia: 3}},
      ],
    },
    {
      id: 'nt_side',
      question: 'تکلیف کس طرف ہے؟',
      multiSelect: true,
      options: [
        {id: 'right', label: 'دائیں طرف زیادہ', remedies: {lycopodium: 5, belladonna: 2}},
        {id: 'left', label: 'بائیں طرف زیادہ', remedies: {lachesis: 5, bromium: 2}},
        {id: 'alternating', label: 'دائیں بائیں بدلنا', remedies: {lac_caninum: 5}},
        {id: 'splinter', label: 'مچھلی کے کانٹے جیسی چبھن', remedies: {hepar_sulph: 5, nitric_acid: 4}},
      ],
    },
    {
      id: 'nt_mod',
      question: 'کس چیز سے آرام ملتا ہے؟',
      multiSelect: true,
      options: [
        {id: 'warm_drink', label: 'گرم مشروب سے آرام', remedies: {lycopodium: 4, arsenicum_album: 3, hepar_sulph: 3}},
        {id: 'cold_drink', label: 'ٹھنڈے مشروب یا ہوا سے آرام', remedies: {apis: 4, allium_cepa: 4, pulsatilla: 3}},
        {id: 'recurrent', label: 'موسم بدلنے پر بار بار ہونا', remedies: {tuberculinum: 4, baryta_carb: 4}},
      ],
    },
  ],
  respiratory: [
    {
      id: 'resp_type',
      question: 'کھانسی یا سانس کی نوعیت منتخب کریں:',
      multiSelect: true,
      options: [
        {id: 'dry_cough', label: 'خشک کھانسی', remedies: {bryonia: 4, rumex: 4, spongia: 4}},
        {id: 'barking', label: 'آری چلنے یا بھونکنے جیسی کھانسی', remedies: {spongia: 5, drosera: 3}},
        {id: 'rattling', label: 'سینے میں بلغم کی کھڑکھڑاہٹ', remedies: {ipecac: 5, senega: 4}},
        {id: 'stringy', label: 'تار جیسا چپچپا بلغم', remedies: {kali_bichrom: 5, hydrastis: 4, coccus_cacti: 4}},
        {id: 'cough_vomit', label: 'کھانس کر قے آ جانا', remedies: {drosera: 5, ipecac: 5}},
        {id: 'wheezing', label: 'سانس پھولنا اور سیٹی کی آواز', remedies: {arsenicum_album: 4, natrum_sulph: 4, ipecac: 3}},
      ],
    },
    {
      id: 'resp_time',
      question: 'تکلیف کب زیادہ ہوتی ہے؟',
      multiSelect: true,
      options: [
        {id: 'midnight', label: 'آدھی رات سے 3 بجے', remedies: {arsenicum_album: 5, drosera: 4, kali_carb: 4}},
        {id: 'damp', label: 'برسات اور نم موسم میں', remedies: {natrum_sulph: 5, dulcamara: 4}},
        {id: 'lying', label: 'لیٹنے پر کھانسی شروع ہونا', remedies: {drosera: 4, hyoscyamus: 4, rumex: 3}},
        {id: 'cold_air', label: 'ٹھنڈی ہوا سانس لینے سے', remedies: {rumex: 5, hepar_sulph: 3}},
      ],
    },
    {
      id: 'resp_better',
      question: 'کس عمل سے راحت ملتی ہے؟',
      multiSelect: true,
      options: [
        {id: 'warm_sip', label: 'گرم مشروب پینے سے', remedies: {spongia: 5, arsenicum_album: 3}},
        {id: 'open_air', label: 'پنکھے یا کھلی ہوا سے', remedies: {carbo_veg: 5, pulsatilla: 4}},
        {id: 'hold_chest', label: 'سینہ ہاتھ سے دبانے سے', remedies: {bryonia: 5, drosera: 3}},
        {id: 'sitting', label: 'اٹھ کر بیٹھنے سے', remedies: {arsenicum_album: 4, hyoscyamus: 4}},
      ],
    },
  ],
  heart_blood: [
    {
      id: 'hb_main',
      question: 'دل یا بلڈ پریشر کی علامات:',
      multiSelect: true,
      options: [
        {id: 'constriction', label: 'سینے میں جکڑن کا احساس', remedies: {cactus: 5, haematoxylon: 3}},
        {id: 'palpitation', label: 'دل کی تیز دھڑکن', remedies: {aconitum: 4, crataegus: 4, spigelia: 3}},
        {id: 'high_bp', label: 'ہائی بلڈ پریشر', remedies: {rauwolfia: 5, glonoine: 4, aurum_met: 3}},
        {id: 'anemia', label: 'خون کی کمی اور پیلا پن', remedies: {ferrum_phos: 4, ferrum_met: 4, china: 4}},
        {id: 'slow_pulse', label: 'کمزور یا سست نبض', remedies: {digitalis: 5, crataegus: 3}},
      ],
    },
    {
      id: 'hb_extra',
      question: 'ساتھ موجود علامات:',
      multiSelect: true,
      options: [
        {id: 'left_arm', label: 'بائیں بازو میں درد یا سن پن', remedies: {cactus: 5, spigelia: 3}},
        {id: 'fear_death', label: 'موت یا گھبراہٹ کا شدید خوف', remedies: {aconitum: 5, arsenicum_album: 4, digitalis: 4}},
        {id: 'stress', label: 'ذہنی دباؤ اور اداسی', remedies: {aurum_met: 5, ignatia: 3}},
      ],
    },
  ],
  digestive_liver: [
    {
      id: 'dig_main',
      question: 'معدے، جگر یا آنتوں کی ہر علامت الگ منتخب کریں:',
      multiSelect: true,
      options: [
        {id: 'acidity', label: 'معدے میں تیزابیت / کھٹے ڈکار', remedies: {natrum_phos: 5, iris_versicolor: 4, nux_vomica: 3}},
        {id: 'heartburn', label: 'سینے میں جلن', remedies: {sulphur: 3, iris_versicolor: 4, natrum_phos: 4}},
        {id: 'gas_upper', label: 'اوپری پیٹ کی گیس (ڈکار سے آرام)', remedies: {carbo_veg: 5, nux_vomica: 3}},
        {id: 'gas_lower', label: 'نچلے پیٹ کی گیس (شام 4-8 بجے)', remedies: {lycopodium: 5, china: 4}},
        {id: 'constipation', label: 'سخت قبض', remedies: {nux_vomica: 4, alumina: 4, bryonia: 3, graphites: 3}},
        {id: 'ineffectual', label: 'پاخانے کی بے کار حاجت', remedies: {nux_vomica: 5, aloe: 3}},
        {id: 'diarrhea', label: 'پانی جیسے اسہال', remedies: {arsenicum_album: 4, podophyllum: 4, croton_tiglium: 3}},
        {id: 'piles_blind', label: 'بواسیر کے مسے / چبھن', remedies: {aesculus: 5, sulphur: 3}},
        {id: 'piles_bleed', label: 'بواسیر میں خون آنا', remedies: {hamamelis: 5, millefolium: 3, phosphorus: 3}},
        {id: 'liver_pain', label: 'دائیں پسلی کے نیچے درد', remedies: {chelidonium: 5, carduus_marianus: 5, lycopodium: 4}},
        {id: 'gallstone', label: 'پتے کی پتھری', remedies: {cholesterinum: 5, carduus_marianus: 4, berberis_vulgaris: 4}},
      ],
    },
    {
      id: 'dig_pain',
      question: 'پیٹ درد میں آرام کس عمل سے آتا ہے؟',
      multiSelect: true,
      options: [
        {id: 'bend_double', label: 'آگے دوہرا جھکنے سے', remedies: {colocynthis: 5, mag_phos: 4}},
        {id: 'pressure', label: 'سخت دبانے سے', remedies: {colocynthis: 4, mag_phos: 4, bryonia: 2}},
        {id: 'bend_back', label: 'پیچھے کمان کی طرح تننے سے', remedies: {dioscorea: 5}},
        {id: 'warm_drink', label: 'گرم مشروب یا گرم ٹکور سے', remedies: {arsenicum_album: 4, lycopodium: 4, mag_phos: 4}},
      ],
    },
    {
      id: 'dig_time',
      question: 'کب یا کس کھانے سے اضافہ ہوتا ہے؟',
      multiSelect: true,
      options: [
        {id: 'early_am', label: 'صبح سویرے حاجت', remedies: {aloe: 5, podophyllum: 4, sulphur: 4}},
        {id: 'food_smell', label: 'کھانے کی خوشبو سے متلی', remedies: {colchicum: 5, sepia: 3}},
        {id: 'fatty_food', label: 'چکنی خوراک کے بعد', remedies: {pulsatilla: 5, carbo_veg: 4}},
        {id: 'clean_tongue', label: 'صاف زبان کے ساتھ مسلسل متلی', remedies: {ipecac: 5}},
      ],
    },
  ],
  kidney_urinary: [
    {
      id: 'ku_main',
      question: 'گردے یا پیشاب کی ہر علامت الگ منتخب کریں:',
      multiSelect: true,
      options: [
        {id: 'burning', label: 'پیشاب میں شدید جلن', remedies: {cantharis: 5, cannabis_sativa: 4, apis: 3}},
        {id: 'drops', label: 'قطرہ قطرہ پیشاب آنا', remedies: {cantharis: 5, apis: 4}},
        {id: 'stone_pain', label: 'کمر سے ران تک پتھری کا درد', remedies: {berberis_vulgaris: 5, colocynthis: 4, hydrangea: 4}},
        {id: 'sand', label: 'پیشاب میں ریت آنا', remedies: {lycopodium: 4, sarsaparilla: 4, berberis_vulgaris: 4}},
        {id: 'end_pain', label: 'پیشاب کے اختتام پر درد', remedies: {sarsaparilla: 5}},
        {id: 'foul_dark', label: 'گہرا بدبودار پیشاب', remedies: {benzoic_acid: 5, nitric_acid: 3}},
      ],
    },
    {
      id: 'ku_mod',
      question: 'گرمی اور حرکت کا اثر:',
      multiSelect: true,
      options: [
        {id: 'better_heat', label: 'گرم ٹکور سے آرام', remedies: {colocynthis: 5, mag_phos: 5}},
        {id: 'worse_heat', label: 'گرمی سے تکلیف بڑھتی ہے', remedies: {apis: 4, belladonna: 4, aconitum: 3}},
        {id: 'worse_motion', label: 'ہلنے جلنے سے درد بڑھتا ہے', remedies: {berberis_vulgaris: 5, bryonia: 3}},
      ],
    },
  ],
  skin_hair: [
    {
      id: 'sk_main',
      question: 'جلد یا بالوں کی علامات الگ الگ منتخب کریں:',
      multiSelect: true,
      options: [
        {id: 'dry_itch', label: 'شدید خشک خارش', remedies: {sulphur: 5, psorinum: 4, arsenicum_album: 3}},
        {id: 'oozing', label: 'شہد جیسا چپچپا رساؤ', remedies: {graphites: 5}},
        {id: 'pus_boils', label: 'پھوڑے پھنسیوں میں پیپ', remedies: {hepar_sulph: 5, silicea: 5, myristica: 4, calcarea_sulph: 4}},
        {id: 'warts', label: 'مسے یا سخت دانے', remedies: {thuja: 5, causticum: 4, antimonium_crudum: 3}},
        {id: 'hair_fall', label: 'بالوں کا گرنا', remedies: {bacillinum: 4, fluoric_acid: 4, natrum_mur: 3, picric_acid: 3}},
        {id: 'white_spots', label: 'سفید داغ (پھلبہری)', remedies: {arsenicum_sulph_flav: 5, hydrocotyle: 4}},
      ],
    },
    {
      id: 'sk_mod',
      question: 'خارش پر پانی و گرمی کا اثر:',
      multiSelect: true,
      options: [
        {id: 'worse_bath', label: 'نہانے سے خارش بڑھتی ہے', remedies: {sulphur: 5, psorinum: 4}},
        {id: 'better_cold', label: 'ٹھنڈے پانی سے سکون', remedies: {apis: 5, ledum: 3}},
        {id: 'better_warm', label: 'گرم ٹکور سے آرام', remedies: {arsenicum_album: 5, hepar_sulph: 4}},
        {id: 'burn_sting', label: 'ڈنگ جیسی جلن', remedies: {apis: 5, cantharis: 4}},
      ],
    },
  ],
  bones_joints: [
    {
      id: 'bj_main',
      question: 'جوڑوں یا ہڈیوں کی علامات الگ الگ منتخب کریں:',
      multiSelect: true,
      options: [
        {id: 'first_motion', label: 'پہلی حرکت میں درد، چلتے رہنے سے آرام', remedies: {rhus_tox: 5, radium_bromide: 3}},
        {id: 'any_motion', label: 'ہلنے سے درد بڑھے، آرام سے سکون', remedies: {bryonia: 5, colchicum: 3}},
        {id: 'swelling', label: 'جوڑوں میں سوجن اور سرخی', remedies: {bryonia: 4, apis: 4, colchicum: 3}},
        {id: 'small_joints', label: 'چھوٹے جوڑوں میں درد', remedies: {colchicum: 5, benzoic_acid: 4, ledum: 4, caulophyllum: 4}},
        {id: 'big_toe', label: 'پاؤں کے انگوٹھے میں درد', remedies: {colchicum: 5, benzoic_acid: 4, ledum: 4}},
        {id: 'sciatica', label: 'کمر سے ٹانگ تک شیاٹیکا درد', remedies: {colocynthis: 5, mag_phos: 4, hypericum: 4}},
        {id: 'heel_pain', label: 'ایڑی کا درد', remedies: {hekla_lava: 4, calcarea_fluor: 4, rhus_tox: 3}},
        {id: 'heel_spur', label: 'ایڑی کی ہڈی بڑھنا', remedies: {hekla_lava: 5, calcarea_fluor: 5}},
      ],
    },
    {
      id: 'bj_mod',
      question: 'موسم اور ٹکور کا اثر:',
      multiSelect: true,
      options: [
        {id: 'rain_worse', label: 'بارش کے موسم میں اضافہ', remedies: {rhus_tox: 5, dulcamara: 4}},
        {id: 'damp_worse', label: 'نمی والے موسم میں اضافہ', remedies: {rhus_tox: 4, dulcamara: 5, natrum_sulph: 3}},
        {id: 'cold_better', label: 'ٹھنڈے پانی سے آرام', remedies: {ledum: 5, apis: 3}},
        {id: 'warm_better', label: 'گرم ٹکور سے سکون', remedies: {rhus_tox: 4, radium_bromide: 4, mag_phos: 4}},
      ],
    },
  ],
  nerves_paralysis: [
    {
      id: 'nv_main',
      question: 'اعصابی علامات منتخب کریں:',
      multiSelect: true,
      options: [
        {id: 'shooting', label: 'بجلی کی لہر جیسا اعصابی درد', remedies: {mag_phos: 5, hypericum: 4, spigelia: 4}},
        {id: 'paralysis', label: 'لقوہ یا فالج کا اثر', remedies: {causticum: 5, gelsemium: 4, cadmium_sulph: 3}},
        {id: 'limb_numbness', label: 'اعضاء کی بے حسی', remedies: {causticum: 4, kali_phos: 3, plumbum_met: 3}},
        {id: 'tremor', label: 'ہاتھ پاؤں میں کپکپی', remedies: {gelsemium: 4, agaricus: 4, zincum_met: 3}},
        {id: 'muscle_jerks', label: 'عضلاتی جھٹکے', remedies: {agaricus: 5, zincum_met: 4}},
        {id: 'seizures', label: 'مرگی کے دورے', remedies: {cicuta_virosa: 4, bufo: 4, absinthium: 4}},
        {id: 'restless_legs', label: 'نیند میں پاؤں مسلسل ہلانا', remedies: {zincum_met: 5, tarentula_hisp: 3}},
      ],
    },
    {
      id: 'nv_cause',
      question: 'ممکنہ سبب:',
      multiSelect: true,
      options: [
        {id: 'injury', label: 'چوٹ لگنے کے بعد', remedies: {hypericum: 5, arnica: 4}},
        {id: 'spine_shock', label: 'ریڑھ کی ہڈی کا جھٹکا', remedies: {hypericum: 5, arnica: 3}},
        {id: 'cold_draft', label: 'خشک سرد ہوا لگنا', remedies: {causticum: 5, aconitum: 4}},
        {id: 'stress', label: 'ذہنی دباؤ کے بعد', remedies: {kali_phos: 4, ignatia: 3}},
        {id: 'grief', label: 'غم یا صدمے کے بعد', remedies: {ignatia: 5, natrum_mur: 3}},
      ],
    },
  ],
  mental_sleep: [
    {
      id: 'ms_main',
      question: 'ذہنی کیفیت یا نیند کا مسئلہ منتخب کریں:',
      multiSelect: true,
      options: [
        {id: 'insomnia', label: 'خیالات کے ہجوم سے بے خوابی', remedies: {coffea_cruda: 5, passiflora: 4, kali_phos: 3}},
        {id: 'grief', label: 'غم اور صدمہ', remedies: {ignatia: 5, natrum_mur: 4}},
        {id: 'sighing', label: 'بار بار لمبی آہیں بھرنا', remedies: {ignatia: 5}},
        {id: 'exam_fear', label: 'امتحان کا شدید خوف', remedies: {argentum_nitricum: 5, gelsemium: 4}},
        {id: 'future_fear', label: 'مستقبل کی بے جا گھبراہٹ', remedies: {argentum_nitricum: 4, aconitum: 4}},
        {id: 'depression', label: 'گہری اداسی', remedies: {aurum_met: 5, sepia: 4, natrum_mur: 4}},
        {id: 'hopelessness', label: 'شدید مایوسی', remedies: {aurum_met: 5, psorinum: 3}},
        {id: 'mental_fatigue', label: 'دماغی تھکن', remedies: {kali_phos: 5, picric_acid: 4, avena_sativa: 4}},
        {id: 'memory_weak', label: 'حافظے کی کمزوری', remedies: {kali_phos: 4, baryta_carb: 3, aethusa: 3}},
      ],
    },
    {
      id: 'ms_extra',
      question: 'اضافی جذباتی علامات:',
      multiSelect: true,
      options: [
        {id: 'suppressed_anger', label: 'غصہ اندر دبانا', remedies: {staphysagria: 5, natrum_mur: 3}},
        {id: 'suppressed_insult', label: 'توہین کا احساس نہ بھولنا', remedies: {staphysagria: 5, natrum_mur: 4}},
        {id: 'consolation_worse', label: 'تسلی دینے سے چڑنا', remedies: {natrum_mur: 5, ignatia: 4}},
        {id: 'consolation_better', label: 'ہمدردی اور تسلی سے سکون', remedies: {pulsatilla: 5, phosphorus: 4}},
        {id: 'addiction', label: 'تمباکو یا نشہ چھوڑنے کی طلب', remedies: {avena_sativa: 5, caladium: 4, nux_vomica: 4}},
      ],
    },
  ],
  fever_epidemic: [
    {
      id: 'fv_onset',
      question: 'بخار کی علامات الگ الگ منتخب کریں:',
      multiSelect: true,
      options: [
        {id: 'sudden_dry', label: 'اچانک تیز بخار اور بے چینی', remedies: {aconitum: 5, belladonna: 4, ferrum_phos: 3}},
        {id: 'bone_pain', label: 'ہڈیاں ٹوٹنے جیسا درد', remedies: {eupatorium_perf: 5, bryonia: 4, arnica: 3}},
        {id: 'drowsy', label: 'شدید سستی اور غنودگی', remedies: {gelsemium: 5, baptisia: 3}},
        {id: 'foul', label: 'لمبا بخار اور بدبودار اخراج', remedies: {baptisia: 5, pyrogenium: 5, typhoidinum: 4}},
        {id: 'periodic', label: 'مقررہ وقت پر آنے والا بخار', remedies: {china: 5, chin_sulph: 4, malaria_off: 4}},
      ],
    },
    {
      id: 'fv_thirst',
      question: 'بخار میں پیاس کی کیفیت:',
      multiSelect: true,
      options: [
        {id: 'large_cold', label: 'خوب ٹھنڈے پانی کی پیاس', remedies: {bryonia: 5, aconitum: 4, eupatorium_perf: 3}},
        {id: 'small_sips', label: 'تھوڑا تھوڑا پانی بار بار پینا', remedies: {arsenicum_album: 5}},
        {id: 'no_thirst', label: 'پیاس بالکل نہ ہونا', remedies: {gelsemium: 5, pulsatilla: 4, apis: 4}},
      ],
    },
  ],
  diabetes_glands: [
    {
      id: 'dg_main',
      question: 'شوگر یا غدود کی علامات:',
      multiSelect: true,
      options: [
        {id: 'high_sugar', label: 'بڑھی ہوئی شوگر', remedies: {syzygium: 5, natrum_sulph: 4, insulin: 3, lactic_acid: 3}},
        {id: 'frequent_urine', label: 'بار بار پیشاب آنا', remedies: {syzygium: 4, natrum_sulph: 4, phosphoric_acid: 3}},
        {id: 'thyroid_hot', label: 'وزن کم ہونا اور گرمی لگنا', remedies: {iodum: 5, natrum_mur: 3}},
        {id: 'thyroid_cold', label: 'وزن بڑھنا اور سردی لگنا', remedies: {calcarea_carb: 5, graphites: 3}},
        {id: 'numb_feet', label: 'ہاتھ پاؤں سن ہونا', remedies: {kali_phos: 4, calcarea_phos: 3}},
        {id: 'burning_feet', label: 'پاؤں کے تلووں میں جلن', remedies: {sulphur: 5, kali_phos: 3}},
      ],
    },
  ],
  women_health: [
    {
      id: 'wh_main',
      question: 'خواتین کی علامات الگ الگ منتخب کریں:',
      multiSelect: true,
      options: [
        {id: 'heavy_bleed', label: 'ماہواری میں کثرتِ خون', remedies: {sabina: 5, murex: 4, calcarea_carb: 4, millefolium: 3}},
        {id: 'clots', label: 'خون کے لوتھڑے آنا', remedies: {sabina: 5, secale: 3, murex: 3}},
        {id: 'cramps', label: 'شدید اینٹھن اور کمر درد', remedies: {mag_phos: 5, colocynthis: 4, actaea_racemosa: 4}},
        {id: 'late', label: 'ماہواری دیر سے یا کم آنا', remedies: {pulsatilla: 5, sepia: 4, senecio: 3}},
        {id: 'bearing_down', label: 'رحم نیچے گرنے کا احساس', remedies: {sepia: 5, lilium_tig: 4, helonias: 4}},
        {id: 'leucorrhea', label: 'لیکوریا (سفید یا پیلا اخراج)', remedies: {sepia: 4, pulsatilla: 4, borax: 3, kreosotum: 3}},
      ],
    },
    {
      id: 'wh_mood',
      question: 'مزاجی کیفیت:',
      multiSelect: true,
      options: [
        {id: 'indifferent', label: 'گھر والوں سے بیزاری اور تنہائی', remedies: {sepia: 5, natrum_mur: 3}},
        {id: 'weepy', label: 'نرم دل اور جلدی رونا آنا', remedies: {pulsatilla: 5, ignatia: 3}},
        {id: 'irritable', label: 'ماہواری سے پہلے چڑچڑاپن', remedies: {lachesis: 4, chamomilla: 3, nux_vomica: 3}},
      ],
    },
  ],
  pregnancy_birth: [
    {
      id: 'pb_main',
      question: 'حمل یا زچگی کی علامات:',
      multiSelect: true,
      options: [
        {id: 'nausea', label: 'صبح کی متلی اور قے', remedies: {sepia: 4, ipecac: 4, lactic_acid: 4, colchicum: 3}},
        {id: 'anemia', label: 'خون کی کمی اور کمزوری', remedies: {ferrum_phos: 5, calcarea_phos: 4, kali_phos: 4}},
        {id: 'labor_pain', label: 'زچگی میں سست یا بے قاعدہ درد', remedies: {caulophyllum: 5, mag_phos: 4, kali_phos: 4}},
        {id: 'miscarriage_risk', label: 'اسقاط حمل کا اندیشہ', remedies: {sabina: 4, caulophyllum: 4, sepia: 3}},
      ],
    },
  ],
  children: [
    {
      id: 'ch_main',
      question: 'بچے کی ہر علامت الگ منتخب کریں:',
      multiSelect: true,
      options: [
        {id: 'teething_pain', label: 'دانت نکلنے کا درد و ضد', remedies: {chamomilla: 5, calcarea_phos: 4}},
        {id: 'teething_diarrhea', label: 'دانت نکلتے وقت اسہال', remedies: {podophyllum: 5, chamomilla: 4, mag_carb: 3}},
        {id: 'worms', label: 'پیٹ کے کیڑے اور ناک کھجانا', remedies: {cina: 5, natrum_phos: 4}},
        {id: 'milk_vomit', label: 'پھٹا ہوا دودھ قے کرنا', remedies: {aethusa: 5, calcarea_carb: 3}},
        {id: 'night_terror', label: 'رات کو ڈر کر جاگنا', remedies: {arsenicum_album: 4, opium: 4, aconitum: 4}},
        {id: 'slow_growth', label: 'کمزور قد اور سر پر پسینہ', remedies: {calcarea_carb: 5, calcarea_phos: 4, baryta_carb: 4}},
        {id: 'bedwetting', label: 'رات کو بستر میں پیشاب کرنا', remedies: {kreosotum: 4, plantago: 4, causticum: 4}},
      ],
    },
  ],
  male_health: [
    {
      id: 'mh_main',
      question: 'مردانہ یا پراسٹیٹ کی علامات:',
      multiSelect: true,
      options: [
        {id: 'night_urine', label: 'رات کو بار بار پیشاب', remedies: {sabal_serr: 5, conium: 4}},
        {id: 'weak_stream', label: 'پیشاب کی دھار کمزور ہونا', remedies: {sabal_serr: 4, conium: 4, clematis: 4}},
        {id: 'weakness', label: 'جسمانی اور اعصابی کمزوری', remedies: {agnus_castus: 5, caladium: 4, kali_phos: 4}},
      ],
    },
  ],
  injuries_firstaid: [
    {
      id: 'in_type',
      question: 'چوٹ یا حادثے کی نوعیت منتخب کریں:',
      multiSelect: true,
      options: [
        {id: 'blunt', label: 'گرنے یا ٹکر سے نیل اور دکھن', remedies: {arnica: 5, bellis_perennis: 3}},
        {id: 'nerve', label: 'اعصاب یا انگلی دبنے کی چوٹ', remedies: {hypericum: 5, arnica: 3}},
        {id: 'cut', label: 'کٹا یا کھلا زخم', remedies: {calendula: 5, staphysagria: 4}},
        {id: 'puncture', label: 'سوئی، کیل یا کانٹا چبھنا', remedies: {ledum: 5, hypericum: 3}},
        {id: 'bite', label: 'کیڑے یا ڈنگ کا کاٹنا', remedies: {ledum: 5, apis: 4, arsenicum_album: 3}},
        {id: 'burn', label: 'آگ یا گرم پانی سے جلنا', remedies: {cantharis: 5, calendula: 3}},
        {id: 'fracture', label: 'ہڈی کا ٹوٹنا یا موچ', remedies: {symphytum: 5, ruta: 5, calcarea_phos: 4}},
        {id: 'head', label: 'سر کی چوٹ', remedies: {arnica: 5, natrum_sulph: 5, helleborus: 3}},
      ],
    },
  ],
  cancer_nosodes: [
    {
      id: 'cn_main',
      question: 'اہم علامات یا تاریخ منتخب کریں:',
      multiSelect: true,
      options: [
        {id: 'hard_lump', label: 'سخت پتھر جیسی گلٹی', remedies: {conium: 5, carbo_animalis: 4, calcarea_fluor: 4}},
        {id: 'family_hist', label: 'خاندان میں کینسر یا ٹی بی کی تاریخ', remedies: {carcinosin: 5, tuberculinum: 4, bacillinum: 3}},
        {id: 'radiation', label: 'ریڈی ایشن کے بعد کمزوری یا قے', remedies: {radium_bromide: 5, cadmium_sulph: 5}},
        {id: 'weight_loss', label: 'مسلسل وزن گرنا اور نقاہت', remedies: {hydrastis: 5, arsenicum_album: 4}},
      ],
    },
  ],
};

// Atomic, category-scoped Repertory & Materia Medica checkboxes.
// Every single symptom is ONE checkbox, and pus / foul discharge / bleeding / burning
// ONLY appear on disease categories where they are clinically relevant (never on Headache!).

const PUS_CATEGORIES: Set<DiseaseCategoryId> = new Set([
  'dental_mouth',
  'ears',
  'eyes',
  'nose_throat',
  'skin_hair',
  'injuries_firstaid',
  'cancer_nosodes',
]);

const FOUL_DISCHARGE_CATEGORIES: Set<DiseaseCategoryId> = new Set([
  'ears',
  'nose_throat',
  'digestive_liver',
  'kidney_urinary',
  'skin_hair',
  'women_health',
  'fever_epidemic',
  'cancer_nosodes',
]);

const BAD_BREATH_CATEGORIES: Set<DiseaseCategoryId> = new Set([
  'dental_mouth',
  'nose_throat',
  'digestive_liver',
  'fever_epidemic',
]);

const BLEEDING_CATEGORIES: Set<DiseaseCategoryId> = new Set([
  'dental_mouth',
  'heart_blood',
  'digestive_liver',
  'kidney_urinary',
  'women_health',
  'pregnancy_birth',
  'injuries_firstaid',
  'cancer_nosodes',
]);

const NOSEBLEED_CATEGORIES: Set<DiseaseCategoryId> = new Set([
  'nose_throat',
  'heart_blood',
  'fever_epidemic',
]);

const BURNING_CATEGORIES: Set<DiseaseCategoryId> = new Set([
  'eyes',
  'nose_throat',
  'digestive_liver',
  'kidney_urinary',
  'skin_hair',
  'diabetes_glands',
  'women_health',
  'injuries_firstaid',
]);

const STITCHING_CATEGORIES: Set<DiseaseCategoryId> = new Set([
  'eyes',
  'ears',
  'nose_throat',
  'respiratory',
  'heart_blood',
  'digestive_liver',
  'bones_joints',
  'nerves_paralysis',
  'injuries_firstaid',
]);

const COMMON_TIME_THERMAL_MODALITIES: RepertorySymptom[] = [
  {id: 'um_night_worse', label: 'رات کو تکلیف میں اضافہ', category: 'modality', source: 'Kent Repertory', remedies: {mercurius: 3, arsenicum_album: 3, chamomilla: 2, syphilinum: 3, rhus_tox: 2}},
  {id: 'um_morning_worse', label: 'صبح جاگنے پر تکلیف زیادہ', category: 'modality', source: 'Boericke Materia Medica', remedies: {nux_vomica: 3, sulphur: 2, alumina: 2, bryonia: 2}},
  {id: 'um_evening_4_8', label: 'شام 4 سے 8 بجے تک شدت', category: 'modality', source: 'Hering Guiding Symptoms', remedies: {lycopodium: 5, helleborus: 2, pulsatilla: 2}},
  {id: 'um_midnight_1_3', label: 'آدھی رات 1 سے 3 بجے تکلیف بڑھنا', category: 'modality', source: 'Kent Repertory', remedies: {arsenicum_album: 4, kali_carb: 3}},
  {id: 'um_warm_better', label: 'گرم ٹکور سے سکون', category: 'modality', source: 'Phatak Repertory', remedies: {mag_phos: 3, arsenicum_album: 3, hepar_sulph: 3, rhus_tox: 3, silicea: 2}},
  {id: 'um_cold_pack_better', label: 'ٹھنڈی پٹی سے سکون', category: 'modality', source: 'Phatak Repertory', remedies: {apis: 3, glonoine: 3, natrum_mur: 2, ledum: 3}},
  {id: 'um_open_air_better', label: 'کھلی ٹھنڈی ہوا سے آرام', category: 'modality', source: 'Boericke Materia Medica', remedies: {pulsatilla: 4, apis: 2, sulphur: 2}},
  {id: 'um_pressure_better', label: 'سخت دبانے سے آرام', category: 'modality', source: 'Boenninghausen', remedies: {bryonia: 3, colocynthis: 3, mag_phos: 3, argentum_nitricum: 2}},
  {id: 'um_motion_worse', label: 'ہلکی سی حرکت سے درد بڑھنا', category: 'modality', source: 'Allen Keynotes', remedies: {bryonia: 4, belladonna: 2, colchicum: 2}},
  {id: 'um_rest_worse', label: 'آرام کے بعد پہلی حرکت پر اکڑن', category: 'modality', source: 'Allen Keynotes', remedies: {rhus_tox: 4, radium_bromide: 2}},
];

const COMMON_CONSTITUTION_MODALITIES: RepertorySymptom[] = [
  {id: 'um_thirstless', label: 'پیاس بالکل نہیں ہے', category: 'characteristic', source: 'Boericke Materia Medica', remedies: {pulsatilla: 4, gelsemium: 4, apis: 4, nux_moschata: 3}},
  {id: 'um_small_sips', label: 'بار بار تھوڑا تھوڑا پانی پینا', category: 'characteristic', source: 'Hahnemann Materia Medica Pura', remedies: {arsenicum_album: 5}},
  {id: 'um_large_thirst', label: 'زیادہ مقدار میں ٹھنڈے پانی کی پیاس', category: 'characteristic', source: 'Boericke Materia Medica', remedies: {bryonia: 4, phosphorus: 3, aconitum: 3, natrum_mur: 3}},
  {id: 'um_sweet_craving', label: 'میٹھی چیزوں کی شدید خواہش', category: 'characteristic', source: 'Boericke Materia Medica', remedies: {lycopodium: 4, argentum_nitricum: 4, sulphur: 3}},
  {id: 'um_grief', label: 'غم کے بعد بیماری کی شروعات', category: 'mental', source: 'Organon of Medicine (Hahnemann)', remedies: {ignatia: 5, natrum_mur: 4}},
  {id: 'um_anger', label: 'غصے کے بعد تکلیف بڑھنا', category: 'mental', source: 'Organon of Medicine (Hahnemann)', remedies: {staphysagria: 4, colocynthis: 4, chamomilla: 3}},
  {id: 'um_shock', label: 'ذہنی صدمے کے بعد بیماری', category: 'mental', source: 'Kent Repertory', remedies: {aconitum: 4, ignatia: 4, natrum_mur: 3}},
  {id: 'um_restless', label: 'بے حد بے چینی', category: 'mental', source: 'Kent Repertory', remedies: {arsenicum_album: 4, rhus_tox: 3, aconitum: 3}},
  {id: 'um_fear', label: 'شدید خوف یا گھبراہٹ', category: 'mental', source: 'Kent Repertory', remedies: {aconitum: 5, arsenicum_album: 3, argentum_nitricum: 3}},
  {id: 'um_irritable', label: 'چڑچڑاپن', category: 'mental', source: 'Allen Keynotes', remedies: {bryonia: 4, nux_vomica: 4, chamomilla: 4}},
  {id: 'um_desire_alone', label: 'اکیلے رہنے کی خواہش', category: 'mental', source: 'Allen Keynotes', remedies: {natrum_mur: 4, sepia: 4, bryonia: 3}},
  {id: 'um_weepy', label: 'جلدی رونا آنا', category: 'mental', source: 'Boericke Materia Medica', remedies: {pulsatilla: 5, ignatia: 3, phosphorus: 2}},
  {id: 'um_consolation_better', label: 'تسلی دینے سے سکون ملنا', category: 'mental', source: 'Boericke Materia Medica', remedies: {pulsatilla: 5, phosphorus: 3}},
];

export function getModalitiesForCategory(categoryId: DiseaseCategoryId): RepertorySymptom[] {
  const dischargeSpecific: RepertorySymptom[] = [];

  if (PUS_CATEGORIES.has(categoryId)) {
    dischargeSpecific.push({
      id: 'um_pus',
      label: 'پیپ موجود ہے',
      category: 'discharge_pain',
      source: 'ہومیوپیتھی یعنی علاج بالمثل — کلاسیکی اردو ہومیوپیتھک ماخذ',
      remedies: {hepar_sulph: 4, silicea: 4, mercurius: 3, calcarea_sulph: 3, myristica: 3},
    });
  }
  if (FOUL_DISCHARGE_CATEGORIES.has(categoryId)) {
    dischargeSpecific.push({
      id: 'um_foul_discharge',
      label: 'بدبودار اخراج',
      category: 'discharge_pain',
      source: 'Allen Keynotes',
      remedies: {mercurius: 4, baptisia: 4, pyrogenium: 3, psorinum: 3},
    });
  }
  if (BAD_BREATH_CATEGORIES.has(categoryId)) {
    dischargeSpecific.push({
      id: 'um_bad_breath',
      label: 'سانس میں بدبو',
      category: 'discharge_pain',
      source: 'Allen Keynotes',
      remedies: {mercurius: 4, nitric_acid: 3, kreosotum: 3},
    });
  }
  if (BLEEDING_CATEGORIES.has(categoryId)) {
    dischargeSpecific.push({
      id: 'um_bleeding',
      label: 'خون بہنا',
      category: 'discharge_pain',
      source: 'Nash Leaders',
      remedies: {phosphorus: 3, millefolium: 3, hamamelis: 3, ferrum_phos: 2, sabina: 2},
    });
  }
  if (NOSEBLEED_CATEGORIES.has(categoryId)) {
    dischargeSpecific.push({
      id: 'um_nosebleed',
      label: 'نکسیر پھوٹنا',
      category: 'discharge_pain',
      source: 'Nash Leaders',
      remedies: {phosphorus: 4, millefolium: 4, ferrum_phos: 3, hamamelis: 3},
    });
  }
  if (BURNING_CATEGORIES.has(categoryId)) {
    dischargeSpecific.push({
      id: 'um_burning_pain',
      label: 'آگ جیسی جلن کا احساس',
      category: 'discharge_pain',
      source: 'Kent Repertory',
      remedies: {arsenicum_album: 4, sulphur: 4, apis: 3, cantharis: 3},
    });
  }
  if (STITCHING_CATEGORIES.has(categoryId)) {
    dischargeSpecific.push({
      id: 'um_stitching_pain',
      label: 'سوئی چبھنے جیسا درد',
      category: 'discharge_pain',
      source: 'Hering Guiding Symptoms',
      remedies: {kali_carb: 4, hepar_sulph: 3, nitric_acid: 3, bryonia: 2},
    });
  }

  return [
    ...dischargeSpecific,
    ...COMMON_TIME_THERMAL_MODALITIES,
    ...COMMON_CONSTITUTION_MODALITIES,
  ];
}

export const UNIVERSAL_MODALITIES: RepertorySymptom[] = [
  ...COMMON_TIME_THERMAL_MODALITIES,
  ...COMMON_CONSTITUTION_MODALITIES,
];

export const GLOBAL_ONSET_CLARIFIER: DiagnosticQuestion = {
  id: 'global_onset_clarifier',
  question: 'تکلیف کس خاص وجہ کے بعد شروع ہوئی؟ (اختیاری)',
  helper: 'ملٹی اپشن سلیکشن: ہر لاگو ہونے والا چیک باکس الگ منتخب کریں۔',
  multiSelect: true,
  options: [
    {id: 'cold_wind', label: 'ٹھنڈی ہوا لگنے سے', remedies: {aconitum: 4, hepar_sulph: 4, causticum: 3}},
    {id: 'rain_damp', label: 'بارش میں بھیگنے سے', remedies: {rhus_tox: 5, dulcamara: 4}},
    {id: 'grief_shock', label: 'غم یا ذہنی صدمے کے بعد', remedies: {ignatia: 5, natrum_mur: 4}},
    {id: 'anger', label: 'غصے یا توہین کے بعد', remedies: {staphysagria: 5, colocynthis: 4}},
    {id: 'fatigue', label: 'زیادہ تھکاوٹ یا نیند کی کمی', remedies: {kali_phos: 4, cocculus: 4, nux_vomica: 3}},
    {id: 'weather_change', label: 'موسم کی تبدیلی پر', remedies: {tuberculinum: 4, dulcamara: 3, calcarea_phos: 3}},
    {id: 'fatty_food', label: 'چکنا یا بازاری کھانا کھانے سے', remedies: {pulsatilla: 5, nux_vomica: 3, arsenicum_album: 3}},
  ],
};
