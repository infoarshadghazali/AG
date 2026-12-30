export interface SurahMeta {
  number: number;
  nameAr: string;
  nameUr: string;
  nameEn: string;
  ayahs: number;
  revelationUr: 'مکی' | 'مدنی';
  paraStart: number;
}

export interface ParaMeta {
  number: number;
  nameAr: string;
  nameUr: string;
  startSurah: number;
  startAyah: number;
  surahNumbers: number[];
}

export interface QuranWordGloss {
  ar: string;
  literalUr: string;
}

export interface QuranAyahItem {
  numberInSurah: number;
  arabic: string;
  literalUr: string; // Al-Munjid / word-by-word literal translation
  idiomaticUr: string; // Hazrat Mirza Tahir Ahmad (RA) Urdu translation
  words?: QuranWordGloss[];
  tsText?: string; // Tafsir-e-Kabir / Tafsir-e-Saghir Urdu text
  tsNotes?: string[]; // Bundled Urdu commentary notes (Hazrat Musleh Maud RA)
}

/** Real Mishary Rashid Alafasy full-Surah MP3 URLs (server8.mp3quran.net — public CORS-friendly CDN). */
export function getAlafasySurahAudioUrl(surahNumber: number): string {
  const padded = String(Math.max(1, Math.min(114, surahNumber))).padStart(3, '0');
  return `https://server8.mp3quran.net/afs/${padded}.mp3`;
}

/** Fallback Alafasy URL via Islamic Network CDN (bitrate 128). */
export function getAlafasySurahFallbackUrl(surahNumber: number): string {
  return `https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/${surahNumber}.mp3`;
}

