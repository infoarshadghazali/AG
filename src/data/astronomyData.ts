export interface EclipseEvent {
  id: string;
  isoDate: string;
  displayDateUr: string;
  kind: 'solar' | 'lunar';
  typeUr: string;
  pakistanVisibilityUr: string;
  visibleInPakistan: boolean;
  durationTextUr: string;
  peakTimePkt: string;
  detailUr: string;
}

export const ECLIPSES_2026_2028: EclipseEvent[] = [
  {
    id: 'se_2026_02_17',
    isoDate: '2026-02-17',
    displayDateUr: '17 فروری 2026',
    kind: 'solar',
    typeUr: 'حلقہ نما سورج گرہن',
    pakistanVisibilityUr: 'پاکستان میں نظر نہیں آیا',
    visibleInPakistan: false,
    durationTextUr: '2 منٹ 20 سیکنڈ (عروج)',
    peakTimePkt: '05:12 PM PKT',
    detailUr: 'یہ حلقہ نما سورج گرہن انٹارکٹیکا اور جنوبی سمندر میں دیکھا گیا۔',
  },
  {
    id: 'le_2026_03_03',
    isoDate: '2026-03-03',
    displayDateUr: '3 مارچ 2026',
    kind: 'lunar',
    typeUr: 'مکمل چاند گرہن (بلڈ مون)',
    pakistanVisibilityUr: 'پاکستان میں جزوی/اختتامی منظر',
    visibleInPakistan: true,
    durationTextUr: '58 منٹ مکمل مرحلہ',
    peakTimePkt: '04:33 PM PKT',
    detailUr: 'طلوعِ قمر کے وقت مشرقی آسمان پر سرخ چاند کا اختتامی حصہ دیکھا جا سکا۔',
  },
  {
    id: 'se_2026_08_12',
    isoDate: '2026-08-12',
    displayDateUr: '12 اگست 2026',
    kind: 'solar',
    typeUr: 'مکمل سورج گرہن',
    pakistanVisibilityUr: 'پاکستان میں نظر نہیں آیا',
    visibleInPakistan: false,
    durationTextUr: '2 منٹ 18 سیکنڈ (مکمل)',
    peakTimePkt: '10:47 PM PKT',
    detailUr: 'اسپین، آئس لینڈ اور گرین لینڈ میں مکمل سورج گرہن دیکھا گیا۔',
  },
  {
    id: 'le_2026_08_28',
    isoDate: '2026-08-28',
    displayDateUr: '28 اگست 2026',
    kind: 'lunar',
    typeUr: 'گہرا جزوی چاند گرہن',
    pakistanVisibilityUr: 'پاکستان میں صبحِ صادق پر ہلکا ممکن',
    visibleInPakistan: false,
    durationTextUr: '3 گھنٹے 18 منٹ (جزوی)',
    peakTimePkt: '09:13 AM PKT',
    detailUr: 'امریکہ، یورپ اور افریقہ میں 93% چاند زمین کے سائے میں داخل ہوا۔',
  },
  {
    id: 'se_2027_02_06',
    isoDate: '2027-02-06',
    displayDateUr: '6 فروری 2027',
    kind: 'solar',
    typeUr: 'حلقہ نما سورج گرہن',
    pakistanVisibilityUr: 'پاکستان میں نظر نہیں آئے گا',
    visibleInPakistan: false,
    durationTextUr: '7 منٹ 51 سیکنڈ (عروج)',
    peakTimePkt: '09:00 PM PKT',
    detailUr: 'چلی، ارجنٹائن اور مغربی افریقہ میں سورج آگ کے حلقے جیسا نظر آئے گا۔',
  },
  {
    id: 'le_2027_02_20',
    isoDate: '2027-02-20',
    displayDateUr: '20 فروری 2027',
    kind: 'lunar',
    typeUr: 'نیم سایہ دار چاند گرہن',
    pakistanVisibilityUr: 'پاکستان میں رات کو قابلِ مشاہدہ',
    visibleInPakistan: true,
    durationTextUr: '4 گھنٹے 1 منٹ',
    peakTimePkt: '04:13 AM PKT',
    detailUr: 'زمین کے ہلکے سائے کی وجہ سے چاند کی چمک میں معمولی مگر دلچسپ مدھم پن آئے گا۔',
  },
  {
    id: 'se_2027_08_02',
    isoDate: '2027-08-02',
    displayDateUr: '2 اگست 2027',
    kind: 'solar',
    typeUr: 'تاریخی مکمل سورج گرہن',
    pakistanVisibilityUr: 'پاکستان میں جزوی سورج گرہن نظر آئے گا!',
    visibleInPakistan: true,
    durationTextUr: '6 منٹ 22 سیکنڈ (صدی کا طویل ترین)',
    peakTimePkt: '03:07 PM PKT',
    detailUr: 'مکہ مکرمہ، جدہ اور مصر میں مکمل اندھیرا چھا جائے گا؛ پاکستان بھر میں جزوی گرہن نظر آئے گا۔ حفاظتی چشمے کے بغیر کبھی نہ دیکھیں!',
  },
  {
    id: 'le_2027_08_17',
    isoDate: '2027-08-17',
    displayDateUr: '17 اگست 2027',
    kind: 'lunar',
    typeUr: 'نیم سایہ دار چاند گرہن',
    pakistanVisibilityUr: 'پاکستان میں نظر نہیں آئے گا',
    visibleInPakistan: false,
    durationTextUr: '3 گھنٹے 39 منٹ',
    peakTimePkt: '12:14 PM PKT',
    detailUr: 'یہ ہلکا چاند گرہن امریکہ اور بحرالکاہل کے علاقوں میں دیکھا جائے گا۔',
  },
  {
    id: 'le_2028_01_12',
    isoDate: '2028-01-12',
    displayDateUr: '12 جنوری 2028',
    kind: 'lunar',
    typeUr: 'جزوی چاند گرہن',
    pakistanVisibilityUr: 'پاکستان میں ہلکا اختتامی منظر',
    visibleInPakistan: true,
    durationTextUr: '56 منٹ (جزوی)',
    peakTimePkt: '09:13 AM PKT',
    detailUr: 'یورپ اور شمالی امریکہ میں واضح، پاکستان میں غروبِ قمر سے پہلے ہلکا امکان۔',
  },
  {
    id: 'se_2028_01_26',
    isoDate: '2028-01-26',
    displayDateUr: '26 جنوری 2028',
    kind: 'solar',
    typeUr: 'حلقہ نما سورج گرہن',
    pakistanVisibilityUr: 'پاکستان میں نظر نہیں آئے گا',
    visibleInPakistan: false,
    durationTextUr: '10 منٹ 27 سیکنڈ (عروج)',
    peakTimePkt: '08:08 PM PKT',
    detailUr: 'جنوبی امریکہ اور اسپین میں غیر معمولی طویل حلقہ نما سورج گرہن۔',
  },
  {
    id: 'le_2028_07_06',
    isoDate: '2028-07-06',
    displayDateUr: '6 جولائی 2028',
    kind: 'lunar',
    typeUr: 'جزوی چاند گرہن',
    pakistanVisibilityUr: 'پاکستان میں رات کو واضح نظر آئے گا',
    visibleInPakistan: true,
    durationTextUr: '2 گھنٹے 21 منٹ (جزوی)',
    peakTimePkt: '11:20 PM PKT',
    detailUr: 'یورپ، افریقہ اور پاکستان کے آسمان میں چاند کا تقریباً 39 فیصد حصہ گہرے سائے میں ڈوبے گا۔',
  },
  {
    id: 'se_2028_07_22',
    isoDate: '2028-07-22',
    displayDateUr: '22 جولائی 2028',
    kind: 'solar',
    typeUr: 'مکمل سورج گرہن',
    pakistanVisibilityUr: 'پاکستان میں نظر نہیں آئے گا',
    visibleInPakistan: false,
    durationTextUr: '5 منٹ 10 سیکنڈ (مکمل)',
    peakTimePkt: '07:56 AM PKT',
    detailUr: 'آسٹریلیا (سڈنی سمیت) اور نیوزی لینڈ میں مکمل سورج گرہن دیکھا جائے گا۔',
  },
];

