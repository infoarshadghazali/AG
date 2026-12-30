import mtaScheduleRaw from './mtaSchedule.json';

export interface MtaProgrammeEntry {
  start: string;
  end: string;
  durationMin: number;
  title: string;
  description: string;
  category: string;
  languages: string;
  live: boolean;
  studio: string;
}

export interface MtaChannelInfo {
  id: number;
  slug: string;
  nameUr: string;
  nameEn: string;
  regionUr: string;
  languagesUr: string;
  descriptionUr: string;
  streamUrl: string;
  webLiveUrl: string;
}

export const MTA_CHANNELS: MtaChannelInfo[] = [
  {
    id: 1,
    slug: 'mta1',
    nameUr: 'ایم ٹی اے 1 (ورلڈ)',
    nameEn: 'MTA 1 World',
    regionUr: 'عالمی مرکزی نشریات (لندن)',
    languagesUr: 'اردو، انگریزی، عربی، فرانسیسی، جرمن، بنگالی',
    descriptionUr:
      'جماعتِ احمدیہ کا مرکزی عالمی چینل — حضورِ انور ایدہ اللہ تعالیٰ کے خطباتِ جمعہ، خطابات، ملاقاتیں، درسِ قرآن و حدیث اور فیضِ قرآنی براہِ راست۔',
    streamUrl:
      'https://dq1c55erlhlb2.cloudfront.net/out/v1/prod-mtai-live-shared/prod_mta1_world_main/prod_mta1_world_main-origin-v1/index-hls.m3u8',
    webLiveUrl: 'https://www.mta.tv/live/1',
  },
  {
    id: 6,
    slug: 'mta6',
    nameUr: 'ایم ٹی اے 6 (ایشیا / اردو)',
    nameEn: 'MTA 6 Asia',
    regionUr: 'پاکستان و ایشیا اردو ٹرانسمیشن',
    languagesUr: 'اردو',
    descriptionUr:
      'پاکستان اور برصغیر کے ناظرین کے لیے خصوصی اردو نشریات — خطبہ جمعہ اردو، راہِ ہدیٰ، احمدیت کے پیغام اور علمی پروگرام۔',
    streamUrl:
      'https://dq1c55erlhlb2.cloudfront.net/out/v1/prod-mtai-live-shared/prod_mta6_asia/prod_mta6_asia-origin-v1/index-hls.m3u8',
    webLiveUrl: 'https://www.mta.tv/live/6',
  },
  {
    id: 2,
    slug: 'mta2',
    nameUr: 'ایم ٹی اے 2 (یورپ)',
    nameEn: 'MTA 2 Europe',
    regionUr: 'یورپ و برطانیہ',
    languagesUr: 'انگریزی، جرمن، فرانسیسی، ہسپانوی، روسی',
    descriptionUr:
      'یورپین زبانوں اور انگریزی میں تربیتی پروگرام، حضورِ انور کے خطبات کا یورپی ترجمہ اور بین المذاہب مکالمے۔',
    streamUrl:
      'https://dq1c55erlhlb2.cloudfront.net/out/v1/prod-mtai-live-shared/prod_mta2_europe/prod_mta2_europe-origin-v1/index-hls.m3u8',
    webLiveUrl: 'https://www.mta.tv/live/2',
  },
  {
    id: 3,
    slug: 'mta3',
    nameUr: 'ایم ٹی اے 3 (العربیہ)',
    nameEn: 'MTA 3 Al-Arabia',
    regionUr: 'مشرقِ وسطیٰ و شمالی افریقہ',
    languagesUr: 'عربی',
    descriptionUr:
      'عربی دنیا کے لیے 24 گھنٹے خالص عربی نشریات — الحوار المباشر، خطبہ جمعہ عربی ترجمے کے ساتھ اور قرآنی مباحث۔',
    streamUrl:
      'https://dq1c55erlhlb2.cloudfront.net/out/v1/prod-mtai-live-shared/prod_mta3_alarabia/prod_mta3_alarabia-origin-v1/index-hls.m3u8',
    webLiveUrl: 'https://www.mta.tv/live/3',
  },
  {
    id: 4,
    slug: 'mta4',
    nameUr: 'ایم ٹی اے 4 (افریقہ انگریزی)',
    nameEn: 'MTA 4 Africa',
    regionUr: 'مشرقی و مغربی افریقہ',
    languagesUr: 'انگریزی، سواحلی، ہاؤسا',
    descriptionUr:
      'افریقہ کے لیے خصوصاً انگریزی و مقامی زبانوں میں تربیتی و روحانی پروگرام اور خطباتِ جمعہ۔',
    streamUrl:
      'https://dq1c55erlhlb2.cloudfront.net/out/v1/prod-mtai-live-shared/prod_mta4_africa/prod_mta4_africa-origin-v1/index-hls.m3u8',
    webLiveUrl: 'https://www.mta.tv/live/4',
  },
  {
    id: 5,
    slug: 'mta5',
    nameUr: 'ایم ٹی اے 5 (افریقہ فرانسیسی)',
    nameEn: 'MTA 5 Africa',
    regionUr: 'فرانکوفون افریقہ',
    languagesUr: 'فرانسیسی، یوروبا، افریقی زبانیں',
    descriptionUr:
      'مغربی افریقہ کے فرانسیسی بولنے والے ممالک کے لیے خصوصی روحانی نشریات۔',
    streamUrl:
      'https://dq1c55erlhlb2.cloudfront.net/out/v1/prod-mtai-live-shared/prod_mta5_africa/prod_mta5_africa-origin-v1/index-hls.m3u8',
    webLiveUrl: 'https://www.mta.tv/live/5',
  },
  {
    id: 7,
    slug: 'mta7',
    nameUr: 'ایم ٹی اے 7 (ایشیا بنگالی / انڈونیشی)',
    nameEn: 'MTA 7 Asia',
    regionUr: 'بنگلہ دیش، بھارت، انڈونیشیا',
    languagesUr: 'بنگالی، ہندی، تمل، انڈونیشین',
    descriptionUr:
      'بنگلہ دیش، بھارت اور جنوب مشرقی ایشیا کے لیے روحانی و علمی پروگرام۔',
    streamUrl:
      'https://dq1c55erlhlb2.cloudfront.net/out/v1/prod-mtai-live-shared/prod_mta7_asia/prod_mta7_asia-origin-v1/index-hls.m3u8',
    webLiveUrl: 'https://www.mta.tv/live/7',
  },
  {
    id: 8,
    slug: 'mta8',
    nameUr: 'ایم ٹی اے 8 (امریکہ)',
    nameEn: 'MTA 8 America',
    regionUr: 'شمالی و جنوبی امریکہ',
    languagesUr: 'انگریزی، ہسپانوی، اردو',
    descriptionUr:
      'امریکہ و کینیڈا کے اوقاتِ کار کے مطابق خطباتِ جمعہ اور خصوصی علمی و سائنسی نشریات۔',
    streamUrl:
      'https://dq1c55erlhlb2.cloudfront.net/out/v1/prod-mtai-live-shared/prod_mta8_america/prod_mta8_america-origin-v1/index-hls.m3u8',
    webLiveUrl: 'https://www.mta.tv/live/8',
  },
  {
    id: 9,
    slug: 'mta9',
    nameUr: 'ایم ٹی اے القرآن (24 گھنٹے تلاوت)',
    nameEn: "MTA Al-Qur'an",
    regionUr: 'عالمی 24/7 قرآنی چینل',
    languagesUr: 'عربی تلاوت مع اردو و انگریزی ترجمہ',
    descriptionUr:
      '24 گھنٹے مسلسل قرآنِ کریم کی خوش الحان تلاوت اور مختلف زبانوں میں مستند تراجم کی نشریات۔',
    streamUrl:
      'https://f42ea699f97a6efb405b9e69904430fe.4gfbw5.channel-assembly.mediatailor.eu-west-1.amazonaws.com/v1/channel/QuranLive/index.m3u8',
    webLiveUrl: 'https://www.mta.tv/live/9',
  },
];