export const QURAN_SURAHS: SurahMeta[] = [
  {number: 1, nameAr: 'الفاتحة', nameUr: 'الفاتحہ', nameEn: 'Al-Fatihah', ayahs: 7, revelationUr: 'مکی', paraStart: 1},
  {number: 2, nameAr: 'البقرة', nameUr: 'البقرہ', nameEn: 'Al-Baqarah', ayahs: 286, revelationUr: 'مدنی', paraStart: 1},
  {number: 3, nameAr: 'آل عمران', nameUr: 'آل عمران', nameEn: 'Aal-E-Imran', ayahs: 200, revelationUr: 'مدنی', paraStart: 3},
  {number: 4, nameAr: 'النساء', nameUr: 'النساء', nameEn: 'An-Nisa', ayahs: 176, revelationUr: 'مدنی', paraStart: 4},
  {number: 5, nameAr: 'المائدة', nameUr: 'المائدہ', nameEn: 'Al-Maidah', ayahs: 120, revelationUr: 'مدنی', paraStart: 6},
  {number: 6, nameAr: 'الأنعام', nameUr: 'الانعام', nameEn: 'Al-Anam', ayahs: 165, revelationUr: 'مکی', paraStart: 7},
  {number: 7, nameAr: 'الأعراف', nameUr: 'الاعراف', nameEn: 'Al-Araf', ayahs: 206, revelationUr: 'مکی', paraStart: 8},
  {number: 8, nameAr: 'الأنفال', nameUr: 'الانفال', nameEn: 'Al-Anfal', ayahs: 75, revelationUr: 'مدنی', paraStart: 9},
  {number: 9, nameAr: 'التوبة', nameUr: 'التوبہ', nameEn: 'At-Tawbah', ayahs: 129, revelationUr: 'مدنی', paraStart: 10},
  {number: 10, nameAr: 'يونس', nameUr: 'یونس', nameEn: 'Yunus', ayahs: 109, revelationUr: 'مکی', paraStart: 11},
  {number: 11, nameAr: 'هود', nameUr: 'ہود', nameEn: 'Hud', ayahs: 123, revelationUr: 'مکی', paraStart: 11},
  {number: 12, nameAr: 'يوسف', nameUr: 'یوسف', nameEn: 'Yusuf', ayahs: 111, revelationUr: 'مکی', paraStart: 12},
  {number: 13, nameAr: 'الرعد', nameUr: 'الرعد', nameEn: 'Ar-Rad', ayahs: 43, revelationUr: 'مدنی', paraStart: 13},
  {number: 14, nameAr: 'ابراهيم', nameUr: 'ابراہیم', nameEn: 'Ibrahim', ayahs: 52, revelationUr: 'مکی', paraStart: 13},
  {number: 15, nameAr: 'الحجر', nameUr: 'الحجر', nameEn: 'Al-Hijr', ayahs: 99, revelationUr: 'مکی', paraStart: 14},
  {number: 16, nameAr: 'النحل', nameUr: 'النحل', nameEn: 'An-Nahl', ayahs: 128, revelationUr: 'مکی', paraStart: 14},
  {number: 17, nameAr: 'الإسراء', nameUr: 'الاسراء (بنی اسرائیل)', nameEn: 'Al-Isra', ayahs: 111, revelationUr: 'مکی', paraStart: 15},
  {number: 18, nameAr: 'الكهف', nameUr: 'الکہف', nameEn: 'Al-Kahf', ayahs: 110, revelationUr: 'مکی', paraStart: 15},
  {number: 19, nameAr: 'مريم', nameUr: 'مریم', nameEn: 'Maryam', ayahs: 98, revelationUr: 'مکی', paraStart: 16},
  {number: 20, nameAr: 'طه', nameUr: 'طٰہٰ', nameEn: 'Ta-Ha', ayahs: 135, revelationUr: 'مکی', paraStart: 16},
  {number: 21, nameAr: 'الأنبياء', nameUr: 'الانبیاء', nameEn: 'Al-Anbiya', ayahs: 112, revelationUr: 'مکی', paraStart: 17},
  {number: 22, nameAr: 'الحج', nameUr: 'الحج', nameEn: 'Al-Hajj', ayahs: 78, revelationUr: 'مدنی', paraStart: 17},
  {number: 23, nameAr: 'المؤمنون', nameUr: 'المؤمنون', nameEn: 'Al-Muminun', ayahs: 118, revelationUr: 'مکی', paraStart: 18},
  {number: 24, nameAr: 'النور', nameUr: 'النور', nameEn: 'An-Nur', ayahs: 64, revelationUr: 'مدنی', paraStart: 18},
  {number: 25, nameAr: 'الفرقان', nameUr: 'الفرقان', nameEn: 'Al-Furqan', ayahs: 77, revelationUr: 'مکی', paraStart: 18},
  {number: 26, nameAr: 'الشعراء', nameUr: 'الشعراء', nameEn: 'Ash-Shuara', ayahs: 227, revelationUr: 'مکی', paraStart: 19},
  {number: 27, nameAr: 'النمل', nameUr: 'النمل', nameEn: 'An-Naml', ayahs: 93, revelationUr: 'مکی', paraStart: 19},
  {number: 28, nameAr: 'القصص', nameUr: 'القصص', nameEn: 'Al-Qasas', ayahs: 88, revelationUr: 'مکی', paraStart: 20},
  {number: 29, nameAr: 'العنكبوت', nameUr: 'العنکبوت', nameEn: 'Al-Ankabut', ayahs: 69, revelationUr: 'مکی', paraStart: 20},
  {number: 30, nameAr: 'الروم', nameUr: 'الروم', nameEn: 'Ar-Rum', ayahs: 60, revelationUr: 'مکی', paraStart: 21},
  {number: 31, nameAr: 'لقمان', nameUr: 'لقمان', nameEn: 'Luqman', ayahs: 34, revelationUr: 'مکی', paraStart: 21},
  {number: 32, nameAr: 'السجدة', nameUr: 'السجدہ', nameEn: 'As-Sajdah', ayahs: 30, revelationUr: 'مکی', paraStart: 21},
  {number: 33, nameAr: 'الأحزاب', nameUr: 'الاحزاب', nameEn: 'Al-Ahzab', ayahs: 73, revelationUr: 'مدنی', paraStart: 21},
  {number: 34, nameAr: 'سبإ', nameUr: 'سبا', nameEn: 'Saba', ayahs: 54, revelationUr: 'مکی', paraStart: 22},
  {number: 35, nameAr: 'فاطر', nameUr: 'فاطر', nameEn: 'Fatir', ayahs: 45, revelationUr: 'مکی', paraStart: 22},
  {number: 36, nameAr: 'يس', nameUr: 'یٰسٓ', nameEn: 'Ya-Sin', ayahs: 83, revelationUr: 'مکی', paraStart: 22},
  {number: 37, nameAr: 'الصافات', nameUr: 'الصافات', nameEn: 'As-Saffat', ayahs: 182, revelationUr: 'مکی', paraStart: 23},
  {number: 38, nameAr: 'ص', nameUr: 'صٓ', nameEn: 'Sad', ayahs: 88, revelationUr: 'مکی', paraStart: 23},
  {number: 39, nameAr: 'الزمر', nameUr: 'الزمر', nameEn: 'Az-Zumar', ayahs: 75, revelationUr: 'مکی', paraStart: 23},
  {number: 40, nameAr: 'غافر', nameUr: 'غافر (المومن)', nameEn: 'Ghafir', ayahs: 85, revelationUr: 'مکی', paraStart: 24},
  {number: 41, nameAr: 'فصلت', nameUr: 'فصلت (حم سجدہ)', nameEn: 'Fussilat', ayahs: 54, revelationUr: 'مکی', paraStart: 24},
  {number: 42, nameAr: 'الشورى', nameUr: 'الشوریٰ', nameEn: 'Ash-Shura', ayahs: 53, revelationUr: 'مکی', paraStart: 25},
  {number: 43, nameAr: 'الزخرف', nameUr: 'الزخرف', nameEn: 'Az-Zukhruf', ayahs: 89, revelationUr: 'مکی', paraStart: 25},
  {number: 44, nameAr: 'الدخان', nameUr: 'الدخان', nameEn: 'Ad-Dukhan', ayahs: 59, revelationUr: 'مکی', paraStart: 25},
  {number: 45, nameAr: 'الجاثية', nameUr: 'الجاثیہ', nameEn: 'Al-Jathiyah', ayahs: 37, revelationUr: 'مکی', paraStart: 25},
  {number: 46, nameAr: 'الأحقاف', nameUr: 'الاحقاف', nameEn: 'Al-Ahqaf', ayahs: 35, revelationUr: 'مکی', paraStart: 26},
  {number: 47, nameAr: 'محمد', nameUr: 'محمد', nameEn: 'Muhammad', ayahs: 38, revelationUr: 'مدنی', paraStart: 26},
  {number: 48, nameAr: 'الفتح', nameUr: 'الفتح', nameEn: 'Al-Fath', ayahs: 29, revelationUr: 'مدنی', paraStart: 26},
  {number: 49, nameAr: 'الحجرات', nameUr: 'الحجرات', nameEn: 'Al-Hujurat', ayahs: 18, revelationUr: 'مدنی', paraStart: 26},
  {number: 50, nameAr: 'ق', nameUr: 'قٓ', nameEn: 'Qaf', ayahs: 45, revelationUr: 'مکی', paraStart: 26},
  {number: 51, nameAr: 'الذاريات', nameUr: 'الذاریات', nameEn: 'Adh-Dhariyat', ayahs: 60, revelationUr: 'مکی', paraStart: 26},
  {number: 52, nameAr: 'الطور', nameUr: 'الطور', nameEn: 'At-Tur', ayahs: 49, revelationUr: 'مکی', paraStart: 27},
  {number: 53, nameAr: 'النجم', nameUr: 'النجم', nameEn: 'An-Najm', ayahs: 62, revelationUr: 'مکی', paraStart: 27},
  {number: 54, nameAr: 'القمر', nameUr: 'القمر', nameEn: 'Al-Qamar', ayahs: 55, revelationUr: 'مکی', paraStart: 27},
  {number: 55, nameAr: 'الرحمن', nameUr: 'الرحمٰن', nameEn: 'Ar-Rahman', ayahs: 78, revelationUr: 'مدنی', paraStart: 27},
  {number: 56, nameAr: 'الواقعة', nameUr: 'الواقعہ', nameEn: 'Al-Waqiah', ayahs: 96, revelationUr: 'مکی', paraStart: 27},
  {number: 57, nameAr: 'الحديد', nameUr: 'الحدید', nameEn: 'Al-Hadid', ayahs: 29, revelationUr: 'مدنی', paraStart: 27},
  {number: 58, nameAr: 'المجادلة', nameUr: 'المجادلہ', nameEn: 'Al-Mujadila', ayahs: 22, revelationUr: 'مدنی', paraStart: 28},
  {number: 59, nameAr: 'الحشر', nameUr: 'الحشر', nameEn: 'Al-Hashr', ayahs: 24, revelationUr: 'مدنی', paraStart: 28},
  {number: 60, nameAr: 'الممتحنة', nameUr: 'الممتحنہ', nameEn: 'Al-Mumtahanah', ayahs: 13, revelationUr: 'مدنی', paraStart: 28},
  {number: 61, nameAr: 'الصف', nameUr: 'الصف', nameEn: 'As-Saff', ayahs: 14, revelationUr: 'مدنی', paraStart: 28},
  {number: 62, nameAr: 'الجمعة', nameUr: 'الجمعہ', nameEn: 'Al-Jumuah', ayahs: 11, revelationUr: 'مدنی', paraStart: 28},
  {number: 63, nameAr: 'المنافقون', nameUr: 'المنافقون', nameEn: 'Al-Munafiqun', ayahs: 11, revelationUr: 'مدنی', paraStart: 28},
  {number: 64, nameAr: 'التغابن', nameUr: 'التغابن', nameEn: 'At-Taghabun', ayahs: 18, revelationUr: 'مدنی', paraStart: 28},
  {number: 65, nameAr: 'الطلاق', nameUr: 'الطلاق', nameEn: 'At-Talaq', ayahs: 12, revelationUr: 'مدنی', paraStart: 28},
  {number: 66, nameAr: 'التحريم', nameUr: 'التحریم', nameEn: 'At-Tahrim', ayahs: 12, revelationUr: 'مدنی', paraStart: 28},
  {number: 67, nameAr: 'الملك', nameUr: 'الملک', nameEn: 'Al-Mulk', ayahs: 30, revelationUr: 'مکی', paraStart: 29},
  {number: 68, nameAr: 'القلم', nameUr: 'القلم', nameEn: 'Al-Qalam', ayahs: 52, revelationUr: 'مکی', paraStart: 29},
  {number: 69, nameAr: 'الحاقة', nameUr: 'الحاقہ', nameEn: 'Al-Haqqah', ayahs: 52, revelationUr: 'مکی', paraStart: 29},
  {number: 70, nameAr: 'المعارج', nameUr: 'المعارج', nameEn: 'Al-Maarij', ayahs: 44, revelationUr: 'مکی', paraStart: 29},
  {number: 71, nameAr: 'نوح', nameUr: 'نوح', nameEn: 'Nuh', ayahs: 28, revelationUr: 'مکی', paraStart: 29},
  {number: 72, nameAr: 'الجن', nameUr: 'الجن', nameEn: 'Al-Jinn', ayahs: 28, revelationUr: 'مکی', paraStart: 29},
  {number: 73, nameAr: 'المزمل', nameUr: 'المزمل', nameEn: 'Al-Muzzammil', ayahs: 20, revelationUr: 'مکی', paraStart: 29},
  {number: 74, nameAr: 'المدثر', nameUr: 'المدثر', nameEn: 'Al-Muddaththir', ayahs: 56, revelationUr: 'مکی', paraStart: 29},
  {number: 75, nameAr: 'القيامة', nameUr: 'القیامہ', nameEn: 'Al-Qiyamah', ayahs: 40, revelationUr: 'مکی', paraStart: 29},
  {number: 76, nameAr: 'الإنسان', nameUr: 'الدہر (الانسان)', nameEn: 'Al-Insan', ayahs: 31, revelationUr: 'مدنی', paraStart: 29},
  {number: 77, nameAr: 'المرسلات', nameUr: 'المرسلات', nameEn: 'Al-Mursalat', ayahs: 50, revelationUr: 'مکی', paraStart: 29},
  {number: 78, nameAr: 'النبأ', nameUr: 'النبا', nameEn: 'An-Naba', ayahs: 40, revelationUr: 'مکی', paraStart: 30},
  {number: 79, nameAr: 'النازعات', nameUr: 'النازعات', nameEn: 'An-Naziat', ayahs: 46, revelationUr: 'مکی', paraStart: 30},
  {number: 80, nameAr: 'عبس', nameUr: 'عبس', nameEn: 'Abasa', ayahs: 42, revelationUr: 'مکی', paraStart: 30},
  {number: 81, nameAr: 'التكوير', nameUr: 'التکویر', nameEn: 'At-Takwir', ayahs: 29, revelationUr: 'مکی', paraStart: 30},
  {number: 82, nameAr: 'الانفطار', nameUr: 'الانفطار', nameEn: 'Al-Infitar', ayahs: 19, revelationUr: 'مکی', paraStart: 30},
  {number: 83, nameAr: 'المطففين', nameUr: 'المطففین', nameEn: 'Al-Mutaffifin', ayahs: 36, revelationUr: 'مکی', paraStart: 30},
  {number: 84, nameAr: 'الانشقاق', nameUr: 'الانشقاق', nameEn: 'Al-Inshiqaq', ayahs: 25, revelationUr: 'مکی', paraStart: 30},
  {number: 85, nameAr: 'البروج', nameUr: 'البروج', nameEn: 'Al-Buruj', ayahs: 22, revelationUr: 'مکی', paraStart: 30},
  {number: 86, nameAr: 'الطارق', nameUr: 'الطارق', nameEn: 'At-Tariq', ayahs: 17, revelationUr: 'مکی', paraStart: 30},
  {number: 87, nameAr: 'الأعلى', nameUr: 'الاعلیٰ', nameEn: 'Al-Ala', ayahs: 19, revelationUr: 'مکی', paraStart: 30},
  {number: 88, nameAr: 'الغاشية', nameUr: 'الغاشیہ', nameEn: 'Al-Ghashiyah', ayahs: 26, revelationUr: 'مکی', paraStart: 30},
  {number: 89, nameAr: 'الفجر', nameUr: 'الفجر', nameEn: 'Al-Fajr', ayahs: 30, revelationUr: 'مکی', paraStart: 30},
  {number: 90, nameAr: 'البلد', nameUr: 'البلد', nameEn: 'Al-Balad', ayahs: 20, revelationUr: 'مکی', paraStart: 30},
  {number: 91, nameAr: 'الشمس', nameUr: 'الشمس', nameEn: 'Ash-Shams', ayahs: 15, revelationUr: 'مکی', paraStart: 30},
  {number: 92, nameAr: 'الليل', nameUr: 'اللیل', nameEn: 'Al-Layl', ayahs: 21, revelationUr: 'مکی', paraStart: 30},
  {number: 93, nameAr: 'الضحى', nameUr: 'الضحیٰ', nameEn: 'Ad-Duha', ayahs: 11, revelationUr: 'مکی', paraStart: 30},
  {number: 94, nameAr: 'الشرح', nameUr: 'الم نشرح', nameEn: 'Ash-Sharh', ayahs: 8, revelationUr: 'مکی', paraStart: 30},
  {number: 95, nameAr: 'التين', nameUr: 'التین', nameEn: 'At-Tin', ayahs: 8, revelationUr: 'مکی', paraStart: 30},
  {number: 96, nameAr: 'العلق', nameUr: 'العلق', nameEn: 'Al-Alaq', ayahs: 19, revelationUr: 'مکی', paraStart: 30},
  {number: 97, nameAr: 'القدر', nameUr: 'القدر', nameEn: 'Al-Qadr', ayahs: 5, revelationUr: 'مکی', paraStart: 30},
  {number: 98, nameAr: 'البينة', nameUr: 'البینہ', nameEn: 'Al-Bayyinah', ayahs: 8, revelationUr: 'مدنی', paraStart: 30},
  {number: 99, nameAr: 'الزلزلة', nameUr: 'الزلزال', nameEn: 'Az-Zalzalah', ayahs: 8, revelationUr: 'مدنی', paraStart: 30},
  {number: 100, nameAr: 'العاديات', nameUr: 'العادیات', nameEn: 'Al-Adiyat', ayahs: 11, revelationUr: 'مکی', paraStart: 30},
  {number: 101, nameAr: 'القارعة', nameUr: 'القارعہ', nameEn: 'Al-Qariah', ayahs: 11, revelationUr: 'مکی', paraStart: 30},
  {number: 102, nameAr: 'التكاثر', nameUr: 'التکاثر', nameEn: 'At-Takathur', ayahs: 8, revelationUr: 'مکی', paraStart: 30},
  {number: 103, nameAr: 'العصر', nameUr: 'العصر', nameEn: 'Al-Asr', ayahs: 3, revelationUr: 'مکی', paraStart: 30},
  {number: 104, nameAr: 'الهمزة', nameUr: 'الہمزہ', nameEn: 'Al-Humazah', ayahs: 9, revelationUr: 'مکی', paraStart: 30},
  {number: 105, nameAr: 'الفيل', nameUr: 'الفیل', nameEn: 'Al-Fil', ayahs: 5, revelationUr: 'مکی', paraStart: 30},
  {number: 106, nameAr: 'قريش', nameUr: 'قریش', nameEn: 'Quraysh', ayahs: 4, revelationUr: 'مکی', paraStart: 30},
  {number: 107, nameAr: 'الماعون', nameUr: 'الماعون', nameEn: 'Al-Maun', ayahs: 7, revelationUr: 'مکی', paraStart: 30},
  {number: 108, nameAr: 'الكوثر', nameUr: 'الکوثر', nameEn: 'Al-Kawthar', ayahs: 3, revelationUr: 'مکی', paraStart: 30},
  {number: 109, nameAr: 'الكافرون', nameUr: 'الکافرون', nameEn: 'Al-Kafirun', ayahs: 6, revelationUr: 'مکی', paraStart: 30},
  {number: 110, nameAr: 'النصر', nameUr: 'النصر', nameEn: 'An-Nasr', ayahs: 3, revelationUr: 'مدنی', paraStart: 30},
  {number: 111, nameAr: 'المسد', nameUr: 'اللہب (المسد)', nameEn: 'Al-Masad', ayahs: 5, revelationUr: 'مکی', paraStart: 30},
  {number: 112, nameAr: 'الإخلاص', nameUr: 'الاخلاص', nameEn: 'Al-Ikhlas', ayahs: 4, revelationUr: 'مکی', paraStart: 30},
  {number: 113, nameAr: 'الفلق', nameUr: 'الفلق', nameEn: 'Al-Falaq', ayahs: 5, revelationUr: 'مکی', paraStart: 30},
  {number: 114, nameAr: 'الناس', nameUr: 'الناس', nameEn: 'An-Nas', ayahs: 6, revelationUr: 'مکی', paraStart: 30},
];

