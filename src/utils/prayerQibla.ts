import {PAKISTAN_CITIES, PakistanCity} from '../data/pakistanLocations';
export {PAKISTAN_CITIES};
export type {PakistanCity};

export function findNearestPakistanCity(lat: number, lon: number): PakistanCity {
  let best = PAKISTAN_CITIES[0];
  let bestDist = Number.POSITIVE_INFINITY;
  for (const c of PAKISTAN_CITIES) {
    const dLat = c.lat - lat;
    const dLon = c.lon - lon;
    const d = dLat * dLat + dLon * dLon;
    if (d < bestDist) {
      bestDist = d;
      best = c;
    }
  }
  return best;
}

export const ISLAMIC_MONTHS_UR = [
  'محرم الحرام',
  'صفر المظفر',
  'ربیع الاول',
  'ربیع الثانی',
  'جمادی الاول',
  'جمادی الثانی',
  'رجب المرجب',
  'شعبان المعظم',
  'رمضان المبارک',
  'شوال المکرم',
  'ذوالقعدہ',
  'ذوالحجہ',
] as const;

const URDU_WEEKDAYS = ['اتوار', 'پیر', 'منگل', 'بدھ', 'جمعرات', 'جمعہ', 'ہفتہ'] as const;

/** Tabular Hijri conversion fallback (Kuwaiti algorithm) — always positive Hijri years, never BC. */
function gregorianToHijriFallback(date: Date): {day: number; month: number; year: number} {
  let y = date.getFullYear();
  let m = date.getMonth() + 1;
  const d = date.getDate();
  if (m < 3) {
    y -= 1;
    m += 12;
  }
  const a = Math.floor(y / 100);
  const b = 2 - a + Math.floor(a / 4);
  const jd =
    Math.floor(365.25 * (y + 4716)) +
    Math.floor(30.6001 * (m + 1)) +
    d +
    b -
    1524;
  const l = jd - 1948440 + 10632;
  const n = Math.floor((l - 1) / 10631);
  const l1 = l - 10631 * n + 354;
  const j =
    Math.floor((10985 - l1) / 5316) * Math.floor((50 * l1) / 17719) +
    Math.floor(l1 / 5670) * Math.floor((43 * l1) / 15238);
  const l2 =
    l1 -
    Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) -
    Math.floor(j / 16) * Math.floor((15238 * j) / 43) +
    29;
  const month = Math.floor((24 * l2) / 709);
  const day = l2 - Math.floor((709 * month) / 24);
  const year = 30 * n + j - 30;
  return {day, month: Math.max(1, Math.min(12, month)), year};
}

export function getIslamicDateParts(date: Date): {
  weekdayUr: string;
  day: number;
  monthIndex: number;
  monthUr: string;
  year: number;
} {
  const weekdayUr = URDU_WEEKDAYS[date.getDay()] ?? '';
  let day = 0;
  let month = 0;
  let year = 0;

  try {
    const parts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', {
      day: 'numeric',
      month: 'numeric',
      year: 'numeric',
    }).formatToParts(date);
    day = Number(parts.find((p) => p.type === 'day')?.value ?? 0);
    month = Number(parts.find((p) => p.type === 'month')?.value ?? 0);
    year = Number(parts.find((p) => p.type === 'year')?.value ?? 0);
  } catch {
    // Fallback below
  }

  if (
    !Number.isFinite(day) || day < 1 || day > 30 ||
    !Number.isFinite(month) || month < 1 || month > 12 ||
    !Number.isFinite(year) || year < 1300 || year > 1700
  ) {
    const fb = gregorianToHijriFallback(date);
    day = fb.day;
    month = fb.month;
    year = fb.year;
  }

  const monthIndex = month - 1;
  return {
    weekdayUr,
    day,
    monthIndex,
    monthUr: ISLAMIC_MONTHS_UR[monthIndex] ?? 'رجب المرجب',
    year,
  };
}

export function formatIslamicDateUr(date: Date): string {
  const {weekdayUr, day, monthUr, year} = getIslamicDateParts(date);
  return `${weekdayUr}، ${day} ${monthUr} ${year}ھ`;
}

export function calculateBmi(weightKg: number, heightCm: number): {bmi: number; labelUr: string} | null {
  if (!weightKg || !heightCm || weightKg <= 0 || heightCm <= 0) return null;
  const hM = heightCm / 100;
  const bmi = Number((weightKg / (hM * hM)).toFixed(1));
  if (!Number.isFinite(bmi) || bmi <= 0) return null;
  const labelUr =
    bmi < 18.5 ? 'وزن کم' :
    bmi < 25 ? 'معتدل / صحت مند' :
    bmi < 30 ? 'وزن زیادہ' : 'موٹاپا (توجہ درکار)';
  return {bmi, labelUr};
}