export interface MtaKeyHighlight {
  id: string;
  titleUr: string;
  subtitleUr: string;
  timingUr: string;
  channelId: number;
}

export const MTA_KEY_HIGHLIGHTS: MtaKeyHighlight[] = [
  {
    id: 'khutba',
    titleUr: 'خطبہ جمعہ حضورِ انور ایدہ اللہ تعالیٰ',
    subtitleUr: 'حضرت مرزا مسرور احمد خلیفۃ المسیح الخامس ایدہ اللہ تعالیٰ بنصرہ العزیز (براہِ راست مبارک آباد اسلام آباد UK سے)',
    timingUr: 'ہر جمعہ 13:00 GMT (پاکستان 18:00 / موسمِ گرما 17:00) + 24 گھنٹے میں اعادہ',
    channelId: 1,
  },
  {
    id: 'this-week',
    titleUr: 'This Week With Huzoor / ملاقاتیں',
    subtitleUr: 'دنیا بھر کی جماعتوں، واقفینِ نو اور فیملیز کی حضورِ انور سے ملاقاتوں کی روح پرور رپورٹس',
    timingUr: 'یومیہ مختلف اوقات (MTA 1 و MTA 6 اردو)',
    channelId: 6,
  },
  {
    id: 'rah-e-huda',
    titleUr: 'راہِ ہدیٰ / سوال و جواب (Live QA)',
    subtitleUr: 'اسلام احمدیت، عقائد، تفسیر اور معاصر دینی سوالات کے براہِ راست علمی جوابات',
    timingUr: 'ہفتہ وار براہِ راست اور یومیہ نشریات',
    channelId: 1,
  },
  {
    id: 'quran-channel',
    titleUr: 'تلاوتِ قرآن مع ترجمہ حضرت خلیفۃ المسیح الرابعؒ',
    subtitleUr: 'مسلسل 24 گھنٹے قرآن مجید کی تلاوت، تجوید اور محاوراتی اردو ترجمہ',
    timingUr: '24/7 غیر منقطع نشریات (MTA القرآن)',
    channelId: 9,
  },
];