export function getUpcomingEclipses(now: Date): {upcoming: EclipseEvent[]; recent: EclipseEvent[]} {
  const todayIso = now.toISOString().slice(0, 10);
  const upcoming = ECLIPSES_2026_2028.filter((e) => e.isoDate >= todayIso);
  const recent = ECLIPSES_2026_2028.filter((e) => e.isoDate < todayIso).reverse();
  return {upcoming, recent};
}

export interface SkyBody {
  id: string;
  nameUr: string;
  nameEn: string;
  type: 'star' | 'planet' | 'nebula';
  constellationUr: string;
  raHours: number; // 0..24
  decDeg: number; // -90..+90
  magnitude: number;
  distanceUr: string;
  color: string;
  detailUr: string;
}

export const SKY_BODIES: SkyBody[] = [
  {id: 'polaris', nameUr: 'قطبِ شمالی (قطب تارا)', nameEn: 'Polaris', type: 'star', constellationUr: 'دبِ اصغر (چھوٹا ریچھ)', raHours: 2.53, decDeg: 89.26, magnitude: 1.98, distanceUr: '433 نوری سال', color: '#FEF08A', detailUr: 'شمال کی سمت کی پہچان کے لیے صدیوں سے مسافروں اور ملاحوں کا رہنما تارا۔ آسمان میں اپنی جگہ تقریباً ساکن رہتا ہے۔'},
  {id: 'sirius', nameUr: 'شعریٰ یمانی (سب سے روشن تارا)', nameEn: 'Sirius', type: 'star', constellationUr: 'کلبِ اکبر', raHours: 6.75, decDeg: -16.72, magnitude: -1.46, distanceUr: '8.6 نوری سال', color: '#BAE6FD', detailUr: 'رات کے آسمان کا سب سے زیادہ چمکدار تارا۔ سردیوں کی راتوں میں جنوب کی سمت نیلی سفیدی کے ساتھ صاف دکھائی دیتا ہے۔'},
  {id: 'vega', nameUr: 'نسرِ واقع (ویگا)', nameEn: 'Vega', type: 'star', constellationUr: 'شلیاق (Lyra)', raHours: 18.62, decDeg: 38.78, magnitude: 0.03, distanceUr: '25 نوری سال', color: '#E0F2FE', detailUr: 'گرمیوں کی رات میں سر کے قریب چمکنے والا نیلا روشن تارا اور سمر ٹرائی اینگل کا حصہ۔'},
  {id: 'arcturus', nameUr: 'سماکِ رامح', nameEn: 'Arcturus', type: 'star', constellationUr: 'عوا (Boötes)', raHours: 14.26, decDeg: 19.18, magnitude: -0.05, distanceUr: '36.7 نوری سال', color: '#FDBA74', detailUr: 'نارنجی رنگت والا دیو ہیکل تارا جو شمالی آسمان کے روشن ترین ستاروں میں شمار ہوتا ہے۔'},
  {id: 'rigel', nameUr: 'رِجل الجبار', nameEn: 'Rigel', type: 'star', constellationUr: 'جبار (Orion)', raHours: 5.24, decDeg: -8.2, magnitude: 0.13, distanceUr: '860 نوری سال', color: '#93C5FD', detailUr: 'ہمارے سورج سے تقریباً ایک لاکھ گنا زیادہ روشن نیلا سپر جائنٹ تارا۔'},
  {id: 'betelgeuse', nameUr: 'یَد الجوزاء (منکب الجوزاء)', nameEn: 'Betelgeuse', type: 'star', constellationUr: 'جبار (Orion)', raHours: 5.92, decDeg: 7.41, magnitude: 0.5, distanceUr: '548 نوری سال', color: '#FCA5A5', detailUr: 'سرخی مائل دیو ہیکل تارا جو برجِ جبار کے کندھے پر واقع ہے۔'},
  {id: 'capella', nameUr: 'عیوق (کیپلا)', nameEn: 'Capella', type: 'star', constellationUr: 'ممسک الاعنہ', raHours: 5.28, decDeg: 45.99, magnitude: 0.08, distanceUr: '43 نوری سال', color: '#FDE68A', detailUr: 'سنہری چمک والا ستارہ جو پاکستان کے آسمان میں سال کے زیادہ تر مہینوں میں دکھائی دیتا ہے۔'},
  {id: 'procyon', nameUr: 'شعریٰ شامیہ', nameEn: 'Procyon', type: 'star', constellationUr: 'کلبِ اصغر', raHours: 7.65, decDeg: 5.22, magnitude: 0.34, distanceUr: '11.4 نوری سال', color: '#FEF9C3', detailUr: 'زمین کے قریب ترین روشن ستاروں میں سے ایک اور سردیوں کی مثلث کا رکن۔'},
  {id: 'altair', nameUr: 'نسرِ طائر', nameEn: 'Altair', type: 'star', constellationUr: 'عقاب (Aquila)', raHours: 19.85, decDeg: 8.87, magnitude: 0.77, distanceUr: '16.7 نوری سال', color: '#FFFFFF', detailUr: 'تیزی سے گردش کرنے والا سفید تارا جو گرمیوں اور خزاں میں صاف نظر آتا ہے۔'},
  {id: 'aldebaran', nameUr: 'الدبران', nameEn: 'Aldebaran', type: 'star', constellationUr: 'ثور (Taurus)', raHours: 4.6, decDeg: 16.51, magnitude: 0.86, distanceUr: '65 نوری سال', color: '#FB923C', detailUr: 'برجِ ثور کی سرخ آنکھ کہلانے والا مشہور تارا جس کے قریب پروین کا جھرمٹ ہے.'},
  {id: 'spica', nameUr: 'سماکِ اعزل', nameEn: 'Spica', type: 'star', constellationUr: 'سنبلہ (Virgo)', raHours: 13.42, decDeg: -11.16, magnitude: 0.97, distanceUr: '250 نوری سال', color: '#BFDBFE', detailUr: 'اسلامی فلکیات میں معروف روشن نیلا سفید دوہرا تارا۔'},
  {id: 'antares', nameUr: 'قلب العقرب', nameEn: 'Antares', type: 'star', constellationUr: 'عقرب (Scorpius)', raHours: 16.49, decDeg: -26.43, magnitude: 1.06, distanceUr: '550 نوری سال', color: '#F87171', detailUr: 'گرمیوں کی رات میں جنوبی افق پر مریخ جیسی سرخ چمک کے ساتھ چمکنے والا عظیم تارا۔'},
  {id: 'fomalhaut', nameUr: 'فم الحوت', nameEn: 'Fomalhaut', type: 'star', constellationUr: 'حوتِ جنوبی', raHours: 22.96, decDeg: -29.62, magnitude: 1.16, distanceUr: '25 نوری سال', color: '#E0F2FE', detailUr: 'خزاں کے جنوبی آسمان میں تنہا روشن تارا۔'},
  {id: 'deneb', nameUr: 'ذنب الدجاجہ', nameEn: 'Deneb', type: 'star', constellationUr: 'دجاجہ (Cygnus)', raHours: 20.69, decDeg: 45.28, magnitude: 1.25, distanceUr: '2600 نوری سال', color: '#F0F9FF', detailUr: 'انتہائی دور ہونے کے باوجود اپنی بے پناہ روشنی کے باعث بہت چمکدار نظر آتا ہے۔'},
  {id: 'regulus', nameUr: 'قلب الاسد', nameEn: 'Regulus', type: 'star', constellationUr: 'اسد (Leo)', raHours: 10.14, decDeg: 11.97, magnitude: 1.35, distanceUr: '79 نوری سال', color: '#DBEAFE', detailUr: 'برجِ اسد کا دل کہلانے والا روشن نیلا تارا۔'},
  {id: 'pleiades', nameUr: 'ثُریّا / پروین (سات بہنیں)', nameEn: 'Pleiades (M45)', type: 'nebula', constellationUr: 'ثور (Taurus)', raHours: 3.79, decDeg: 24.12, magnitude: 1.6, distanceUr: '444 نوری سال', color: '#7DD3FC', detailUr: 'خوبصورت کھلا ستاروں کا جھرمٹ جس کا ذکر قدیم عرب شاعری اور موسمی شناخت میں عام ہے۔'},
  {id: 'orion_neb', nameUr: 'سحابیۂ جبار (ستاروں کی نرسری)', nameEn: 'Orion Nebula (M42)', type: 'nebula', constellationUr: 'جبار (Orion)', raHours: 5.59, decDeg: -5.39, magnitude: 4.0, distanceUr: '1344 نوری سال', color: '#F0ABFC', detailUr: 'ایک عظیم بادل جہاں آج بھی نئے ستارے اور سیارے جنم لے رہے ہیں۔'},
  {id: 'jupiter', nameUr: 'سیارہ مشتری (Jupiter)', nameEn: 'Jupiter', type: 'planet', constellationUr: 'متحرک سیارہ', raHours: 7.2, decDeg: 22.1, magnitude: -2.4, distanceUr: 'تقریباً 40–50 نوری منٹ', color: '#FDE047', detailUr: 'نظامِ شمسی کا سب سے بڑا سیارہ۔ رات کے آسمان میں چاند اور زہرہ کے بعد عموماً سب سے روشن چمکتا ہے۔'},
  {id: 'venus', nameUr: 'سیارہ زہرہ (صبح/شام کا تارا)', nameEn: 'Venus', type: 'planet', constellationUr: 'متحرک سیارہ', raHours: 20.1, decDeg: -19.2, magnitude: -4.1, distanceUr: 'تقریباً 3–14 نوری منٹ', color: '#FEF9C3', detailUr: 'سورج اور چاند کے بعد آسمان کا روشن ترین جسم جو طلوعِ آفتاب سے قبل یا غروب کے فوراً بعد چمکتا ہے۔'},
  {id: 'saturn', nameUr: 'سیارہ زحل (چھلے والا)', nameEn: 'Saturn', type: 'planet', constellationUr: 'متحرک سیارہ', raHours: 0.4, decDeg: -0.5, magnitude: 0.8, distanceUr: 'تقریباً 80 نوری منٹ', color: '#FDE68A', detailUr: 'اپنے دلکش برفیلے چھلوں کی وجہ سے مشہور سیارہ؛ چھوٹی دوربین سے بھی چھلے نظر آتے ہیں۔'},
  {id: 'mars', nameUr: 'سیارہ مریخ (سرخ سیارہ)', nameEn: 'Mars', type: 'planet', constellationUr: 'متحرک سیارہ', raHours: 10.6, decDeg: 12.2, magnitude: 0.2, distanceUr: 'تقریباً 4–22 نوری منٹ', color: '#FB7185', detailUr: 'مٹی میں آئرن آکسائیڈ کی زیادتی کی وجہ سے آسمان میں واضح سرخ رنگت سے چمکتا ہے۔'},
];

