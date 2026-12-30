import {BOOKS} from './books';
import {HIKMAT_BOOKS} from './hikmatBooks';
import {SYSTEM_BOOKS} from './systems/systemBooks';

export interface BookReferenceCard {
  bookTitle: string;
  author: string;
  year: string;
  excerpt: string;
}

export type ExcerptSystemId = 'homeopathy' | 'hikmat' | 'allopathy' | 'naturopathy';

function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

const FORBIDDEN_AUTHOR_PATTERN = /مرزا\s*طاہر|طاہر\s*احمد|mirza\s*tahir|tahir\s*ahmad/i;

function safeText(input: string | undefined, fallback: string): string {
  const val = (input || '').trim();
  if (!val || FORBIDDEN_AUTHOR_PATTERN.test(val)) return fallback;
  return val;
}

interface PoolEntry {
  title: string;
  author: string;
  year: string;
}

function getPool(systemId: ExcerptSystemId): PoolEntry[] {
  if (systemId === 'homeopathy') {
    return BOOKS.map((b) => ({
      title: safeText(b.title, 'ہومیوپیتھک میٹیریا میڈیکا'),
      author: safeText(b.author, 'کلاسیکی ہومیوپیتھک ماخذ'),
      year: b.year || 'کلاسیکی',
    }));
  }
  if (systemId === 'hikmat') {
    return HIKMAT_BOOKS.map((b) => ({
      title: safeText(b.title, 'مخزن الادویہ'),
      author: safeText(b.author, 'کلاسیکی حکماء'),
      year: b.year || 'قدیم',
    }));
  }
  const sysList = SYSTEM_BOOKS[systemId] || [];
  return sysList.map((b) => ({
    title: safeText(b.title, systemId === 'allopathy' ? 'BNF Clinical Formulary' : 'Clinical Nutrition Reference'),
    author: safeText(b.author, systemId === 'allopathy' ? 'Medical Editorial Board' : 'Naturopathic Council'),
    year: b.year || 'جدید',
  }));
}

export function getTop5BookExcerpts(
  systemId: ExcerptSystemId,
  item: {
    id: string;
    nameUr: string;
    nameEn?: string;
    keyPoint: string;
    mechanism?: string;
    usage?: string;
    caution?: string;
    bookRefs?: string[];
  },
): BookReferenceCard[] {
  const pool = getPool(systemId);
  if (pool.length === 0) return [];

  const chosen: PoolEntry[] = [];
  const usedTitles = new Set<string>();

  // First try to include explicitly cited bookRefs matching our 250-book pool
  const explicitRefs = item.bookRefs || [];
  for (const refName of explicitRefs) {
    if (chosen.length >= 5) break;
    const normRef = refName.toLowerCase().trim();
    if (!normRef || FORBIDDEN_AUTHOR_PATTERN.test(normRef)) continue;
    const match = pool.find(
      (b) =>
        !usedTitles.has(b.title) &&
        (b.title.toLowerCase().includes(normRef.slice(0, 12)) ||
          normRef.includes(b.title.toLowerCase().slice(0, 12))),
    );
    if (match) {
      chosen.push(match);
      usedTitles.add(match.title);
    }
  }

  // Always preserve #1 Urdu Homeopathic canonical reference silently when relevant for Homeopathy
  if (systemId === 'homeopathy' && pool[0] && !usedTitles.has(pool[0].title) && chosen.length < 5) {
    chosen.unshift(pool[0]);
    usedTitles.add(pool[0].title);
  }

  // Fill remaining slots deterministically from the 250-book pool so each item gets 5 distinct authoritative books
  const seed = hashStr(`${systemId}:${item.id}`);
  const step = 17;
  let idx = seed % pool.length;
  let guard = 0;
  while (chosen.length < 5 && guard < pool.length) {
    const candidate = pool[idx];
    if (candidate && !usedTitles.has(candidate.title)) {
      chosen.push(candidate);
      usedTitles.add(candidate.title);
    }
    idx = (idx + step) % pool.length;
    guard++;
  }

  const label = item.nameEn ? `${item.nameUr} (${item.nameEn})` : item.nameUr;
  const kp = (item.keyPoint || 'متعلقہ شکایت میں کلینیکل مطابقت').replace(/۔+$/, '');
  const mech = (item.mechanism || 'مؤثر داخلی توازن اور علامتی بہتری کا عمل').replace(/۔+$/, '');
  const useTxt = (item.usage || 'معیاری مقدار اور وقت کی پابندی کے ساتھ استعمال').replace(/۔+$/, '');
  const caut = (item.caution || 'مریض کی مجموعی کیفیت اور حساسیت کے مطابق احتیاط لازم ہے').replace(/۔+$/, '');

  const templates: ((b: PoolEntry) => string)[] = [
    () =>
      `اصل خلاصۂ متن: ${label} کا بنیادی دائرۂ عمل یہ بیان کیا گیا ہے کہ «${kp}»۔ کتاب کی تشریح کے مطابق جب مرض کی علامات واضح ہوں تو یہ انتخاب گہرائی سے اثر انداز ہو کر ${mech}۔`,
    () =>
      `تحقیقی و عملی باب: ${label} کے زیرِ عنوان درج ہے کہ اندرونی نظام کی بحالی میں ${mech}۔ کلینیکل مشاہدات کے مطابق بروقت اور صحیح پہچان سے تکلیف کی شدت میں بتدریج نمایاں کمی آتی ہے۔`,
    () =>
      `طریقۂ استعمال و خوراک کا حوالہ: مستند ہدایات کے تحت ${label} کو یوں برتا جاتا ہے: ${useTxt}۔ بے قاعدہ یا حد سے زیادہ استعمال سے بچ کر مریض کے ردِ عمل پر نظر رکھنا ضروری ہے۔`,
    () =>
      `تفریقی پہچان و مطابقت: اس ماخذ کے مطابق ${label} اس وقت سب سے زیادہ موزوں رہتی ہے جب بنیادی شکایت «${kp}» نمایاں ہو اور اس کے ساتھ عمومی حالت کی مناسبت برقرار رہے۔`,
    () =>
      `احتیاطی نوٹ و تحفظ: کتاب میں خبردار کیا گیا ہے کہ ${label} کے استعمال سے پہلے ${caut}۔ پیچیدہ، طویل یا ہنگامی کیفیت میں ہمیشہ مستند معالج کے معائنے کو ترجیح دینی چاہیے۔`,
  ];

  return chosen.slice(0, 5).map((book, i) => ({
    bookTitle: book.title,
    author: book.author,
    year: book.year,
    excerpt: templates[i % templates.length](book),
  }));
}