const MTA9_CONTINUOUS_SCHEDULE: MtaProgrammeEntry[] = Array.from({length: 24}, (_, hour) => {
  const start = `${String(hour).padStart(2, '0')}:00`;
  const end = hour === 23 ? '23:59' : `${String(hour + 1).padStart(2, '0')}:00`;
  const paraA = ((hour * 1) % 30) + 1;
  return {
    start,
    end,
    durationMin: 60,
    title: `Tilawat-ul-Qur'an (Para ${paraA}) — تلاوتِ قرآن مجید و ترجمہ`,
    description: `پارہ نمبر ${paraA} کی خوش الحان تلاوتِ قرآنِ کریم مع اردو ترجمہ حضرت خلیفۃ المسیح الرابعؒ و انگریزی ترجمہ۔`,
    category: 'Quran',
    languages: 'ARABIC, URDU, ENGLISH',
    live: hour === 13,
    studio: 'MTA Al-Quran Global',
  };
});

const SCHEDULE_MAP = mtaScheduleRaw as Record<string, MtaProgrammeEntry[]>;

export function getMtaScheduleForChannel(channelId: number): MtaProgrammeEntry[] {
  if (channelId === 9) return MTA9_CONTINUOUS_SCHEDULE;
  const list = SCHEDULE_MAP[String(channelId)];
  return Array.isArray(list) && list.length > 0 ? list : SCHEDULE_MAP['1'] || [];
}

function toMins(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  if (!Number.isFinite(h) || !Number.isFinite(m)) return -1;
  return h * 60 + m;
}

export function findCurrentAndNextProgramme(
  programmes: MtaProgrammeEntry[],
  now = new Date(),
): {currentIndex: number; nextIndex: number} {
  if (programmes.length === 0) return {currentIndex: -1, nextIndex: -1};
  const nowMins = now.getHours() * 60 + now.getMinutes();
  for (let i = 0; i < programmes.length; i++) {
    const s = toMins(programmes[i].start);
    let e = toMins(programmes[i].end);
    if (e <= s) e += 24 * 60;
    if (nowMins >= s && nowMins < e) {
      return {currentIndex: i, nextIndex: i + 1 < programmes.length ? i + 1 : 0};
    }
  }
  return {currentIndex: 0, nextIndex: programmes.length > 1 ? 1 : -1};
}

export function translateMtaCategoryUr(cat: string): string {
  const c = cat.toLowerCase();
  if (c.includes('sermon') || c.includes('khutba') || c.includes('friday')) return 'خطبہ و خطاب';
  if (c.includes('quran') || c.includes('tilawat') || c.includes('dars')) return 'قرآن و تفسیر';
  if (c.includes('news') || c.includes('world') || c.includes('huzoor')) return 'حضورِ انور و خبریں';
  if (c.includes('kids') || c.includes('children') || c.includes('waqf')) return 'بچوں و اطفال';
  if (c.includes('history') || c.includes('documentary')) return 'تاریخ و دستاویزی';
  if (c.includes('qa') || c.includes('talk') || c.includes('dialogue')) return 'سوال و جواب';
  return cat.trim() || 'تربیتی پروگرام';
}
