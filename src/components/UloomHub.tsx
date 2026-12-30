import React, {useCallback, useEffect, useState} from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  Sparkles,
} from 'lucide-react';
import {ULOOM_SCIENCES, type UloomScience} from '../data/uloomData';

interface UloomHubProps {
  onRegisterBack?: (handler: (() => boolean) | null, active: boolean) => void;
}

export const UloomHub: React.FC<UloomHubProps> = ({onRegisterBack}) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedIndex = selectedId
    ? ULOOM_SCIENCES.findIndex((s) => s.id === selectedId)
    : -1;
  const selected: UloomScience | null =
    selectedIndex >= 0 ? ULOOM_SCIENCES[selectedIndex] : null;

  const stepBack = useCallback((): boolean => {
    if (selectedId !== null) {
      setSelectedId(null);
      return true;
    }
    return false;
  }, [selectedId]);

  useEffect(() => {
    if (!onRegisterBack) return;
    onRegisterBack(stepBack, selectedId !== null);
    return () => onRegisterBack(null, false);
  }, [onRegisterBack, stepBack, selectedId]);

  // STRICT SINGLE-FOCUS VIEW: when one science is selected, hide all other 9!
  if (selected) {
    const prevScience = selectedIndex > 0 ? ULOOM_SCIENCES[selectedIndex - 1] : null;
    const nextScience =
      selectedIndex < ULOOM_SCIENCES.length - 1 ? ULOOM_SCIENCES[selectedIndex + 1] : null;

    return (
      <div className="max-w-3xl mx-auto px-3 sm:px-4 pt-3 pb-24 space-y-4 text-right">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setSelectedId(null)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#DCE6E1] text-xs font-extrabold text-[#123D33] hover:bg-[#ECF7F3] shadow-xs"
          >
            <ArrowRight className="w-4 h-4" />
            <span>تمام {ULOOM_SCIENCES.length} علوم کی فہرست</span>
          </button>
          <span className="px-2.5 py-1 rounded-xl bg-[#EAF6F1] text-[#1B5548] text-[11px] font-black">
            {selected.categoryUr} · {selected.number}/{ULOOM_SCIENCES.length}
          </span>
        </div>

        <article className="rounded-3xl bg-white border border-[#DCE6E1] shadow-sm overflow-hidden">
          <div className="bg-gradient-to-l from-[#123D33] to-[#1B5548] text-white p-5 space-y-1.5">
            <div className="text-[11px] font-bold text-[#A7F3D0] font-serif">
              {selected.arabicTitleUr}
            </div>
            <h2 className="text-2xl font-black leading-snug">{selected.titleUr}</h2>
            <p className="text-xs sm:text-sm text-[#DCEFE8] font-medium leading-relaxed">
              {selected.shortDescUr}
            </p>
          </div>

          <div className="p-4 sm:p-5 space-y-4">
            <section className="rounded-2xl bg-[#F4FAF7] border border-[#CFE4DA] p-4 space-y-1.5">
              <h3 className="text-sm font-black text-[#123D33]">1. یہ علم کیا ہے؟</h3>
              <p className="text-sm text-[#1E332C] leading-7 whitespace-pre-line">
                {selected.whatIsUr}
              </p>
            </section>

            <section className="rounded-2xl bg-white border border-[#DCE6E1] p-4 space-y-1.5">
              <h3 className="text-sm font-black text-[#123D33]">2. کیوں پڑھا اور استعمال کیا جاتا ہے؟</h3>
              <p className="text-sm text-[#1E332C] leading-7 whitespace-pre-line">
                {selected.whyUr}
              </p>
            </section>

            <section className="rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] p-4 space-y-1.5">
              <h3 className="text-sm font-black text-[#1E3A8A]">3. کیسے سیکھا اور استعمال کیا جائے؟ (مکمل طریقہ)</h3>
              <p className="text-sm text-[#1E3A8A] leading-7 whitespace-pre-line">
                {selected.howUr}
              </p>
            </section>

            <section className="rounded-2xl bg-white border border-[#DCE6E1] p-4 space-y-2">
              <h3 className="text-sm font-black text-[#123D33]">4. بنیادی قواعد و اصول</h3>
              <ul className="space-y-2">
                {selected.rulesUr.map((rule, i) => (
                  <li
                    key={i}
                    className="rounded-xl bg-[#F7FBF9] border border-[#E2EEE8] px-3 py-2 text-xs sm:text-sm text-[#1E332C] leading-6 flex items-start gap-2"
                  >
                    <span className="w-5 h-5 rounded-md bg-[#1B5548] text-white text-[10px] font-black flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                      {i + 1}
                    </span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl bg-[#F8FAFC] border border-[#CBD5E1] p-4 space-y-1.5">
              <h3 className="text-sm font-black text-[#0F172A]">5. تفصیلی تاریخی و علمی وضاحت</h3>
              <p className="text-sm text-[#334155] leading-7 whitespace-pre-line">
                {selected.detailsUr}
              </p>
            </section>

            <section className="rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] p-4 space-y-1.5">
              <h3 className="text-sm font-black text-[#065F46]">6. عملی استعمال</h3>
              <p className="text-sm text-[#047857] leading-7">{selected.usageUr}</p>
            </section>

            <section className="rounded-2xl bg-white border border-[#DCE6E1] p-4 space-y-2">
              <h3 className="text-sm font-black text-[#123D33] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#1B5548]" />
                {selected.keyTableTitleUr}
              </h3>
              <div className="space-y-1.5">
                {selected.keyTable.map((row, i) => (
                  <div
                    key={i}
                    className="rounded-xl bg-[#F5FAF8] border border-[#DDEBE4] p-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1"
                  >
                    <div>
                      <div className="text-xs font-black text-[#123D33]">{row.labelUr}</div>
                      <div className="text-[11px] font-semibold text-[#52635D]">{row.noteUr}</div>
                    </div>
                    <div className="text-xs font-black text-[#1B5548] bg-white border border-[#CFE4DA] px-2.5 py-1 rounded-lg self-start sm:self-center">
                      {row.valueUr}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] p-3.5 flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-[#D97706] shrink-0 mt-1" />
              <div className="text-xs sm:text-sm text-[#78350F] leading-6 font-semibold">
                <span className="font-black">اہم احتیاط و علمی حد: </span>
                {selected.cautionUr}
              </div>
            </section>
          </div>
        </article>

        {/* Prev / Next Science Switcher */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            disabled={!prevScience}
            onClick={() => prevScience && setSelectedId(prevScience.id)}
            className="min-h-[46px] px-3 py-2 rounded-2xl bg-white border border-[#DCE6E1] hover:bg-[#F2F9F6] disabled:opacity-35 text-xs font-black text-[#123D33] flex items-center justify-center gap-1.5 shadow-xs"
          >
            <ChevronRight className="w-4 h-4" />
            <span className="truncate">{prevScience ? prevScience.titleUr : 'پہلا علم'}</span>
          </button>
          <button
            type="button"
            disabled={!nextScience}
            onClick={() => nextScience && setSelectedId(nextScience.id)}
            className="min-h-[46px] px-3 py-2 rounded-2xl bg-[#1B5548] hover:bg-[#144439] disabled:opacity-35 text-xs font-black text-white flex items-center justify-center gap-1.5 shadow-xs"
          >
            <span className="truncate">{nextScience ? nextScience.titleUr : 'آخری علم'}</span>
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  // VERTICAL LIST (matching Home Page style)
  return (
    <div className="max-w-3xl mx-auto px-3 sm:px-4 pt-3 pb-24 space-y-4 text-right">
      <section className="rounded-3xl bg-gradient-to-l from-[#123D33] to-[#1B5548] text-white p-5 shadow-md">
        <div className="flex items-center gap-2.5">
          <span className="w-10 h-10 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
            <Compass className="w-5 h-5 text-[#FDE047]" />
          </span>
          <div>
            <h2 className="text-xl sm:text-2xl font-black">علومِ روایتی و لسانی</h2>
            <p className="text-[11px] font-bold text-[#CBEFE2] mt-0.5">
              کل {ULOOM_SCIENCES.length} علوم · مکمل اے ٹو زی تعارف، قواعد اور استعمال
            </p>
          </div>
        </div>
      </section>

      <section aria-label="علوم کی فہرست" className="grid grid-cols-1 gap-2.5">
        {ULOOM_SCIENCES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setSelectedId(item.id);
              window.scrollTo(0, 0);
            }}
            className="w-full min-h-[68px] px-4 py-3.5 rounded-2xl bg-white hover:bg-[#F2F9F6] border border-[#DCE6E1] hover:border-[#1B5548]/60 flex items-center justify-between gap-3 text-right shadow-xs transition-all"
          >
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <span className="w-10 h-10 rounded-xl bg-[#EAF6F1] text-[#1B5548] font-black text-sm flex items-center justify-center shrink-0 tabular-nums">
                {item.number}
              </span>
              <div className="min-w-0">
                <div className="text-base font-black text-[#123D33] leading-snug">
                  {item.titleUr}
                </div>
                <div className="text-[11px] font-bold text-[#5E736B] mt-0.5 truncate">
                  {item.shortDescUr}
                </div>
              </div>
            </div>
            <ChevronLeft className="w-4 h-4 text-[#1B5548] shrink-0" />
          </button>
        ))}
      </section>
    </div>
  );
};