export const QURAN_PARAS: ParaMeta[] = [
  {number: 1, nameAr: 'الم', nameUr: 'الم (الف لام میم)', startSurah: 1, startAyah: 1, surahNumbers: [1, 2]},
  {number: 2, nameAr: 'سيقول', nameUr: 'سیقول السفہاء', startSurah: 2, startAyah: 142, surahNumbers: [2]},
  {number: 3, nameAr: 'تلك الرسل', nameUr: 'تلک الرسل', startSurah: 2, startAyah: 253, surahNumbers: [2, 3]},
  {number: 4, nameAr: 'لن تنالوا', nameUr: 'لن تنالوا البر', startSurah: 3, startAyah: 93, surahNumbers: [3, 4]},
  {number: 5, nameAr: 'والمحصنات', nameUr: 'والمحصنات', startSurah: 4, startAyah: 24, surahNumbers: [4]},
  {number: 6, nameAr: 'لا يحب الله', nameUr: 'لا یحب اللہ', startSurah: 4, startAyah: 148, surahNumbers: [4, 5]},
  {number: 7, nameAr: 'وإذا سمعوا', nameUr: 'واذا سمعوا', startSurah: 5, startAyah: 82, surahNumbers: [5, 6]},
  {number: 8, nameAr: 'ولو أننا', nameUr: 'ولو اننا نزلنا', startSurah: 6, startAyah: 111, surahNumbers: [6, 7]},
  {number: 9, nameAr: 'قال الملأ', nameUr: 'قال الملا', startSurah: 7, startAyah: 88, surahNumbers: [7, 8]},
  {number: 10, nameAr: 'واعلموا', nameUr: 'واعلموا انما غنمتم', startSurah: 8, startAyah: 41, surahNumbers: [8, 9]},
  {number: 11, nameAr: 'يعتذرون', nameUr: 'یعتذرون', startSurah: 9, startAyah: 93, surahNumbers: [9, 10, 11]},
  {number: 12, nameAr: 'وما من دابة', nameUr: 'وما من دابۃ', startSurah: 11, startAyah: 6, surahNumbers: [11, 12]},
  {number: 13, nameAr: 'وما أبرئ', nameUr: 'وما ابری نفسی', startSurah: 12, startAyah: 53, surahNumbers: [12, 13, 14]},
  {number: 14, nameAr: 'ربما', nameUr: 'ربما یود', startSurah: 15, startAyah: 1, surahNumbers: [15, 16]},
  {number: 15, nameAr: 'سبحان الذي', nameUr: 'سبحان الذی', startSurah: 17, startAyah: 1, surahNumbers: [17, 18]},
  {number: 16, nameAr: 'قال ألم', nameUr: 'قال الم اقل لک', startSurah: 18, startAyah: 75, surahNumbers: [18, 19, 20]},
  {number: 17, nameAr: 'اقترب للناس', nameUr: 'اقترب للناس', startSurah: 21, startAyah: 1, surahNumbers: [21, 22]},
  {number: 18, nameAr: 'قد أفلح', nameUr: 'قد افلح', startSurah: 23, startAyah: 1, surahNumbers: [23, 24, 25]},
  {number: 19, nameAr: 'وقال الذين', nameUr: 'وقال الذین لا یرجون', startSurah: 25, startAyah: 21, surahNumbers: [25, 26, 27]},
  {number: 20, nameAr: 'أمن خلق', nameUr: 'امن خلق', startSurah: 27, startAyah: 56, surahNumbers: [27, 28, 29]},
  {number: 21, nameAr: 'اتل ما أوحي', nameUr: 'اتل ما اوحی', startSurah: 29, startAyah: 46, surahNumbers: [29, 30, 31, 32, 33]},
  {number: 22, nameAr: 'ومن يقنت', nameUr: 'ومن یقنت', startSurah: 33, startAyah: 31, surahNumbers: [33, 34, 35, 36]},
  {number: 23, nameAr: 'ومالي', nameUr: 'وما لی لا اعبد', startSurah: 36, startAyah: 28, surahNumbers: [36, 37, 38, 39]},
  {number: 24, nameAr: 'فمن أظلم', nameUr: 'فمن اظلم', startSurah: 39, startAyah: 32, surahNumbers: [39, 40, 41]},
  {number: 25, nameAr: 'إليه يرد', nameUr: 'الیہ یرد', startSurah: 41, startAyah: 47, surahNumbers: [41, 42, 43, 44, 45]},
  {number: 26, nameAr: 'حم', nameUr: 'حم (حا میم)', startSurah: 46, startAyah: 1, surahNumbers: [46, 47, 48, 49, 50, 51]},
  {number: 27, nameAr: 'قال فما خطبكم', nameUr: 'قال فما خطبکم', startSurah: 51, startAyah: 31, surahNumbers: [51, 52, 53, 54, 55, 56, 57]},
  {number: 28, nameAr: 'قد سمع الله', nameUr: 'قد سمع اللہ', startSurah: 58, startAyah: 1, surahNumbers: [58, 59, 60, 61, 62, 63, 64, 65, 66]},
  {number: 29, nameAr: 'تبارك الذي', nameUr: 'تبارک الذی', startSurah: 67, startAyah: 1, surahNumbers: [67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77]},
  {number: 30, nameAr: 'عم يتساءلون', nameUr: 'عم (پارہ عمّ)', startSurah: 78, startAyah: 1, surahNumbers: Array.from({length: 37}, (_, i) => 78 + i)},
];

