import {TOTAL_BOOKS_COUNT} from '../books';
import {TOTAL_HIKMAT_BOOKS_COUNT} from '../hikmatBooks';
import {MedicalSystemId, MedicalSystemMeta, NewSystemId} from '../medicalSystemsTypes';
import {ALLOPATHY_BOOKS_250} from './booksAllopathy';
import {NATUROPATHY_BOOKS_250} from './booksNaturopathy';

export const MEDICAL_SYSTEMS: MedicalSystemMeta[] = [
  {
    id: 'homeopathy',
    order: 1,
    urduName: 'ہومیوپیتھی',
    shortName: 'ہومیو',
    englishName: 'Homeopathy',
    subtitle: 'علاماتی مطابقت، پوٹینسی اور مستند ریمیڈیز',
    booksCount: TOTAL_BOOKS_COUNT,
    supportsFormula: true,
    maxSingleRemedies: 2,
    theme: {
      headerBg: '#1B5548',
      sectionBg: '#EEF6F2',
      sectionBorder: '#7EB4A3',
      cardBg: '#F4FAF7',
      cardBorder: '#BBD6CB',
      badgeBg: '#D5EAE1',
      badgeText: '#144338',
      accentText: '#1B5548',
      subText: '#52635D',
      pillText: '#CBE7DC',
      chipBg: '#EEF5F2',
      softBorder: '#D5E6DE',
    },
  },
  {
    id: 'hikmat',
    order: 2,
    urduName: 'حکمت (طبِ یونانی)',
    shortName: 'حکمت',
    englishName: 'Tibb-e-Unani',
    subtitle: 'مفرد جڑی بوٹیاں اور خود بنانے والا نسخہ',
    booksCount: TOTAL_HIKMAT_BOOKS_COUNT,
    supportsFormula: true,
    maxSingleRemedies: 2,
    theme: {
      headerBg: '#7A4B16',
      sectionBg: '#FDF7E8',
      sectionBorder: '#D4B475',
      cardBg: '#FFFBF2',
      cardBorder: '#DFC793',
      badgeBg: '#F5E6C4',
      badgeText: '#6B400F',
      accentText: '#7A4B16',
      subText: '#6C5840',
      pillText: '#FCE9BE',
      chipBg: '#F9F3E6',
      softBorder: '#EFE2C3',
    },
  },
  {
    id: 'allopathy',
    order: 3,
    urduName: 'ایلوپیتھی (جدید طب)',
    shortName: 'ایلوپیتھی',
    englishName: 'Allopathy / Modern Medicine',
    subtitle: 'لوکل مارکیٹ برانڈ و جینرک ادویات (بغیر کمبینیشن)',
    booksCount: ALLOPATHY_BOOKS_250.length,
    supportsFormula: false,
    maxSingleRemedies: 2,
    safetyNote:
      'اہم طبی انتباہ: یہ ایلوپیتھک معلومات تعلیمی رہنمائی کے لیے ہیں۔ کسی بھی نسخے کی دوا (خصوصاً اینٹی بائیوٹک یا بلڈ پریشر کی دوا) شروع کرنے سے پہلے مستند ڈاکٹر کا معائنہ لازمی ہے۔',
    theme: {
      headerBg: '#1D4ED8',
      sectionBg: '#EFF6FF',
      sectionBorder: '#93C5FD',
      cardBg: '#F8FBFF',
      cardBorder: '#BFDBFE',
      badgeBg: '#DBEAFE',
      badgeText: '#1E40AF',
      accentText: '#1D4ED8',
      subText: '#475569',
      pillText: '#DBEAFE',
      chipBg: '#EFF6FF',
      softBorder: '#DBEAFE',
    },
  },
  {
    id: 'naturopathy',
    order: 4,
    urduName: 'نیچر تھراپی (وٹامنز و غذائیں)',
    shortName: 'نیچر',
    englishName: 'Naturopathy & Nutrition',
    subtitle: 'وٹامنز، معدنیات، غذائیں اور خود بنانے والا نسخہ',
    booksCount: NATUROPATHY_BOOKS_250.length,
    supportsFormula: true,
    maxSingleRemedies: 2,
    theme: {
      headerBg: '#0F766E',
      sectionBg: '#F0FDFA',
      sectionBorder: '#5EEAD4',
      cardBg: '#F7FEFC',
      cardBorder: '#99F6E4',
      badgeBg: '#CCFBF1',
      badgeText: '#115E59',
      accentText: '#0F766E',
      subText: '#476561',
      pillText: '#CCFBF1',
      chipBg: '#F0FDFA',
      softBorder: '#CCFBF1',
    },
  },
];

export const MEDICAL_SYSTEM_MAP: Record<MedicalSystemId, MedicalSystemMeta> =
  Object.fromEntries(MEDICAL_SYSTEMS.map((s) => [s.id, s])) as Record<
    MedicalSystemId,
    MedicalSystemMeta
  >;

export const NEW_SYSTEM_IDS: NewSystemId[] = ['allopathy', 'naturopathy'];

export const TOTAL_ALL_BOOKS_COUNT = MEDICAL_SYSTEMS.reduce((s, m) => s + m.booksCount, 0);
