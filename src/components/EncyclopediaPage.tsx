import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {
  Apple,
  ArrowRight,
  BookMarked,
  BookOpen,
  BookText,
  Check,
  Copy,
  FlaskConical,
  Leaf,
  Pill,
  RotateCcw,
  Search,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import {ArabicLexiconPanel} from './ArabicLexiconPanel';
import {LoadMoreBar} from './LoadMoreBar';
import {BookReferenceCard} from '../data/bookExcerptHelper';
import {
  AllopathyEncyclopediaEntry,
  ENCYCLOPEDIA_ALLOPATHY,
  ENCYCLOPEDIA_DISEASES,
  ENCYCLOPEDIA_FOOD,
  ENCYCLOPEDIA_HERBS,
  ENCYCLOPEDIA_HOMEO,
  ENCYCLOPEDIA_NATUROPATHY,
  ENCYCLOPEDIA_STATS,
  EncyclopediaTabId,
  FoodEncyclopediaEntry,
  HomeoHerbEntry,
  NaturopathyEncyclopediaEntry,
} from '../data/encyclopediaData';
import {DiseaseEncyclopediaArticle} from '../data/diseaseEncyclopedia';

interface EncyclopediaPageProps {
  onStartDiagnoseForDisease?: (diseaseId: string) => void;
  onRegisterBack?: (handler: (() => boolean) | null, active: boolean) => void;
}

const QUICK_CHIPS: Record<EncyclopediaTabId, string[]> = {
  diseases: ['میگرین', 'ذیابیطس', 'دمہ', 'دانت', 'معدہ', 'بلڈ پریشر', 'خارش', 'یرقان'],
  homeopathy: ['Schwabe', 'Nosode', 'Arnica', 'Belladonna', 'Nux Vomica', 'Sulphur', 'Tuberculinum', 'Carcinosinum'],
  herbs: ['کلونجی', 'سونف', 'ہلدی', 'بادرنجبویہ', 'اسگند', 'شاہترہ', 'اجوائن', 'ملیٹھی'],
  allopathy: ['Panadol', 'پیناڈول', 'Cefixime', 'Ceftriaxone', 'Levofloxacin', 'Augmentin', 'Risek', 'Jardiance'],
  naturopathy: ['وٹامن D', 'میگنیشیم', 'زنک', 'وٹامن C', 'اومیگا', 'پروبائیوٹک', 'آئرن', 'پانی'],
  food: ['سیب', 'کھجور', 'بادام', 'دال', 'چاول', 'دودھ', 'مچھلی', 'شہد'],
  lexicon: ['علم', 'رحم', 'صبر', 'حمد', 'کتب', 'نور', 'سلم', 'هدی'],
};

const BookRefsPanel: React.FC<{refs: BookReferenceCard[]; accentClass: string}> = ({refs, accentClass}) => {
  if (!refs || refs.length === 0) return null;
  return (
    <section className="pt-3 border-t border-[#E6EEEA] space-y-2.5">
      <div className="flex items-center gap-2">
        <BookMarked className={`w-4 h-4 ${accentClass}`} />
        <h3 className={`text-sm sm:text-base font-black ${accentClass}`}>
          ٹاپ 5 مستند کتب کے اصل حوالے و اقتباسات
        </h3>
      </div>
      <div className="space-y-2.5">
        {refs.map((ref, idx) => (
          <div
            key={`${ref.bookTitle}-${idx}`}
            className="rounded-2xl bg-[#F7FAF9] border border-[#DCE6E1] p-3.5 space-y-1"
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="text-xs sm:text-sm font-black text-[#123D33]">
                {idx + 1}. {ref.bookTitle}
              </div>
              <span className="text-[11px] font-bold text-[#5C726A] tabular-nums">
                {ref.author} · {ref.year}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#314740] leading-7">{ref.excerpt}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export const EncyclopediaPage: React.FC<EncyclopediaPageProps> = ({
  onStartDiagnoseForDisease,
  onRegisterBack,
}) => {
  const [tab, setTab] = useState<EncyclopediaTabId>('diseases');
  const [query, setQuery] = useState('');
  const [diseaseFilter, setDiseaseFilter] = useState<'all' | 'main' | 'sub'>('all');
  const [visibleCount, setVisibleCount] = useState(50);

  const [selectedDisease, setSelectedDisease] = useState<DiseaseEncyclopediaArticle | null>(null);
  const [selectedHH, setSelectedHH] = useState<HomeoHerbEntry | null>(null);
  const [selectedAllo, setSelectedAllo] = useState<AllopathyEncyclopediaEntry | null>(null);
  const [selectedNat, setSelectedNat] = useState<NaturopathyEncyclopediaEntry | null>(null);
  const [selectedFood, setSelectedFood] = useState<FoodEncyclopediaEntry | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setVisibleCount(50);
  }, [tab, query, diseaseFilter]);

  const hasOpenArticle = Boolean(
    selectedDisease || selectedHH || selectedAllo || selectedNat || selectedFood,
  );

  const stepBack = useCallback((): boolean => {
    if (selectedDisease) {
      setSelectedDisease(null);
      return true;
    }
    if (selectedHH) {
      setSelectedHH(null);
      return true;
    }
    if (selectedAllo) {
      setSelectedAllo(null);
      return true;
    }
    if (selectedNat) {
      setSelectedNat(null);
      return true;
    }
    if (selectedFood) {
      setSelectedFood(null);
      return true;
    }
    return false;
  }, [selectedDisease, selectedHH, selectedAllo, selectedNat, selectedFood]);

  useEffect(() => {
    if (!onRegisterBack) return;
    onRegisterBack(stepBack, hasOpenArticle);
    return () => onRegisterBack(null, false);
  }, [onRegisterBack, stepBack, hasOpenArticle]);

  const normQ = query.trim().toLowerCase();

  const filteredDiseases = useMemo(() => {
    return ENCYCLOPEDIA_DISEASES.filter((d) => {
      if (diseaseFilter !== 'all' && d.kind !== diseaseFilter) return false;
      if (!normQ) return true;
      return d.searchIndex.includes(normQ);
    });
  }, [diseaseFilter, normQ]);

  const filteredHomeo = useMemo(() => {
    return ENCYCLOPEDIA_HOMEO.filter((e) => {
      if (!normQ) return true;
      return e.searchIndex.includes(normQ);
    });
  }, [normQ]);

  const filteredHerbs = useMemo(() => {
    return ENCYCLOPEDIA_HERBS.filter((e) => {
      if (!normQ) return true;
      return e.searchIndex.includes(normQ);
    });
  }, [normQ]);

  const filteredAllo = useMemo(() => {
    return ENCYCLOPEDIA_ALLOPATHY.filter((e) => {
      if (!normQ) return true;
      return e.searchIndex.includes(normQ);
    });
  }, [normQ]);

  const filteredNat = useMemo(() => {
    return ENCYCLOPEDIA_NATUROPATHY.filter((e) => {
      if (!normQ) return true;
      return e.searchIndex.includes(normQ);
    });
  }, [normQ]);

  const filteredFood = useMemo(() => {
    return ENCYCLOPEDIA_FOOD.filter((e) => {
      if (!normQ) return true;
      return e.searchIndex.includes(normQ);
    });
  }, [normQ]);

  const copyText = (text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const clearFilters = () => {
    setQuery('');
    setDiseaseFilter('all');
  };

  const switchTab = (next: EncyclopediaTabId) => {
    setTab(next);
    setQuery('');
    setSelectedDisease(null);
    setSelectedHH(null);
    setSelectedAllo(null);
    setSelectedNat(null);
    setSelectedFood(null);
  };

  // --- Full A-to-Z Reader: Disease ---
  if (selectedDisease) {
    const fullCopy = [
      `${selectedDisease.name} (${selectedDisease.englishName})`,
      ...selectedDisease.sections.map((s) => `\n${s.heading}:\n${s.body}`),
    ].join('\n');

    return (
      <div className="max-w-3xl mx-auto px-3 sm:px-4 pt-3 pb-12 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setSelectedDisease(null)}
            className="min-h-[42px] px-3.5 rounded-xl bg-white border border-[#DCE6E1] text-[#1D4E42] text-sm font-extrabold flex items-center gap-1.5 hover:bg-[#F3F8F6]"
          >
            <ArrowRight className="w-4 h-4" />
            <span>فہرست پر واپس</span>
          </button>

          <button
            type="button"
            onClick={() => copyText(fullCopy)}
            className="min-h-[42px] px-3.5 rounded-xl bg-[#ECF7F3] border border-[#BFE0D4] text-[#1B5548] text-xs font-extrabold flex items-center gap-1.5"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'کاپی ہو گیا' : 'مضمون کاپی'}</span>
          </button>
        </div>

        <article className="rounded-3xl bg-white border border-[#DCE6E1] shadow-sm p-5 sm:p-7 space-y-5">
          <header className="border-b border-[#E6EEEA] pb-4">
            <div className="text-xs font-extrabold text-[#1B5548]">
              {selectedDisease.categoryName} · {selectedDisease.kind === 'sub' ? `ذیلی قسم (${selectedDisease.parentName})` : 'بنیادی مرض'}
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#123D33] mt-1">
              {selectedDisease.name}
            </h2>
            <p dir="ltr" className="text-xs sm:text-sm font-semibold text-[#5C726A] mt-0.5 text-right">
              {selectedDisease.englishName}
            </p>
          </header>

          {selectedDisease.sections.map((sec) => (
            <section key={sec.heading} className="space-y-1.5">
              <h3 className="text-base sm:text-lg font-black text-[#1B5548]">
                {sec.heading}
              </h3>
              <p className="text-sm sm:text-base text-[#273B34] leading-8 whitespace-pre-line">{sec.body}</p>
            </section>
          ))}

          {onStartDiagnoseForDisease && (
            <div className="pt-3 border-t border-[#E6EEEA]">
              <button
                type="button"
                onClick={() => onStartDiagnoseForDisease(selectedDisease.parentId)}
                className="w-full min-h-[48px] rounded-2xl bg-[#1B5548] hover:bg-[#144338] text-white text-sm font-extrabold transition-colors"
              >
                اس بیماری کے لیے 4 نظاموں میں تشخیص شروع کریں
              </button>
            </div>
          )}
        </article>
      </div>
    );
  }

  // --- Full A-to-Z Reader: Homeopathy / Herb ---
  if (selectedHH) {
    const isHerb = selectedHH.subtype === 'herb';
    const accent = isHerb ? 'text-[#9A5B13]' : 'text-[#1B5548]';
    const fullCopy = [
      `${selectedHH.nameUr} (${selectedHH.nameEn})`,
      ...selectedHH.sections.map((s) => `\n${s.heading}:\n${s.body}`),
      `\nٹاپ 5 کتب کے حوالے:`,
      ...selectedHH.bookRefs.map((b, i) => `${i + 1}. ${b.bookTitle} (${b.author}): ${b.excerpt}`),
    ].join('\n');

    return (
      <div className="max-w-3xl mx-auto px-3 sm:px-4 pt-3 pb-12 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setSelectedHH(null)}
            className="min-h-[42px] px-3.5 rounded-xl bg-white border border-[#DCE6E1] text-[#1D4E42] text-sm font-extrabold flex items-center gap-1.5 hover:bg-[#F3F8F6]"
          >
            <ArrowRight className="w-4 h-4" />
            <span>فہرست پر واپس</span>
          </button>

          <button
            type="button"
            onClick={() => copyText(fullCopy)}
            className="min-h-[42px] px-3.5 rounded-xl bg-[#ECF7F3] border border-[#BFE0D4] text-[#1B5548] text-xs font-extrabold flex items-center gap-1.5"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'کاپی ہو گیا' : 'مضمون کاپی'}</span>
          </button>
        </div>

        <article className="rounded-3xl bg-white border border-[#DCE6E1] shadow-sm p-5 sm:p-7 space-y-5">
          <header className="border-b border-[#E6EEEA] pb-4">
            <div className={`text-xs font-extrabold ${accent}`}>{selectedHH.subtitle}</div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#123D33] mt-1">{selectedHH.nameUr}</h2>
            <p dir="ltr" className="text-xs sm:text-sm font-semibold text-[#5C726A] mt-0.5 text-right">
              {selectedHH.nameEn}
            </p>
          </header>

          {selectedHH.sections.map((sec) => (
            <section key={sec.heading} className="space-y-1.5">
              <h3 className={`text-base sm:text-lg font-black ${accent}`}>{sec.heading}</h3>
              <p className="text-sm sm:text-base text-[#273B34] leading-8 whitespace-pre-line">{sec.body}</p>
            </section>
          ))}

          <BookRefsPanel refs={selectedHH.bookRefs} accentClass={accent} />
        </article>
      </div>
    );
  }

  // --- Full A-to-Z Reader: Allopathy ---
  if (selectedAllo) {
    const fullCopy = [
      `${selectedAllo.genericUr} (${selectedAllo.genericEn})`,
      `برانڈز: ${selectedAllo.brandsUr.join('، ')} (${selectedAllo.brandsEn.join(', ')})`,
      ...selectedAllo.sections.map((s) => `\n${s.heading}:\n${s.body}`),
      `\nٹاپ 5 کتب کے حوالے:`,
      ...selectedAllo.bookRefs.map((b, i) => `${i + 1}. ${b.bookTitle} (${b.author}): ${b.excerpt}`),
    ].join('\n');

    return (
      <div className="max-w-3xl mx-auto px-3 sm:px-4 pt-3 pb-12 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setSelectedAllo(null)}
            className="min-h-[42px] px-3.5 rounded-xl bg-white border border-[#DCE6E1] text-[#1D4E42] text-sm font-extrabold flex items-center gap-1.5 hover:bg-[#F3F8F6]"
          >
            <ArrowRight className="w-4 h-4" />
            <span>فہرست پر واپس</span>
          </button>

          <button
            type="button"
            onClick={() => copyText(fullCopy)}
            className="min-h-[42px] px-3.5 rounded-xl bg-[#EEF4FF] border border-[#C3D8FA] text-[#1E3A8A] text-xs font-extrabold flex items-center gap-1.5"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'کاپی ہو گیا' : 'مضمون کاپی'}</span>
          </button>
        </div>

        <article className="rounded-3xl bg-white border border-[#DCE6E1] shadow-sm p-5 sm:p-7 space-y-5">
          <header className="border-b border-[#E6EEEA] pb-4 space-y-2">
            <div className="text-xs font-extrabold text-[#1E40AF]">
              ایلوپیتھی · {selectedAllo.classUr} ({selectedAllo.classEn})
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#123D33]">{selectedAllo.genericUr}</h2>
            <p dir="ltr" className="text-sm font-bold text-[#3B5149] text-right">
              {selectedAllo.genericEn} · {selectedAllo.chemicalFormula}
            </p>
            <div className="rounded-2xl bg-[#EEF4FF] border border-[#C3D8FA] p-3 text-xs sm:text-sm space-y-1">
              <div>
                <strong className="text-[#1E3A8A]">اردو برانڈ نام:</strong>{' '}
                <span className="font-bold text-[#1F2937]">{selectedAllo.brandsUr.join('، ')}</span>
              </div>
              <div dir="ltr" className="text-right">
                <strong className="text-[#1E3A8A]">English Brands:</strong>{' '}
                <span className="font-bold text-[#1F2937]">{selectedAllo.brandsEn.join(', ')}</span>
              </div>
            </div>
          </header>

          {selectedAllo.sections.map((sec) => (
            <section key={sec.heading} className="space-y-1.5">
              <h3 className="text-base sm:text-lg font-black text-[#1E40AF]">{sec.heading}</h3>
              <p className="text-sm sm:text-base text-[#273B34] leading-8 whitespace-pre-line">{sec.body}</p>
            </section>
          ))}

          <BookRefsPanel refs={selectedAllo.bookRefs} accentClass="text-[#1E40AF]" />
        </article>
      </div>
    );
  }

  // --- Full A-to-Z Reader: Naturopathy ---
  if (selectedNat) {
    const fullCopy = [
      `${selectedNat.nameUr} (${selectedNat.nameEn})`,
      ...selectedNat.sections.map((s) => `\n${s.heading}:\n${s.body}`),
      `\nٹاپ 5 کتب کے حوالے:`,
      ...selectedNat.bookRefs.map((b, i) => `${i + 1}. ${b.bookTitle} (${b.author}): ${b.excerpt}`),
    ].join('\n');

    return (
      <div className="max-w-3xl mx-auto px-3 sm:px-4 pt-3 pb-12 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setSelectedNat(null)}
            className="min-h-[42px] px-3.5 rounded-xl bg-white border border-[#DCE6E1] text-[#1D4E42] text-sm font-extrabold flex items-center gap-1.5 hover:bg-[#F3F8F6]"
          >
            <ArrowRight className="w-4 h-4" />
            <span>فہرست پر واپس</span>
          </button>

          <button
            type="button"
            onClick={() => copyText(fullCopy)}
            className="min-h-[42px] px-3.5 rounded-xl bg-[#ECFEFF] border border-[#A5F3FC] text-[#0F766E] text-xs font-extrabold flex items-center gap-1.5"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'کاپی ہو گیا' : 'مضمون کاپی'}</span>
          </button>
        </div>

        <article className="rounded-3xl bg-white border border-[#DCE6E1] shadow-sm p-5 sm:p-7 space-y-5">
          <header className="border-b border-[#E6EEEA] pb-4">
            <div className="text-xs font-extrabold text-[#0F766E]">
              نیچر تھراپی · وٹامنز، غذائیت و فطری علاج
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#123D33] mt-1">{selectedNat.nameUr}</h2>
            <p dir="ltr" className="text-xs sm:text-sm font-semibold text-[#5C726A] mt-0.5 text-right">
              {selectedNat.nameEn}
            </p>
          </header>

          {selectedNat.sections.map((sec) => (
            <section key={sec.heading} className="space-y-1.5">
              <h3 className="text-base sm:text-lg font-black text-[#0F766E]">{sec.heading}</h3>
              <p className="text-sm sm:text-base text-[#273B34] leading-8 whitespace-pre-line">{sec.body}</p>
            </section>
          ))}

          <BookRefsPanel refs={selectedNat.bookRefs} accentClass="text-[#0F766E]" />
        </article>
      </div>
    );
  }

  // --- Full A-to-Z Reader: Food ---
  if (selectedFood) {
    const fullCopy = [
      `${selectedFood.nameUr} (${selectedFood.nameEn})`,
      `کیلوریز فی 100g: ${selectedFood.kcalPer100g} | پروٹین: ${selectedFood.protein}g | کارب: ${selectedFood.carbs}g | چکنائی: ${selectedFood.fat}g | فائبر: ${selectedFood.fiber}g | GI: ${selectedFood.glycemicIndex}`,
      ...selectedFood.sections.map((s) => `\n${s.heading}:\n${s.body}`),
      `\nٹاپ 5 کتب کے حوالے:`,
      ...selectedFood.bookRefs.map((b, i) => `${i + 1}. ${b.bookTitle} (${b.author}): ${b.excerpt}`),
    ].join('\n');

    return (
      <div className="max-w-3xl mx-auto px-3 sm:px-4 pt-3 pb-12 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setSelectedFood(null)}
            className="min-h-[42px] px-3.5 rounded-xl bg-white border border-[#DCE6E1] text-[#1D4E42] text-sm font-extrabold flex items-center gap-1.5 hover:bg-[#F3F8F6]"
          >
            <ArrowRight className="w-4 h-4" />
            <span>فہرست پر واپس</span>
          </button>

          <button
            type="button"
            onClick={() => copyText(fullCopy)}
            className="min-h-[42px] px-3.5 rounded-xl bg-[#FFF7ED] border border-[#FED7AA] text-[#9A3412] text-xs font-extrabold flex items-center gap-1.5"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'کاپی ہو گیا' : 'مضمون کاپی'}</span>
          </button>
        </div>

        <article className="rounded-3xl bg-white border border-[#DCE6E1] shadow-sm p-5 sm:p-7 space-y-5">
          <header className="border-b border-[#E6EEEA] pb-4 space-y-2">
            <div className="text-xs font-extrabold text-[#C2410C]">
              {selectedFood.categoryLabelUr} · {selectedFood.origin}
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#123D33]">{selectedFood.nameUr}</h2>
            <p dir="ltr" className="text-xs sm:text-sm font-semibold text-[#5C726A] text-right">
              {selectedFood.nameEn}
            </p>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 pt-2 text-center">
              <div className="rounded-xl bg-[#FFF7ED] border border-[#FED7AA] p-2">
                <div className="text-[10px] font-bold text-[#9A3412]">کیلوریز</div>
                <div className="text-sm font-black text-[#123D33] tabular-nums">{selectedFood.kcalPer100g}</div>
              </div>
              <div className="rounded-xl bg-[#F7FAF9] border border-[#DCE6E1] p-2">
                <div className="text-[10px] font-bold text-[#5C726A]">پروٹین</div>
                <div className="text-sm font-black text-[#123D33] tabular-nums">{selectedFood.protein}g</div>
              </div>
              <div className="rounded-xl bg-[#F7FAF9] border border-[#DCE6E1] p-2">
                <div className="text-[10px] font-bold text-[#5C726A]">کاربز</div>
                <div className="text-sm font-black text-[#123D33] tabular-nums">{selectedFood.carbs}g</div>
              </div>
              <div className="rounded-xl bg-[#F7FAF9] border border-[#DCE6E1] p-2">
                <div className="text-[10px] font-bold text-[#5C726A]">چکنائی</div>
                <div className="text-sm font-black text-[#123D33] tabular-nums">{selectedFood.fat}g</div>
              </div>
              <div className="rounded-xl bg-[#F7FAF9] border border-[#DCE6E1] p-2">
                <div className="text-[10px] font-bold text-[#5C726A]">فائبر</div>
                <div className="text-sm font-black text-[#123D33] tabular-nums">{selectedFood.fiber}g</div>
              </div>
              <div className="rounded-xl bg-[#ECF7F3] border border-[#BFE0D4] p-2">
                <div className="text-[10px] font-bold text-[#1B5548]">GI</div>
                <div className="text-sm font-black text-[#123D33] tabular-nums">{selectedFood.glycemicIndex}</div>
              </div>
            </div>
          </header>

          {selectedFood.sections.map((sec) => (
            <section key={sec.heading} className="space-y-1.5">
              <h3 className="text-base sm:text-lg font-black text-[#C2410C]">{sec.heading}</h3>
              <p className="text-sm sm:text-base text-[#273B34] leading-8 whitespace-pre-line">{sec.body}</p>
            </section>
          ))}

          <BookRefsPanel refs={selectedFood.bookRefs} accentClass="text-[#C2410C]" />
        </article>
      </div>
    );
  }

  // --- Main 7-Tab Directory View ---
  const activeCount =
    tab === 'diseases'
      ? filteredDiseases.length
      : tab === 'homeopathy'
        ? filteredHomeo.length
        : tab === 'herbs'
          ? filteredHerbs.length
          : tab === 'allopathy'
            ? filteredAllo.length
            : tab === 'naturopathy'
              ? filteredNat.length
              : tab === 'food'
                ? filteredFood.length
                : ENCYCLOPEDIA_STATS.lexiconCount;

  const hasFilters = Boolean(query.trim() || diseaseFilter !== 'all');

  const activeHHList = tab === 'homeopathy' ? filteredHomeo : tab === 'herbs' ? filteredHerbs : [];
  const activeUnitUr =
    tab === 'diseases'
      ? 'بیماریاں'
      : tab === 'homeopathy'
        ? 'ہومیو ادویات'
        : tab === 'herbs'
          ? 'جڑی بوٹیاں'
          : tab === 'allopathy'
            ? 'ایلوپیتھک ادویات'
            : tab === 'naturopathy'
              ? 'نیچر تھراپی اندراجات'
              : 'غذائیں';

  return (
    <div className="max-w-3xl mx-auto px-3 sm:px-4 pt-3 pb-12 space-y-4">
      <section className="rounded-3xl bg-white border border-[#DCE6E1] shadow-xs p-4 sm:p-5 space-y-3.5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <h2 className="text-xl sm:text-2xl font-black text-[#123D33] break-words">انسائیکلوپیڈیا</h2>
            <div className="text-[11px] font-bold text-[#52635D] mt-0.5 tabular-nums leading-relaxed">
              {ENCYCLOPEDIA_STATS.diseasesCount.toLocaleString()} بیماریاں · {ENCYCLOPEDIA_STATS.homeoCount.toLocaleString()} ہومیو · {ENCYCLOPEDIA_STATS.herbsCount.toLocaleString()} جڑی بوٹیاں · {ENCYCLOPEDIA_STATS.allopathyCount.toLocaleString()} ایلوپیتھک · {ENCYCLOPEDIA_STATS.naturopathyCount.toLocaleString()} نیچر تھراپی · {ENCYCLOPEDIA_STATS.foodCount.toLocaleString()} خوراک · {ENCYCLOPEDIA_STATS.lexiconCount.toLocaleString()} لغاتِ عربیہ
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0 pt-0.5">
            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="min-h-[34px] px-2.5 rounded-xl bg-[#FDF2F2] hover:bg-[#FCE4E4] border border-[#F5C6C6] text-[#9B1C1C] text-[11px] font-extrabold flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                <span>سلیکشن کلئیر کریں</span>
              </button>
            )}
            <BookOpen className="w-6 h-6 text-[#1B5548]" />
          </div>
        </div>

        {/* 7 Clean Separate Tabs with small counts */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 rounded-2xl bg-[#EEF3F1]">
          <button
            type="button"
            onClick={() => switchTab('diseases')}
            className={`min-h-[48px] px-2 py-1.5 rounded-xl text-center transition-colors ${
              tab === 'diseases' ? 'bg-[#1B5548] text-white shadow-xs' : 'text-[#2C473E] hover:bg-white/60'
            }`}
          >
            <div className="text-xs font-extrabold flex items-center justify-center gap-1">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>بیماریاں</span>
            </div>
            <div className={`text-[10px] font-bold tabular-nums ${tab === 'diseases' ? 'text-[#CBEFE2]' : 'text-[#5E736B]'}`}>
              {ENCYCLOPEDIA_STATS.diseasesCount.toLocaleString()}
            </div>
          </button>

          <button
            type="button"
            onClick={() => switchTab('homeopathy')}
            className={`min-h-[48px] px-2 py-1.5 rounded-xl text-center transition-colors ${
              tab === 'homeopathy' ? 'bg-[#1B5548] text-white shadow-xs' : 'text-[#2C473E] hover:bg-white/60'
            }`}
          >
            <div className="text-xs font-extrabold flex items-center justify-center gap-1">
              <FlaskConical className="w-3.5 h-3.5 shrink-0" />
              <span>ہومیو ادویات</span>
            </div>
            <div className={`text-[10px] font-bold tabular-nums ${tab === 'homeopathy' ? 'text-[#CBEFE2]' : 'text-[#5E736B]'}`}>
              {ENCYCLOPEDIA_STATS.homeoCount.toLocaleString()}
            </div>
          </button>

          <button
            type="button"
            onClick={() => switchTab('herbs')}
            className={`min-h-[48px] px-2 py-1.5 rounded-xl text-center transition-colors ${
              tab === 'herbs' ? 'bg-[#9A5B13] text-white shadow-xs' : 'text-[#2C473E] hover:bg-white/60'
            }`}
          >
            <div className="text-xs font-extrabold flex items-center justify-center gap-1">
              <Leaf className="w-3.5 h-3.5 shrink-0" />
              <span>جڑی بوٹیاں</span>
            </div>
            <div className={`text-[10px] font-bold tabular-nums ${tab === 'herbs' ? 'text-[#FDE68A]' : 'text-[#5E736B]'}`}>
              {ENCYCLOPEDIA_STATS.herbsCount.toLocaleString()}
            </div>
          </button>

          <button
            type="button"
            onClick={() => switchTab('allopathy')}
            className={`min-h-[48px] px-2 py-1.5 rounded-xl text-center transition-colors ${
              tab === 'allopathy' ? 'bg-[#1E40AF] text-white shadow-xs' : 'text-[#2C473E] hover:bg-white/60'
            }`}
          >
            <div className="text-xs font-extrabold flex items-center justify-center gap-1">
              <Pill className="w-3.5 h-3.5 shrink-0" />
              <span>ایلوپیتھک ادویات</span>
            </div>
            <div className={`text-[10px] font-bold tabular-nums ${tab === 'allopathy' ? 'text-[#BFDBFE]' : 'text-[#5E736B]'}`}>
              {ENCYCLOPEDIA_STATS.allopathyCount.toLocaleString()}
            </div>
          </button>

          <button
            type="button"
            onClick={() => switchTab('naturopathy')}
            className={`min-h-[48px] px-2 py-1.5 rounded-xl text-center transition-colors ${
              tab === 'naturopathy' ? 'bg-[#0F766E] text-white shadow-xs' : 'text-[#2C473E] hover:bg-white/60'
            }`}
          >
            <div className="text-xs font-extrabold flex items-center justify-center gap-1">
              <Sun className="w-3.5 h-3.5 shrink-0" />
              <span>نیچر تھراپی</span>
            </div>
            <div className={`text-[10px] font-bold tabular-nums ${tab === 'naturopathy' ? 'text-[#99F6E4]' : 'text-[#5E736B]'}`}>
              {ENCYCLOPEDIA_STATS.naturopathyCount.toLocaleString()}
            </div>
          </button>

          <button
            type="button"
            onClick={() => switchTab('food')}
            className={`min-h-[48px] px-2 py-1.5 rounded-xl text-center transition-colors ${
              tab === 'food' ? 'bg-[#C2410C] text-white shadow-xs' : 'text-[#2C473E] hover:bg-white/60'
            }`}
          >
            <div className="text-xs font-extrabold flex items-center justify-center gap-1">
              <Apple className="w-3.5 h-3.5 shrink-0" />
              <span>خوراک</span>
            </div>
            <div className={`text-[10px] font-bold tabular-nums ${tab === 'food' ? 'text-[#FED7AA]' : 'text-[#5E736B]'}`}>
              {ENCYCLOPEDIA_STATS.foodCount.toLocaleString()}
            </div>
          </button>

          <button
            type="button"
            onClick={() => switchTab('lexicon')}
            className={`col-span-2 sm:col-span-2 min-h-[48px] px-2 py-1.5 rounded-xl text-center transition-colors ${
              tab === 'lexicon' ? 'bg-[#5B21B6] text-white shadow-xs' : 'text-[#2C473E] hover:bg-white/60'
            }`}
          >
            <div className="text-xs font-extrabold flex items-center justify-center gap-1">
              <BookText className="w-3.5 h-3.5 shrink-0" />
              <span>لغاتِ عربیہ (6 مستند کتب · بشمول المنجد)</span>
            </div>
            <div className={`text-[10px] font-bold tabular-nums ${tab === 'lexicon' ? 'text-[#DDD6FE]' : 'text-[#5E736B]'}`}>
              {ENCYCLOPEDIA_STATS.lexiconCount.toLocaleString()} مادے
            </div>
          </button>
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-[#60736C] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              tab === 'diseases'
                ? 'بیماری یا ذیلی قسم تلاش کریں...'
                : tab === 'homeopathy'
                  ? 'ہومیو دوا، شوابے یا نوسوڈ تلاش کریں...'
                  : tab === 'herbs'
                    ? 'جڑی بوٹی یا ہرب تلاش کریں...'
                    : tab === 'allopathy'
                      ? 'برانڈ یا جینرک دوا تلاش کریں...'
                      : tab === 'naturopathy'
                        ? 'وٹامن، معدن یا قدرتی علاج تلاش کریں...'
                        : tab === 'food'
                          ? 'خوراک، پھل، سبزی یا پکوان تلاش کریں...'
                          : 'عربی لفظ یا مادہ لکھیں (اعراب کے بغیر بھی، مثلاً: علم، کتب، رحم)...'
            }
            className="w-full min-h-[46px] pr-10 pl-10 rounded-2xl border border-[#CBD9D3] bg-[#FBFCFC] text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#1B5548]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="تلاش صاف کریں"
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#60736C] hover:text-[#123D33]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Quick Search Chips */}
        <div className="flex flex-wrap gap-1.5">
          {QUICK_CHIPS[tab].map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => setQuery(chip)}
              className="px-2.5 py-1 rounded-full bg-[#F1F6F4] hover:bg-[#E1EEE9] border border-[#D4E2DC] text-[11px] font-bold text-[#1E463B] transition-colors"
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Disease sub-filter row (no result counts) */}
        {tab === 'diseases' && (
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {(
              [
                {id: 'all', label: 'تمام'},
                {id: 'main', label: 'بنیادی امراض'},
                {id: 'sub', label: 'ذیلی اقسام'},
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setDiseaseFilter(f.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                  diseaseFilter === f.id
                    ? 'bg-[#EAF6F1] border-[#1B5548] text-[#123D33]'
                    : 'bg-white border-[#DCE6E1] text-[#4C615A]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        )}
      </section>

      {tab === 'lexicon' ? (
        <ArabicLexiconPanel tone="light" externalQuery={query} />
      ) : (
        <>
          {/* Active Filtered Count */}
          <div className="text-[11px] font-bold text-[#52635D] tabular-nums">
            کل نتائج: {activeCount.toLocaleString()}
          </div>

          {/* Results List (paginated in batches of 50 for fast rendering) */}
          <div className="space-y-2.5">
            {tab === 'diseases' &&
              filteredDiseases.slice(0, visibleCount).map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setSelectedDisease(d)}
                  className="w-full rounded-2xl bg-white hover:bg-[#F6FAF8] border border-[#DCE6E1] p-4 text-right transition-colors shadow-2xs [content-visibility:auto] [contain-intrinsic-size:112px]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold text-[#1B5548]">
                        {d.categoryName} · {d.kind === 'sub' ? `ذیلی: ${d.parentName}` : 'بنیادی مرض'}
                      </div>
                      <h3 className="text-base sm:text-lg font-black text-[#123D33] mt-0.5 break-words">{d.name}</h3>
                      <div dir="ltr" className="text-[11px] text-[#60736C] text-right">
                        {d.englishName}
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[#1B5548] shrink-0 mt-1">مکمل مضمون ←</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#425850] mt-2 line-clamp-2 leading-relaxed">{d.summary}</p>
                </button>
              ))}

            {(tab === 'homeopathy' || tab === 'herbs') &&
              activeHHList.slice(0, visibleCount).map((e) => {
                const isHerb = e.subtype === 'herb';
                return (
                  <button
                    key={e.id}
                    type="button"
                    onClick={() => setSelectedHH(e)}
                    className="w-full rounded-2xl bg-white hover:bg-[#F6FAF8] border border-[#DCE6E1] p-4 text-right transition-colors shadow-2xs [content-visibility:auto] [contain-intrinsic-size:112px]"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className={`text-[11px] font-bold flex items-center gap-1 ${isHerb ? 'text-[#9A5B13]' : 'text-[#1B5548]'}`}>
                          {isHerb ? <Leaf className="w-3 h-3 shrink-0" /> : <FlaskConical className="w-3 h-3 shrink-0" />}
                          <span>{e.subtitle}</span>
                        </div>
                        <h3 className="text-base sm:text-lg font-black text-[#123D33] mt-0.5 break-words">{e.nameUr}</h3>
                        <div dir="ltr" className="text-[11px] text-[#60736C] text-right">
                          {e.nameEn}
                        </div>
                      </div>
                      <span className={`text-xs font-bold shrink-0 mt-1 ${isHerb ? 'text-[#9A5B13]' : 'text-[#1B5548]'}`}>
                        تفصیل ←
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#425850] mt-2 line-clamp-2 leading-relaxed">
                      {e.activeIngredients}
                    </p>
                  </button>
                );
              })}

            {tab === 'allopathy' &&
              filteredAllo.slice(0, visibleCount).map((e) => (
                <button
                  key={e.id}
                  type="button"
                  onClick={() => setSelectedAllo(e)}
                  className="w-full rounded-2xl bg-white hover:bg-[#F4F8FF] border border-[#D4E0F5] p-4 text-right transition-colors shadow-2xs [content-visibility:auto] [contain-intrinsic-size:112px]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold text-[#1E40AF]">{e.classUr}</div>
                      <h3 className="text-base sm:text-lg font-black text-[#123D33] mt-0.5">{e.genericUr}</h3>
                      <div dir="ltr" className="text-xs font-semibold text-[#475569] text-right">
                        {e.genericEn}
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[#1E40AF] shrink-0 mt-1">مکمل مضمون ←</span>
                  </div>
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#2E425F]">
                    <span>
                      <strong className="text-[#1E3A8A]">اردو برانڈ:</strong> {e.brandsUr.slice(0, 3).join('، ')}
                    </span>
                    <span dir="ltr" className="text-[#475569]">
                      {e.brandsEn.slice(0, 3).join(', ')}
                    </span>
                  </div>
                </button>
              ))}

            {tab === 'naturopathy' &&
              filteredNat.slice(0, visibleCount).map((e) => (
                <button
                  key={e.id}
                  type="button"
                  onClick={() => setSelectedNat(e)}
                  className="w-full rounded-2xl bg-white hover:bg-[#F0FDFA] border border-[#CCFBF1] p-4 text-right transition-colors shadow-2xs [content-visibility:auto] [contain-intrinsic-size:112px]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold text-[#0F766E]">نیچر تھراپی · {e.remedy.form}</div>
                      <h3 className="text-base sm:text-lg font-black text-[#123D33] mt-0.5">{e.nameUr}</h3>
                      <div dir="ltr" className="text-xs font-semibold text-[#475569] text-right">
                        {e.nameEn}
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[#0F766E] shrink-0 mt-1">مکمل مضمون ←</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#37514C] mt-2 line-clamp-2 leading-relaxed">
                    {e.activeIngredients}
                  </p>
                </button>
              ))}

            {tab === 'food' &&
              filteredFood.slice(0, visibleCount).map((e) => (
                <button
                  key={e.id}
                  type="button"
                  onClick={() => setSelectedFood(e)}
                  className="w-full rounded-2xl bg-white hover:bg-[#FFF7ED] border border-[#FED7AA] p-4 text-right transition-colors shadow-2xs [content-visibility:auto] [contain-intrinsic-size:112px]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold text-[#C2410C]">{e.categoryLabelUr}</div>
                      <h3 className="text-base sm:text-lg font-black text-[#123D33] mt-0.5 break-words">{e.nameUr}</h3>
                      <div dir="ltr" className="text-xs font-semibold text-[#475569] text-right">
                        {e.nameEn}
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[#C2410C] shrink-0 mt-1">مکمل مضمون ←</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#425850] mt-2 line-clamp-2 leading-relaxed tabular-nums">
                    {e.kcalPer100g} kcal · پروٹین {e.protein}g · کاربز {e.carbs}g · فائبر {e.fiber}g · GI {e.glycemicIndex}
                  </p>
                </button>
              ))}

            {activeCount === 0 && (
              <div className="rounded-3xl bg-white border border-[#DCE6E1] p-10 text-center text-sm text-[#556B63]">
                اس تلاش کے مطابق کوئی مضمون نہیں ملا۔ براہِ کرم کوئی دوسرا نام لکھ کر دیکھیں۔
              </div>
            )}
          </div>

          <LoadMoreBar
            shown={Math.min(visibleCount, activeCount)}
            total={activeCount}
            step={50}
            unitUr={activeUnitUr}
            onLoadMore={() => setVisibleCount((prev) => prev + 50)}
          />
        </>
      )}
    </div>
  );
};