/** Offline bundled word-by-word literal + Hazrat Mirza Tahir Ahmad (RA) idiomatic Urdu translation for core Surahs */
export const OFFLINE_SURAHS: Record<number, QuranAyahItem[]> = {
  1: [
    {
      numberInSurah: 1,
      arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      literalUr: 'ساتھ — نام — اللہ — بڑا ہی مہربان — بار بار رحم کرنے والا',
      idiomaticUr: 'اللہ کے نام کے ساتھ جو بے انتہا رحم کرنے والا، بِن مانگے دینے والا (اور) بار بار رحم کرنے والا ہے۔',
      words: [
        {ar: 'بِ', literalUr: 'ساتھ'},
        {ar: 'اسْمِ', literalUr: 'نام'},
        {ar: 'اللَّهِ', literalUr: 'اللہ'},
        {ar: 'الرَّحْمَٰنِ', literalUr: 'بڑا ہی مہربان'},
        {ar: 'الرَّحِيمِ', literalUr: 'بار بار رحم کرنے والا'},
      ],
      tsText: '(مَیں) اللہ کا نام لے کر جو بے حد کرم کرنے والا (اور) بار بار رحم کرنے والا ہے (پڑھتا ہوں)۔',
      tsNotes: [
        'بَاء کے معنے معیت اور استعانت کے ہیں اور اس کا لفظی ترجمہ ’’سے‘‘ اور ’’ساتھ‘‘ ہے مگر چونکہ ان الفاظ سے معنے واضح نہیں ہوتے اس لئے ’’لے کر‘‘ کا لفظ استعمال کیا گیا ہے جو دونوں معنوں پر مشتمل ہے۔',
      ],
    },
    {
      numberInSurah: 2,
      arabic: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
      literalUr: 'تمام تعریف — واسطے — اللہ — پالنے والا — تمام جہان',
      idiomaticUr: 'تمام حمد اللہ ہی کے لئے ہے جو تمام جہانوں کا ربّ ہے۔',
      words: [
        {ar: 'الْحَمْدُ', literalUr: 'تمام تعریف'},
        {ar: 'لِ', literalUr: 'واسطے'},
        {ar: 'اللَّهِ', literalUr: 'اللہ'},
        {ar: 'رَبِّ', literalUr: 'پالنے والا'},
        {ar: 'الْعَالَمِينَ', literalUr: 'تمام جہان'},
      ],
      tsText: 'ہر (قسم کی) تعریف کا اللہ (ہی) مستحق ہے (جو) تمام جہانوں کا رب (ہے)۔',
    },
    {
      numberInSurah: 3,
      arabic: 'الرَّحْمَٰنِ الرَّحِيمِ',
      literalUr: 'بے انتہا رحم کرنے والا — بار بار رحم کرنے والا',
      idiomaticUr: 'بے انتہا رحم کرنے والا، بن مانگے دینے والا (اور) بار بار رحم کرنے والا ہے۔',
      words: [
        {ar: 'الرَّحْمَٰنِ', literalUr: 'بے انتہا رحم کرنے والا'},
        {ar: 'الرَّحِيمِ', literalUr: 'بار بار رحم کرنے والا'},
      ],
      tsText: 'بے حد کرم کرنے والا، بار بار رحم کرنے والا۔',
    },
    {
      numberInSurah: 4,
      arabic: 'مَالِكِ يَوْمِ الدِّينِ',
      literalUr: 'مالک — دن — جزا سزا',
      idiomaticUr: 'جزا سزا کے دن کا مالک ہے۔',
      words: [
        {ar: 'مَالِكِ', literalUr: 'مالک'},
        {ar: 'يَوْمِ', literalUr: 'دن'},
        {ar: 'الدِّينِ', literalUr: 'جزا سزا'},
      ],
      tsText: '(اور) جزا سزا کے وقت کا مالک ہے۔',
    },
    {
      numberInSurah: 5,
      arabic: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',
      literalUr: 'تیری ہی — ہم عبادت کرتے ہیں — اور — تجھ سے ہی — ہم مدد چاہتے ہیں',
      idiomaticUr: 'تیری ہی ہم عبادت کرتے ہیں اور تجھی سے ہم مدد چاہتے ہیں۔',
      words: [
        {ar: 'إِيَّاكَ', literalUr: 'تیری ہی'},
        {ar: 'نَعْبُدُ', literalUr: 'ہم عبادت کرتے ہیں'},
        {ar: 'وَ', literalUr: 'اور'},
        {ar: 'إِيَّاكَ', literalUr: 'تجھ سے ہی'},
        {ar: 'نَسْتَعِينُ', literalUr: 'ہم مدد چاہتے ہیں'},
      ],
      tsText: '(اے خدا)! ہم تیری ہی عبادت کرتے ہیں اور تجھ سے ہی مدد مانگتے ہیں۔',
    },
    {
      numberInSurah: 6,
      arabic: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ',
      literalUr: 'دکھا — ہمیں — راستہ — سیدھا',
      idiomaticUr: 'ہمیں سیدھے راستہ پر چلا۔',
      words: [
        {ar: 'اهْدِ', literalUr: 'دکھا'},
        {ar: 'نَا', literalUr: 'ہمیں'},
        {ar: 'الصِّرَاطَ', literalUr: 'راستہ'},
        {ar: 'الْمُسْتَقِيمَ', literalUr: 'سیدھا'},
      ],
      tsText: 'ہمیں سیدھے راستے پر چلا۔',
    },
    {
      numberInSurah: 7,
      arabic: 'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
      literalUr: 'راستہ — جو لوگ — انعام کیا تو نے — ان پر — نہ — غضب کیا گیا — ان پر — اور — نہ — گمراہ (جمع)',
      idiomaticUr: 'ان لوگوں کے راستہ پر جن پر تُو نے انعام کیا۔ جن پر غضب نہیں کیا گیا اور جو گمراہ نہیں ہوئے۔',
      words: [
        {ar: 'صِرَاطَ', literalUr: 'راستہ'},
        {ar: 'الَّذِينَ', literalUr: 'جو لوگ'},
        {ar: 'أَنْعَمْتَ', literalUr: 'انعام کیا تو نے'},
        {ar: 'عَلَيْهِمْ', literalUr: 'ان پر'},
        {ar: 'غَيْرِ', literalUr: 'نہ'},
        {ar: 'الْمَغْضُوبِ', literalUr: 'غضب کیا گیا'},
        {ar: 'عَلَيْهِمْ', literalUr: 'ان پر'},
        {ar: 'وَ', literalUr: 'اور'},
        {ar: 'لَا', literalUr: 'نہ'},
        {ar: 'الضَّالِّينَ', literalUr: 'گمراہ (جمع)'},
      ],
      tsText: 'ان لوگوں کے راستے پر جن پر تو نے انعام کیا ہے جن پر نہ تو تیرا (بعد) میں غضب نازل ہوا (ہے) اور نہ وہ (بعد میں) گمراہ (ہو گئے) ہیں',
    },
  ],
  112: [
    {numberInSurah: 1, arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ', literalUr: 'کہو — وہ — اللہ — اکیلا', idiomaticUr: 'تُو کہہ دے کہ وہ اللہ ایک ہی ہے۔', words: [{ar: 'قُلْ', literalUr: 'کہو'}, {ar: 'هُوَ', literalUr: 'وہ'}, {ar: 'اللَّهُ', literalUr: 'اللہ'}, {ar: 'أَحَدٌ', literalUr: 'اکیلا'}]},
    {numberInSurah: 2, arabic: 'اللَّهُ الصَّمَدُ', literalUr: 'اللہ — بے نیاز', idiomaticUr: 'اللہ بے احتیاج ہے۔', words: [{ar: 'اللَّهُ', literalUr: 'اللہ'}, {ar: 'الصَّمَدُ', literalUr: 'بے نیاز'}]},
    {numberInSurah: 3, arabic: 'لَمْ يَلِدْ وَلَمْ يُولَدْ', literalUr: 'نہیں — پیدا کیا اس نے — اور — نہیں — وہ پیدا کیا گیا', idiomaticUr: 'نہ اُس نے کسی کو جنا اور نہ وہ جنا گیا۔', words: [{ar: 'لَمْ يَلِدْ', literalUr: 'نہ جنا'}, {ar: 'وَلَمْ يُولَدْ', literalUr: 'نہ جنا گیا'}]},
    {numberInSurah: 4, arabic: 'وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ', literalUr: 'اور — نہیں — ہوا — واسطے اس کے — برابر کا — کوئی ایک', idiomaticUr: 'اور اُس کا کبھی کوئی ہمسر نہیں ہوا۔', words: [{ar: 'وَلَمْ يَكُن', literalUr: 'اور نہیں ہوا'}, {ar: 'لَّهُ', literalUr: 'واسطے اس کے'}, {ar: 'كُفُوًا', literalUr: 'ہمسر'}, {ar: 'أَحَدٌ', literalUr: 'کوئی ایک'}]},
  ],
  113: [
    {numberInSurah: 1, arabic: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ', literalUr: 'کہو — میں پناہ مانگتا ہوں — رب — پھاڑ کر نکالنے والا', idiomaticUr: 'تُو کہہ دے کہ میں (چیزوں کو) پھاڑ کر (نئی چیز) پیدا کرنے والے ربّ کی پناہ مانگتا ہوں۔'},
    {numberInSurah: 2, arabic: 'مِن شَرِّ مَا خَلَقَ', literalUr: 'سے — برائی — جو — اس نے پیدا کیا', idiomaticUr: 'اُس کے شر سے جو اس نے پیدا کیا۔'},
    {numberInSurah: 3, arabic: 'وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ', literalUr: 'اور — سے — شر — چھا جانے والی رات — جب — چھا جائے', idiomaticUr: 'اور اندھیرا کرنے والے کے شر سے جب وہ چھا چکا ہو۔'},
    {numberInSurah: 4, arabic: 'وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ', literalUr: 'اور — سے — شر — پھونکنے والیاں — میں — گرہوں', idiomaticUr: 'اور گِرہوں میں پھونکنے والیوں کے شر سے۔'},
    {numberInSurah: 5, arabic: 'وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ', literalUr: 'اور — سے — شر — حسد کرنے والا — جب — وہ حسد کرے', idiomaticUr: 'اور حاسد کے شر سے جب وہ حسد کرے۔'},
  ],
  114: [
    {numberInSurah: 1, arabic: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ', literalUr: 'کہو — میں پناہ مانگتا ہوں — رب — انسان', idiomaticUr: 'تُو کہہ دے کہ میں انسانوں کے ربّ کی پناہ مانگتا ہوں۔'},
    {numberInSurah: 2, arabic: 'مَلِكِ النَّاسِ', literalUr: 'بادشاہ — انسان', idiomaticUr: 'انسانوں کے بادشاہ کی۔'},
    {numberInSurah: 3, arabic: 'إِلَٰهِ النَّاسِ', literalUr: 'معبود — انسان', idiomaticUr: 'انسانوں کے معبود کی۔'},
    {numberInSurah: 4, arabic: 'مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ', literalUr: 'سے — شر — وسوسہ ڈالنے والا — پیچھے ہٹنے والا', idiomaticUr: 'بکثرت وسوسے پیدا کرنے والے کے شرّ سے، جو وسوسہ ڈال کر پیچھے ہٹ جاتا ہے۔'},
    {numberInSurah: 5, arabic: 'الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ', literalUr: 'جو — وسوسے ڈالتا ہے — میں — سینے — انسان', idiomaticUr: 'وہ جو انسانوں کے دلوں میں وسوسے ڈالتا ہے۔'},
    {numberInSurah: 6, arabic: 'مِنَ الْجِنَّةِ وَالنَّاسِ', literalUr: 'سے — جن — اور — انسان', idiomaticUr: '(خواہ) وہ جنوں میں سے ہو (یعنی بڑے لوگوں میں سے) یا عوام الناس میں سے۔'},
  ],
};

interface BundledAyahRecord {
  v: number;
  v_: number;
  ar?: string;
  ur?: string;
  literalUr?: string;
  words?: QuranWordGloss[];
  tsText?: string;
  tsNotes?: string[];
}

/**
 * Loads full Surah (all 6,236 ayahs bundled locally under /public/quran-tahir/1..114.json)
 * featuring Hazrat Khalifatul Masih IV Mirza Tahir Ahmad (RA)'s Urdu translation,
 * word-by-word literal glosses, and Tafsir-e-Kabir / Hazrat Musleh Maud (RA) notes.
 */
export async function fetchSurahWithTranslations(surahNumber: number): Promise<QuranAyahItem[]> {
  const s = Math.max(1, Math.min(114, Math.floor(surahNumber)));
  const cacheKey = `ag_quran_tahir_v2_${s}`;

  try {
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      const parsed = JSON.parse(cached) as QuranAyahItem[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // ignore storage access issues
  }

  try {
    const localRes = await fetch(`/quran-tahir/${s}.json`, {signal: AbortSignal.timeout(8000)});
    if (localRes.ok) {
      const raw = (await localRes.json()) as BundledAyahRecord[];
      if (Array.isArray(raw) && raw.length > 0) {
        const items: QuranAyahItem[] = raw
          .filter((x) => x.v_ >= 1)
          .map((x) => ({
            numberInSurah: x.v_,
            arabic: x.ar || '',
            literalUr: x.literalUr || '',
            idiomaticUr: x.ur || '',
            words: Array.isArray(x.words) ? x.words : undefined,
            tsText: x.tsText || undefined,
            tsNotes: Array.isArray(x.tsNotes) && x.tsNotes.length > 0 ? x.tsNotes : undefined,
          }));

        if (items.length > 0) {
          try {
            if (s > 2) localStorage.setItem(cacheKey, JSON.stringify(items));
          } catch {
            // quota
          }
          return items;
        }
      }
    }
  } catch {
    // fall through to offline/live fallback
  }

  if (OFFLINE_SURAHS[s]) {
    return OFFLINE_SURAHS[s];
  }

  // Fallback live ReadQuran API if local JSON asset cannot be fetched in non-browser environment
  try {
    const meta = QURAN_SURAHS.find((m) => m.number === s);
    const maxV = meta ? (s === 1 || s === 9 ? meta.ayahs : meta.ayahs + 1) : 20;
    const items: QuranAyahItem[] = [];
    for (let from = 1; from <= maxV; from += 10) {
      const to = Math.min(maxV, from + 9);
      const res = await fetch(`https://api.readquran.app/chapter/${s}:${from}-${to}`, {
        method: 'POST',
        headers: {'content-type': 'application/json'},
        body: JSON.stringify({ar: true, ur: true, ts: true, sp_ur: true, f: 1}),
        signal: AbortSignal.timeout(9000),
      });
      if (!res.ok) break;
      const batch = (await res.json()) as Array<{
        v_: number;
        ar?: string;
        ur?: {text?: string};
        ts?: {text?: string; notes?: Array<string | {note?: string}>};
        sp_ur?: Array<{ar?: string; _ar?: string; ur?: string}>;
      }>;
      for (const x of batch) {
        if (x.v_ < 1) continue;
        const words: QuranWordGloss[] = Array.isArray(x.sp_ur)
          ? x.sp_ur.map((w) => ({ar: w.ar || w._ar || '', literalUr: w.ur || ''}))
          : [];
        items.push({
          numberInSurah: x.v_,
          arabic: (x.ar || '').replace(/\s*﴿[۰-۹\d]+﴾\s*$/, '').trim(),
          literalUr: words.map((w) => w.literalUr).filter(Boolean).join(' — '),
          idiomaticUr: x.ur?.text || '',
          words,
          tsText: x.ts?.text || undefined,
        });
      }
    }
    if (items.length > 0) return items;
  } catch {
    // ignore
  }

  return OFFLINE_SURAHS[s] || [];
}
