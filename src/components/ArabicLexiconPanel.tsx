import React, {useMemo, useState, useEffect} from 'react';
import {BookText, Search, X, ChevronDown, ChevronUp} from 'lucide-react';
import {
  ARABIC_LEXICON_BOOKS,
  ARABIC_LEXICON_ENTRIES,
  searchArabicLexicon,
} from '../data/arabicLexiconData';
import {LoadMoreBar} from './LoadMoreBar';

interface ArabicLexiconPanelProps {
  tone?: 'light' | 'dark';
  externalQuery?: string;
}

const QUICK_CHIPS = ['علم', 'رحم', 'صبر', 'حمد', 'کتب', 'نور', 'سلم', 'هدی'];

export const ArabicLexiconPanel: React.FC<ArabicLexiconPanelProps> = ({
  tone = 'light',
  externalQuery,
}) => {
  const [localQuery, setLocalQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(50);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const query = externalQuery !== undefined ? externalQuery : localQuery;
  const isDark = tone === 'dark';

  const results = useMemo(() => {
    const q = query.trim();
    return q ? searchArabicLexicon(q) : ARABIC_LEXICON_ENTRIES;
  }, [query]);

  useEffect(() => {
    setVisibleCount(50);
    if (query.trim() && results.length > 0) {
      setExpandedId(results[0].id);
    } else if (!query.trim()) {
      setExpandedId(ARABIC_LEXICON_ENTRIES[0]?.id ?? null);
    }
  }, [query, results.length]);

  const displayed = useMemo(
    () => results.slice(0, visibleCount),
    [results, visibleCount],
  );

  const bookMap = useMemo(() => {
    const m = new Map<string, (typeof ARABIC_LEXICON_BOOKS)[number]>();
    for (const b of ARABIC_LEXICON_BOOKS) m.set(b.id, b);
    return m;
  }, []);

  return (
    <div dir="rtl" className="space-y-3">
      {/* Header & Honest Classical Summary Note */}
      <div
        className={`rounded-2xl p-3 border ${
          isDark
            ? 'bg-emerald-950/60 border-emerald-400/25 text-white'
            : 'bg-[#F4FAF7] border-[#CCE4D9] text-[#123D33]'
        }`}
      >
        <div className="flex items-start justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            <BookText className={`w-4 h-4 shrink-0 ${isDark ? 'text-amber-300' : 'text-[#0E5E4B]'}`} />
            <div>
              <h3 className="text-sm font-black leading-snug">
                عربی کی {ARABIC_LEXICON_BOOKS.length} مستند کلاسیکی لغات (بشمول المنجد · بغیر اعراب تلاش)
              </h3>
              <p className={`text-[11px] font-bold mt-0.5 ${isDark ? 'text-emerald-200/85' : 'text-[#52635D]'}`}>
                کل مادے / الفاظ: {ARABIC_LEXICON_ENTRIES.length.toLocaleString('en-US')} · {ARABIC_LEXICON_BOOKS.length} کتب · نتائج: {results.length.toLocaleString('en-US')}
              </p>
            </div>
          </div>
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {ARABIC_LEXICON_BOOKS.map((book) => (
            <span
              key={book.id}
              className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                isDark
                  ? 'bg-white/10 border-white/15 text-emerald-100'
                  : 'bg-white border-[#D3E7DE] text-[#1C4D3E]'
              }`}
            >
              {book.titleUr}
            </span>
          ))}
        </div>
        <p className={`text-[10px] leading-relaxed mt-2 ${isDark ? 'text-emerald-200/75' : 'text-[#5F736B]'}`}>
          نوٹ: اس آف لائن ایپ میں چھ مستند لغات (بشمول المنجد) کا تفصیلی عربی متن اور ہر ایک کے نیچے اس کا پورا اردو ترجمہ شامل کیا گیا ہے۔ کوئی بھی عربی لفظ بغیر زبر، زیر، پیش کے لکھ کر تلاش کریں — مثلاً: علم، العليم، رحم، مكتوب، صبر۔
        </p>
      </div>

      {/* Internal Search Input when not driven externally */}
      {externalQuery === undefined && (
        <div className="relative">
          <Search
            className={`w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none ${
              isDark ? 'text-emerald-300' : 'text-[#527A6C]'
            }`}
          />
          <input
            type="text"
            value={localQuery}
            onChange={(e) => setLocalQuery(e.target.value)}
            placeholder="عربی لفظ یا مادہ بغیر اعراب لکھیں (مثلاً: علم، رحم، مکتوب)..."
            className={`w-full pr-9 pl-9 py-2.5 rounded-2xl text-xs sm:text-sm font-bold border outline-none transition-colors ${
              isDark
                ? 'bg-black/30 border-emerald-400/30 text-white placeholder:text-emerald-200/50 focus:border-amber-300'
                : 'bg-white border-[#C5DDD3] text-[#123D33] placeholder:text-[#6D857B] focus:border-[#0E5E4B]'
            }`}
          />
          {localQuery && (
            <button
              type="button"
              onClick={() => setLocalQuery('')}
              aria-label="تلاش صاف کریں"
              className="absolute left-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-black/10"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      )}

      {/* Quick chips */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        {QUICK_CHIPS.map((chip) => {
          const active = query.trim() === chip;
          return (
            <button
              key={chip}
              type="button"
              onClick={() => {
                if (externalQuery === undefined) {
                  setLocalQuery(chip);
                }
              }}
              className={`shrink-0 px-3 py-1 rounded-full text-xs font-bold border transition-colors ${
                active
                  ? isDark
                    ? 'bg-amber-400 text-emerald-950 border-amber-300'
                    : 'bg-[#0E5E4B] text-white border-[#0E5E4B]'
                  : isDark
                    ? 'bg-white/10 text-emerald-100 border-white/15 hover:bg-white/15'
                    : 'bg-white text-[#123D33] border-[#D3E7DE] hover:bg-[#EAF6F1]'
              }`}
            >
              {chip}
            </button>
          );
        })}
      </div>

      {/* Results List */}
      {results.length === 0 ? (
        <div
          className={`rounded-2xl p-6 text-center border text-xs font-bold ${
            isDark
              ? 'bg-white/5 border-white/15 text-emerald-100'
              : 'bg-[#F8FCFA] border-[#DCECE5] text-[#52635D]'
          }`}
        >
          اس لفظ یا مادے سے متعلق لغت میں کوئی اندراج نہیں ملا۔ کوئی اور عربی لفظ بغیر اعراب لکھ کر کوشش کریں۔
        </div>
      ) : (
        <div className="space-y-2.5">
          {displayed.map((item) => {
            const isOpen = expandedId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-2xl border overflow-hidden transition-colors ${
                  isDark
                    ? 'bg-black/25 border-emerald-400/20'
                    : 'bg-white border-[#D4E6DF] shadow-2xs'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : item.id)}
                  className="w-full px-3.5 py-3 flex items-start justify-between gap-2 text-right"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className={`text-base font-black ${
                          isDark ? 'text-amber-300' : 'text-[#0E5E4B]'
                        }`}
                        style={{fontFamily: 'Amiri, Traditional Arabic, serif'}}
                      >
                        {item.rootAr}
                      </span>
                      <span
                        className={`text-[11px] font-bold px-2 py-0.5 rounded-lg ${
                          isDark
                            ? 'bg-emerald-500/20 text-emerald-100'
                            : 'bg-[#EAF6F1] text-[#123D33]'
                        }`}
                      >
                        {item.headwordAr}
                      </span>
                      <span
                        className={`text-[10px] font-bold ${
                          isDark ? 'text-emerald-200/70' : 'text-[#60766D]'
                        }`}
                      >
                        {item.categoryUr}
                      </span>
                    </div>
                    <p
                      className={`text-xs font-bold mt-1 leading-relaxed ${
                        isDark ? 'text-white/90' : 'text-[#204237]'
                      }`}
                    >
                      {item.meaningUr}
                    </p>
                  </div>
                  <div className="shrink-0 mt-1 flex items-center gap-1">
                    <span
                      className={`text-[10px] font-bold tabular-nums ${
                        isDark ? 'text-emerald-200/80' : 'text-[#52635D]'
                      }`}
                    >
                      {ARABIC_LEXICON_BOOKS.length} کتب
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div
                    className={`px-3.5 pb-3.5 pt-1 space-y-2.5 border-t ${
                      isDark ? 'border-white/10' : 'border-[#E6F1EC]'
                    }`}
                  >
                    {item.entries.map((entry) => {
                      const book = bookMap.get(entry.bookId);
                      if (!book) return null;
                      return (
                        <div
                          key={entry.bookId}
                          className={`rounded-xl p-2.5 border ${
                            isDark
                              ? 'bg-white/5 border-white/10'
                              : 'bg-[#F8FCFA] border-[#E0EFE8]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 flex-wrap mb-1.5">
                            <span
                              className={`text-xs font-black ${
                                isDark ? 'text-amber-300' : 'text-[#0E5E4B]'
                              }`}
                            >
                              {book.titleUr}
                            </span>
                            <span
                              className={`text-[10px] font-bold ${
                                isDark ? 'text-emerald-200/75' : 'text-[#5C7269]'
                              }`}
                            >
                              {book.authorUr} ({book.deathYearUr})
                            </span>
                          </div>
                          {/* Arabic text */}
                          <p
                            dir="rtl"
                            className={`text-sm leading-[1.9] font-semibold mb-1.5 ${
                              isDark ? 'text-white' : 'text-[#122E25]'
                            }`}
                            style={{fontFamily: 'Amiri, Traditional Arabic, serif'}}
                          >
                            {entry.arabicText}
                          </p>
                          {/* Urdu translation directly underneath */}
                          <div
                            className={`text-xs leading-relaxed pt-1.5 border-t font-medium ${
                              isDark
                                ? 'border-white/10 text-emerald-100/95'
                                : 'border-[#E2EFE9] text-[#284A3F]'
                            }`}
                          >
                            <span className="font-black ml-1">اردو ترجمہ: </span>
                            {entry.urduTranslation}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      <LoadMoreBar
        shown={displayed.length}
        total={results.length}
        step={50}
        unitUr="مادے"
        tone={tone}
        onLoadMore={() => setVisibleCount((prev) => prev + 50)}
      />
    </div>
  );
};