export function calculateBmiFeetInches(
  weightKg: number,
  feet: number,
  inches: number
): {bmi: number; labelUr: string; heightMeters: number} | null {
  const totalInches = Math.max(0, feet) * 12 + Math.max(0, inches);
  if (!weightKg || weightKg <= 0 || totalInches <= 0) return null;
  const heightCm = totalInches * 2.54;
  const res = calculateBmi(weightKg, heightCm);
  if (!res) return null;
  return {...res, heightMeters: Number((heightCm / 100).toFixed(2))};
}

const KAABA_LAT = 21.4225;
const KAABA_LON = 39.8262;

const degToRad = (d: number) => (d * Math.PI) / 180;
const radToDeg = (r: number) => (r * 180) / Math.PI;
const fixAngle = (a: number) => ((a % 360) + 360) % 360;
const fixHour = (h: number) => ((h % 24) + 24) % 24;

export function calculateQiblaBearing(lat: number, lon: number): number {
  const phi1 = degToRad(lat);
  const phi2 = degToRad(KAABA_LAT);
  const dLon = degToRad(KAABA_LON - lon);
  const y = Math.sin(dLon);
  const x = Math.cos(phi1) * Math.tan(phi2) - Math.sin(phi1) * Math.cos(dLon);
  return Math.round(fixAngle(radToDeg(Math.atan2(y, x))));
}

export function getCardinalLabelUr(deg: number): string {
  const d = fixAngle(deg);
  if (d >= 337.5 || d < 22.5) return 'شمال (N)';
  if (d < 67.5) return 'شمال مشرق (NE)';
  if (d < 112.5) return 'مشرق (E)';
  if (d < 157.5) return 'جنوب مشرق (SE)';
  if (d < 202.5) return 'جنوب (S)';
  if (d < 247.5) return 'جنوب مغرب (SW)';
  if (d < 292.5) return 'مغرب (W)';
  return 'شمال مغرب (NW)';
}

export interface PrayerTimeEntry {
  key: 'fajr' | 'sunrise' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';
  labelUr: string;
  minutesFromMidnight: number;
  timeText: string;
}

export interface DailyPrayerSchedule {
  times: PrayerTimeEntry[];
  nextPrayer: PrayerTimeEntry;
  remainingText: string;
}

function julianDay(year: number, month: number, day: number): number {
  let y = year;
  let m = month;
  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  const A = Math.floor(y / 100);
  const B = 2 - A + Math.floor(A / 4);
  return (
    Math.floor(365.25 * (y + 4716)) +
    Math.floor(30.6001 * (m + 1)) +
    day +
    B -
    1524.5
  );
}

function sunPosition(jd: number): {declination: number; eqTimeHours: number} {
  const D = jd - 2451545.0;
  const g = fixAngle(357.529 + 0.98560028 * D);
  const q = fixAngle(280.459 + 0.98564736 * D);
  const L = fixAngle(
    q + 1.915 * Math.sin(degToRad(g)) + 0.02 * Math.sin(degToRad(2 * g))
  );
  const e = 23.439 - 0.00000036 * D;
  const raHours =
    fixAngle(
      radToDeg(
        Math.atan2(
          Math.cos(degToRad(e)) * Math.sin(degToRad(L)),
          Math.cos(degToRad(L))
        )
      )
    ) / 15;
  const eqTimeHours = q / 15 - fixHour(raHours);
  const dec = radToDeg(
    Math.asin(Math.sin(degToRad(e)) * Math.sin(degToRad(L)))
  );
  return {declination: dec, eqTimeHours: eqTimeHours > 12 ? eqTimeHours - 24 : eqTimeHours < -12 ? eqTimeHours + 24 : eqTimeHours};
}

