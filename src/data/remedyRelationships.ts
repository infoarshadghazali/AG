export interface RemedyRelationshipInfo {
  antidotes: string;
  inimical: string;
  followsWell: string;
}

// Classical homeopathic relationships verified from Clarke, Gibson Miller, Kent & Boericke
export const REMEDY_RELATIONSHIPS: Record<string, RemedyRelationshipInfo> = {
  aconitum: {
    antidotes: 'Acetic acid, Belladonna, Chamomilla, Coffea, Nux Vomica',
    inimical: 'کوئی سخت مخالف دوا معروف نہیں، تاہم تیز کھٹی اشیاء اور کافی اثر کم کرتی ہیں',
    followsWell: 'Belladonna, Bryonia, Hepar Sulph, Arnica, Sulphur',
  },
  apis: {
    antidotes: 'Cantharis, Ipecac, Lachesis, Natrum Mur, Ledum',
    inimical: 'Rhus Tox (آپس اور رس ٹاکس ہرگز ایک دوسرے کے فوری بعد نہ دیں)',
    followsWell: 'Natrum Mur, Arsenicum Album, Graphites, Hepar Sulph',
  },
  arnica: {
    antidotes: 'Camphor, Ipecac, Ignatia, Coffea',
    inimical: 'کٹی پھٹی کھلی جلد پر تیز مدر ٹنکچر لگانے سے پرہیز کریں',
    followsWell: 'Aconitum, Bryonia, Hypericum, Rhus Tox, Sulphuric Acid',
  },
  arsenicum_album: {
    antidotes: 'Camphor, China, Hepar Sulph, Ipecac, Nux Vomica, Veratrum',
    inimical: 'کوئی سخت مخالف نہیں؛ کافی اور الکحل اثر کو متاثر کر سکتے ہیں',
    followsWell: 'Carbo Veg, Phosphorus, Sulphur, Thuja, Lachesis',
  },
  belladonna: {
    antidotes: 'Camphor, Coffea, Hepar Sulph, Opium, Hyoscyamus, Pulsatilla',
    inimical: 'Dulcamara, Acetic Acid (سرکہ اور ڈلکامارہ بیلاڈونا کی غیر موافق ہیں)',
    followsWell: 'Calcarea Carb, China, Conium, Hepar Sulph, Lachesis, Stramonium',
  },
  bryonia: {
    antidotes: 'Aconitum, Chamomilla, Coffea, Ignatia, Nux Vomica, Rhus Tox',
    inimical: 'زیادہ وقفے کے بغیر بار بار بدل کر Rhus Tox لینا موزوں نہیں',
    followsWell: 'Alumina, Kali Carb, Lycopodium, Phosphorus, Rhus Tox, Sulphur',
  },
  calcarea_carb: {
    antidotes: 'Camphor, Bryonia, Nitric Acid, Nux Vomica, Sulphur',
    inimical: 'Kali Bichrom, Sulphur (تیز گرم مزاج کے دوران Sulphur سے فوراً پہلے یا بعد میں احتیاط)',
    followsWell: 'Belladonna, Lycopodium, Pulsatilla, Rhus Tox, Silicea',
  },
  causticum: {
    antidotes: 'Asafoetida, Coffea, Colocynthis, Dulcamara, Nux Vomica',
    inimical: 'Phosphorus (فاسفورس اور کاسٹکم ایک دوسرے کے سخت مخالف اثر رکھتی ہیں)',
    followsWell: 'Calcarea Carb, Graphites, Lycopodium, Pulsatilla, Sepia, Sulphur',
  },
  chamomilla: {
    antidotes: 'Aconitum, Coffea, Ignatia, Nux Vomica, Pulsatilla',
    inimical: 'تیز کافی اور ذہنی ہیجان پیدا کرنے والے محرکات',
    followsWell: 'Belladonna, Calcarea Carb, Magnesia Carb, Pulsatilla, Sulphur',
  },
  china: {
    antidotes: 'Arnica, Arsenicum Album, Carbo Veg, Ferrum, Ipecac, Nux Vomica',
    inimical: 'Digitalis, Selenium (چائنا کے فوری بعد سیلیمیم/ڈیجیٹیلس سے پرہیز)',
    followsWell: 'Arsenicum Album, Belladonna, Calcarea Phos, Carbo Veg, Ferrum',
  },
  coffea_cruda: {
    antidotes: 'Aconitum, Chamomilla, Ignatia, Nux Vomica, Pulsatilla',
    inimical: 'Cantharis, Causticum, Ignatia (زیادہ کافی کا استعمال تمام ادویات کا اثر کم کرتا ہے)',
    followsWell: 'Aconitum, Belladonna, Chamomilla, Nux Vomica',
  },
  colocynthis: {
    antidotes: 'Camphor, Causticum, Chamomilla, Coffea, Staphysagria',
    inimical: 'تیز مصالحے دار اور کھٹی اشیاء',
    followsWell: 'Chamomilla, Magnesia Phos, Mercurius, Staphysagria',
  },
  gelsemium: {
    antidotes: 'Atropine, China, Coffea, Digitalis, Nux Vomica',
    inimical: 'کوئی سخت مخالف دوا نہیں، لیکن آرام دہ نیند میں بے جا تکرار نہ کریں',
    followsWell: 'Baptisia, Bryonia, Kali Phos, Sepia, Silicea',
  },
  glonoine: {
    antidotes: 'Aconitum, Camphor, Coffea, Nux Vomica',
    inimical: 'تیز دھوپ، شراب اور گرم پانی سے سر دھونا',
    followsWell: 'Belladonna, Natrum Mur, Natrum Carb, Sanguinaria',
  },
  hepar_sulph: {
    antidotes: 'Acetic Acid, Belladonna, Chamomilla, Silicea',
    inimical: 'کوئی سخت مخالف دوا نہیں، البتہ ٹھنڈی ہوا اور برف سے شدید پرہیز ضروری ہے',
    followsWell: 'Belladonna, Calendula, Mercurius, Silicea, Spongia',
  },
  ignatia: {
    antidotes: 'Arnica, Camphor, Chamomilla, Cocculus, Coffea, Pulsatilla',
    inimical: 'Coffea, Nux Vomica, Tabacum (کافی اور تمباکو اگناشیا کا اثر زائل کرتے ہیں)',
    followsWell: 'Natrum Mur, Phosphoric Acid, Sepia, Sulphur',
  },
  iris_versicolor: {
    antidotes: 'Nux Vomica, Coffea, Camphor',
    inimical: 'میٹھی اور چکنی غذائیں تکلیف کو بڑھا سکتی ہیں',
    followsWell: 'Natrum Phos, Nux Vomica, Sanguinaria, Sepia',
  },
  kali_bichrom: {
    antidotes: 'Arsenicum Album, Lachesis, Pulsatilla',
    inimical: 'بیئر اور الکحل سے سخت پرہیز',
    followsWell: 'Antimonium Tart, Hepar Sulph, Hydrastis, Silicea',
  },
  kali_phos: {
    antidotes: 'Coffea, Camphor (بائیو کیمک طاقت 6X پر عمومی خوراکی پرہیز کافی ہے)',
    inimical: 'ذہنی دباؤ اور بے جا جاگنا اثر کم کرتے ہیں',
    followsWell: 'Ignatia, Natrum Mur, Magnesia Phos, Picric Acid',
  },
  lachesis: {
    antidotes: 'Arsenicum Album, Belladonna, Hepar Sulph, Mercurius, Nitric Acid',
    inimical: 'Acetic Acid, Ammonium Carb, Dulcamara, Nitric Acid',
    followsWell: 'Belladonna, Conium, Hepar Sulph, Lycopodium, Pulsatilla, Sepia',
  },
  lycopodium: {
    antidotes: 'Aconitum, Camphor, Causticum, Chamomilla, Coffea, Pulsatilla',
    inimical: 'Sulphur کے فوری بعد دینے کے بجائے پہلے Calcarea یا Pulsatilla کا وقفہ بہتر ہے',
    followsWell: 'Calcarea Carb, Chelidonium, Graphites, Lachesis, Pulsatilla, Sepia',
  },
  mag_phos: {
    antidotes: 'Belladonna, Gelsemium, Lachesis',
    inimical: 'ٹھنڈا پانی اور ٹھنڈی ہوا آرام کو زائل کرتے ہیں',
    followsWell: 'Colocynthis, Chamomilla, Kali Phos',
  },
  mercurius: {
    antidotes: 'Aurum, Belladonna, Hepar Sulph, Kali Iod, Nitric Acid, Sulphur',
    inimical: 'Silicea (مرکیوریس اور سیلیشیا کبھی ایک دوسرے کے فوری بعد نہ دیں)',
    followsWell: 'Belladonna, Hepar Sulph, Lachesis, Nitric Acid, Sulphur',
  },
  natrum_mur: {
    antidotes: 'Arsenicum Album, Camphor, Nux Vomica, Phosphorus, Spirits of Nitre',
    inimical: 'زیادہ نمک، تیز دھوپ اور جذباتی ہمدردی کی بھرمار',
    followsWell: 'Apis, Bryonia, Ignatia, Sepia, Sulphur',
  },
  nux_vomica: {
    antidotes: 'Aconitum, Belladonna, Camphor, Chamomilla, Cocculus, Coffea, Ignatia',
    inimical: 'Zincum (نکس وامیکا اور زنکم ایک دوسرے کے مخالف اثر رکھتی ہیں)',
    followsWell: 'Bryonia, Kali Carb, Lycopodium, Phosphorus, Sepia, Sulphur',
  },
  phosphorus: {
    antidotes: 'Coffea, Nux Vomica, Terebinthina',
    inimical: 'Causticum (فاسفورس اور کاسٹکم سخت مخالف دوائیں ہیں)',
    followsWell: 'Arsenicum Album, Carbo Veg, Kali Carb, Lycopodium, Sulphur',
  },
  pulsatilla: {
    antidotes: 'Chamomilla, Coffea, Ignatia, Nux Vomica, Sulphur',
    inimical: 'چکنی اور بھاری غذائیں اور گرم بند کمرے',
    followsWell: 'Apis, Kali Mur, Kali Sulph, Lycopodium, Sepia, Silicea',
  },
  rhus_tox: {
    antidotes: 'Belladonna, Bryonia, Camphor, Coffea, Sulphur',
    inimical: 'Apis (رس ٹاکس اور آپس ایک دوسرے کی شدید مخالف ہیں)',
    followsWell: 'Arnica, Bryonia, Calcarea Carb, Conium, Phosphorus',
  },
  sanguinaria: {
    antidotes: 'Belladonna, Camphor, Opium, Nux Vomica',
    inimical: 'تیز دھوپ اور شور سے شدید پرہیز ضروری ہے',
    followsWell: 'Belladonna, Iris Versicolor, Lycopodium, Sepia',
  },
  sepia: {
    antidotes: 'Aconitum, Antimonium Crud, Tartar Emetic, Spirits of Nitre',
    inimical: 'Lachesis اور Pulsatilla کو ساتھ ملا کر دینے سے پرہیز کریں',
    followsWell: 'Natrum Mur, Nux Vomica, Phosphorus, Sulphur, Tuberculinum',
  },
  silicea: {
    antidotes: 'Camphor, Fluoric Acid, Hepar Sulph',
    inimical: 'Mercurius (سیلیشیا اور مرکیوریس ایک دوسرے کی مخالف ہیں)',
    followsWell: 'Calcarea Carb, Hepar Sulph, Lycopodium, Pulsatilla, Thuja',
  },
  spigelia: {
    antidotes: 'Aurum, Camphor, Cocculus, Pulsatilla',
    inimical: 'تیز شور، جھٹکے اور تمباکو',
    followsWell: 'Arsenicum Album, Belladonna, Iris Versicolor, Kali Carb',
  },
  staphysagria: {
    antidotes: 'Camphor, Coffea',
    inimical: 'Ranunculus Bulb',
    followsWell: 'Causticum, Colocynthis, Ignatia, Thuja',
  },
  sulphur: {
    antidotes: 'Aconitum, Camphor, Chamomilla, China, Mercurius, Pulsatilla, Sepia',
    inimical: 'Lycopodium کے فوری بعد دینے میں احتیاط (پہلے وقفہ بہتر ہے)',
    followsWell: 'Aconitum, Arsenicum Album, Calcarea Carb, Lycopodium, Nux Vomica, Pulsatilla',
  },
  thuja: {
    antidotes: 'Camphor, Chamomilla, Cocculus, Mercurius, Pulsatilla, Sulphur',
    inimical: 'چائے اور پیاز زیادہ استعمال اثر کم کرتے ہیں',
    followsWell: 'Calcarea Carb, Medorrhinum, Mercurius, Nitric Acid, Silicea',
  },
};

export function getRemedyRelationships(
  remedyId: string,
  fallbackAntidotes?: string,
  fallbackComplementary?: string,
): RemedyRelationshipInfo {
  const known = REMEDY_RELATIONSHIPS[remedyId];
  if (known) {
    return known;
  }
  return {
    antidotes:
      fallbackAntidotes ?? 'Camphor, Coffea, کچا پیاز اور تیز خوشبو والی اشیاء (پودینہ/کافی)',
    inimical:
      'کلاسیکی لٹریچر میں کوئی براہِ راست شدید مخالف دوا درج نہیں؛ تاہم دو مختلف گہری دوائیں بغیر وقفے کے اکٹھی لینے سے گریز کریں۔',
    followsWell:
      fallbackComplementary ?? 'کیس کی تبدیلی اور علامات کے مطابق تکمیلی دوا معالج کے مشورے سے دیں۔',
  };
}
