import React, {useMemo, useState} from 'react';
import {Check, Copy, MoonStar, Search} from 'lucide-react';
import {DREAM_CATEGORIES, DREAM_INTERPRETATIONS, searchDreams} from '../../data/dreamInterpretations';

export const DreamInterpretationHub: React.FC = () => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('سب');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(40);

  const results = useMemo(() => searchDreams(query, category), [query, category]);

  return (
    <div className="space-y-3 text-right">
      <div className="rounded-2xl bg-[#F4FAF7] border border-[#DCE6E1] p-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <MoonStar className="w-5 h-5 text-[#1B5548] shrink-0" />
          <div>
            <div className="text-sm font-black text-[#123D33]">اسلامی خوابوں کی تعبیر</div>
            <div className="text-[11px] text-[#52635D]">
              تعبیر الرؤیا (ابنِ سیرینؒ، النابلسیؒ، معلم التعبیر) · {DREAM_INTERPRETATIONS.length}+ علامات و تفصیلی تعبیرات
            </div>
          </div>
        </div>
      </div>

      <div className="relative">
        <Search className="w-4 h-4 text-[#5E736B] absolute right-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setVisibleCount(40);
          }}
          placeholder="خواب میں دیکھی گئی چیز لکھیں (مثلاً: سانپ، پانی، شادی، سونا، نماز)..."
          className="w-full min-h-[42px] pr-9 pl-3 rounded-2xl border border-[#CBD9D2] bg-white text-xs sm:text-sm text-[#172824] outline-none focus:border-[#1B5548]"
        />
      </div>

      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {DREAM_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => {
              setCategory(cat);
              setVisibleCount(40);
            }}
            className={`min-h-[32px] px-3 rounded-full text-xs font-bold shrink-0 whitespace-nowrap border transition-colors ${
              category === cat
                ? 'bg-[#1B5548] border-[#1B5548] text-white'
                : 'bg-white border-[#DCE6E1] text-[#2C473E]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="text-[11px] font-bold text-[#52635D]">
        ملنے والی تعبیرات: {results.length}
      </div>

      <div className="space-y-2.5 max-h-[560px] overflow-y-auto pl-0.5">
        {results.length === 0 ? (
          <div className="rounded-2xl bg-white border border-[#DCE6E1] p-6 text-center text-xs font-bold text-[#52635D]">
            اس لفظ پر کوئی تعبیر نہیں ملی — کوئی اور آسان لفظ آزمائیں۔
          </div>
        ) : (
          <>
            {results.slice(0, visibleCount).map((entry) => (
              <div
                key={entry.id}
                className="rounded-2xl bg-white border border-[#DCE6E1] p-3.5 space-y-1.5 shadow-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-black text-[#123D33]">{entry.symbolUr}</h4>
                    <span className="text-[10px] font-bold text-[#1B5548]">{entry.categoryUr}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const txt = `خواب: ${entry.symbolUr}\nتعبیر: ${entry.interpretationUr}\nحوالہ: ${entry.sourceUr}`;
                      void navigator.clipboard?.writeText(txt);
                      setCopiedId(entry.id);
                      window.setTimeout(() => setCopiedId((p) => (p === entry.id ? null : p)), 1600);
                    }}
                    className="min-h-[28px] px-2 rounded-lg bg-[#F3F6F4] hover:bg-[#E2EBE7] text-[#1B5548] text-[10px] font-bold flex items-center gap-1 shrink-0"
                  >
                    {copiedId === entry.id ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedId === entry.id ? 'کاپی ہو گیا' : 'کاپی'}</span>
                  </button>
                </div>
                <p className="whitespace-pre-line text-xs sm:text-sm text-[#273B34] leading-7">{entry.interpretationUr}</p>
                <div className="text-[10px] font-semibold text-[#60736C]">حوالہ: {entry.sourceUr}</div>
              </div>
            ))}

            {results.length > visibleCount && (
              <button
                type="button"
                onClick={() => setVisibleCount((n) => n + 60)}
                className="w-full min-h-[42px] rounded-2xl bg-[#EAF6F1] hover:bg-[#D7EEE5] border border-[#B6DDD0] text-[#144B3F] text-xs font-black"
              >
                مزید تعبیرات دکھائیں ({results.length - visibleCount} باقی)
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
};