function format12Hour(totalMinutes: number): string {
  const m = ((Math.round(totalMinutes) % 1440) + 1440) % 1440;
  const h24 = Math.floor(m / 60);
  const min = m % 60;
  const period = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${String(h12).padStart(2, '0')}:${String(min).padStart(2, '0')} ${period}`;
}

export function calculatePrayerSchedule(
  city: PakistanCity,
  now: Date
): DailyPrayerSchedule {
  const jd = julianDay(now.getFullYear(), now.getMonth() + 1, now.getDate());
  const {declination, eqTimeHours} = sunPosition(jd);
  const latRad = degToRad(city.lat);
  const decRad = degToRad(declination);

  const hourAngleForAlt = (altDeg: number): number => {
    const cosH =
      (Math.sin(degToRad(altDeg)) - Math.sin(latRad) * Math.sin(decRad)) /
      (Math.cos(latRad) * Math.cos(decRad));
    const clamped = Math.max(-1, Math.min(1, cosH));
    return radToDeg(Math.acos(clamped)) / 15;
  };

  // University of Islamic Sciences Karachi method (Fajr 18°, Isha 18°, Hanafi Asr factor 2)
  const noon = 12 + city.tzOffsetHours - city.lon / 15 - eqTimeHours;
  const fajrH = noon - hourAngleForAlt(-18);
  const sunriseH = noon - hourAngleForAlt(-0.833);
  const dhuhrH = noon + 1 / 60; // slight safety margin
  const asrAlt = radToDeg(
    Math.atan(1 / (2 + Math.tan(Math.abs(latRad - decRad))))
  );
  const asrH = noon + hourAngleForAlt(asrAlt);
  const maghribH = noon + hourAngleForAlt(-0.833);
  const ishaH = noon + hourAngleForAlt(-18);

  const raw: Array<[PrayerTimeEntry['key'], string, number]> = [
    ['fajr', 'فجر', fajrH * 60],
    ['sunrise', 'طلوع', sunriseH * 60],
    ['dhuhr', 'ظہر', dhuhrH * 60],
    ['asr', 'عصر', asrH * 60],
    ['maghrib', 'مغرب', maghribH * 60],
    ['isha', 'عشاء', ishaH * 60],
  ];

  const times: PrayerTimeEntry[] = raw.map(([key, labelUr, mins]) => {
    const rounded = ((Math.round(mins) % 1440) + 1440) % 1440;
    return {
      key,
      labelUr,
      minutesFromMidnight: rounded,
      timeText: format12Hour(rounded),
    };
  });

  const nowMins = now.getHours() * 60 + now.getMinutes();
  const fardPrayers = times.filter((t) => t.key !== 'sunrise');
  let nextPrayer = fardPrayers.find((t) => t.minutesFromMidnight > nowMins);
  let diffMins = 0;

  if (nextPrayer) {
    diffMins = nextPrayer.minutesFromMidnight - nowMins;
  } else {
    nextPrayer = times[0]; // Next day Fajr
    diffMins = 1440 - nowMins + nextPrayer.minutesFromMidnight;
  }

  const hrs = Math.floor(diffMins / 60);
  const mins = diffMins % 60;
  const remainingText =
    hrs > 0 ? `${hrs} گھنٹہ ${mins} منٹ باقی` : `${mins} منٹ باقی`;

  return {times, nextPrayer, remainingText};
}

export function getWeatherDescriptionUr(code: number): string {
  if (code === 0) return 'صاف اور روشن آسمان';
  if (code <= 3) return 'جزوی ابر آلود موسم';
  if (code <= 48) return 'دھند اور ہلکی کہر';
  if (code <= 67) return 'ہلکی تا درمیانی بارش';
  if (code <= 77) return 'سرد موسم / برفباری';
  if (code <= 82) return 'موسمی بوچھاڑیں';
  return 'گرج چمک کے ساتھ موسم';
}

export interface HealthAdvisory {
  titleUr: string;
  bodyUr: string;
}

export function buildWeatherAdvisory(
  tempC: number,
  humidity: number,
  uv: number
): HealthAdvisory {
  if (tempC >= 36) {
    return {
      titleUr: 'شدید گرمی اور لُو کی احتیاط:',
      bodyUr: 'پانی و او آر ایس کا زیادہ استعمال کریں، دوپہر کی تیز دھوپ سے بچیں اور سر ڈھانپ کر رکھیں۔',
    };
  }
  if (humidity <= 30) {
    return {
      titleUr: 'خشک ہوا کی احتیاط:',
      bodyUr: 'ہوا میں خشکی سے جلد اور گلا خشک ہو سکتا ہے؛ پانی زیادہ پئیں اور نیم گرم مشروب استعمال کریں۔',
    };
  }
  if (uv >= 7) {
    return {
      titleUr: 'تیز دھوپ (UV) کی احتیاط:',
      bodyUr: 'دھوپ میں نکلتے وقت چشمہ اور سوتی کپڑے استعمال کریں اور جسم میں پانی کی کمی نہ ہونے دیں۔',
    };
  }
  if (tempC <= 12) {
    return {
      titleUr: 'سرد موسم کی احتیاط:',
      bodyUr: 'گرم کپڑے پہنیں، گلے اور سینے کو ٹھنڈی ہوا سے بچائیں اور نیم گرم قہوہ یا یخنی مفید ہے۔',
    };
  }
  return {
    titleUr: 'معتدل موسم کا مشورہ:',
    bodyUr: 'آج کا موسم صحت کے لیے خوشگوار ہے؛ باقاعدہ چہل قدمی اور 8 گلاس صاف پانی کا ہدف برقرار رکھیں۔',
  };
}