export interface ProjectedSkyBody {
  body: SkyBody;
  altitudeDeg: number;
  azimuthDeg: number;
  /** Polar projection coordinates on a 0..200 circle (center 100,100) */
  x: number;
  y: number;
}

/** Local Sidereal Time (hours 0..24) + Alt/Az sky dome projection for the user's city & current time. */
export function projectSkyDome(latDeg: number, lonDeg: number, now: Date): ProjectedSkyBody[] {
  const jd = now.getTime() / 86400000 + 2440587.5;
  const d = jd - 2451545.0;
  const gmst = (18.697374558 + 24.06570982441908 * d) % 24;
  const lst = ((gmst + lonDeg / 15) % 24 + 24) % 24;
  const latRad = (latDeg * Math.PI) / 180;

  return SKY_BODIES.map((body) => {
    const haHours = ((lst - body.raHours) % 24 + 24) % 24;
    const haDeg = haHours * 15;
    const haRad = (haDeg * Math.PI) / 180;
    const decRad = (body.decDeg * Math.PI) / 180;

    const sinAlt = Math.sin(decRad) * Math.sin(latRad) + Math.cos(decRad) * Math.cos(latRad) * Math.cos(haRad);
    const altRad = Math.asin(Math.max(-1, Math.min(1, sinAlt)));
    const altDeg = (altRad * 180) / Math.PI;

    const cosAz = (Math.sin(decRad) - Math.sin(altRad) * Math.sin(latRad)) / (Math.cos(altRad) * Math.cos(latRad) || 1e-6);
    let azDeg = (Math.acos(Math.max(-1, Math.min(1, cosAz))) * 180) / Math.PI;
    if (Math.sin(haRad) > 0) azDeg = 360 - azDeg;

    // Map visible horizon (0..90 deg alt) onto radius 86..0
    const clampedAlt = Math.max(-5, altDeg);
    const r = ((90 - Math.max(0, clampedAlt)) / 90) * 84;
    const azRad = (azDeg * Math.PI) / 180;
    // North at top, East at left (sky-looking-up orientation)
    const x = 100 - r * Math.sin(azRad);
    const y = 100 - r * Math.cos(azRad);

    return {
      body,
      altitudeDeg: Math.round(altDeg),
      azimuthDeg: Math.round(azDeg),
      x: Number(x.toFixed(1)),
      y: Number(y.toFixed(1)),
    };
  }).filter((p) => p.altitudeDeg >= -2);
}
