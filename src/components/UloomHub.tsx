import React, {useCallback, useEffect, useState} from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Compass,
  Sparkles,
} from 'lucide-react';
import {
  ESOTERIC_ULOOM_SCIENCES,
  INFORMATIVE_ULOOM_SCIENCES,
  ULOOM_SCIENCES,
  type UloomScience,
  type UloomScienceGroup,
} from '../data/uloomData';
import {UloomDiagram} from './UloomDiagrams';

interface UloomHubProps {
  onRegisterBack?: (handler: (() => boolean) | null, active: boolean) => void;
}

export const UloomHub: React.FC<UloomHubProps> = ({onRegisterBack}) => {
  const [selectedGroup, setSelectedGroup] = useState<UloomScienceGroup | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const activeList: UloomScience[] =
    selectedGroup === 'esoteric'
      ? ESOTERIC_ULOOM_SCIENCES
      : selectedGroup === 'informative'
        ? INFORMATIVE_ULOOM_SCIENCES
        : [];

  const selectedIndex = selectedId
    ? activeList.findIndex((s) => s.id === selectedId)
    : -1;
  const selected: UloomScience | null =
    selectedIndex >= 0 ? activeList[selectedIndex] : null;

  const stepBack = useCallback((): boolean => {
    if (selectedId !== null) {
      setSelectedId(null);
      return true;
    }
    if (selectedGroup !== null) {
      setSelectedGroup(null);
      return true;
    }
    return false;
  }, [selectedId, selectedGroup]);

  useEffect(() => {
    if (!onRegisterBack) return;
    onRegisterBack(stepBack, selectedId !== null || selectedGroup !== null);
    return () => onRegisterBack(null, false);
  }, [onRegisterBack, stepBack, selectedId, selectedGroup]);

  // LEVEL 3: STRICT SINGLE-FOCUS ARTICLE VIEW (hides list and sibling sciences)
  if (selected && selectedGroup) {
    const prevScience = selectedIndex > 0 ? activeList[selectedIndex - 1] : null;
    const nextScience =
      selectedIndex < activeList.length - 1 ? activeList[selectedIndex + 1] : null;
    const groupTitle =
      selectedGroup === 'esoteric' ? 'پراسرار علوم کی فہرست' : 'معلوماتی علوم کی فہرست';

    return (
      <div className="max-w-3xl mx-auto px-3 sm:px-4 pt-3 pb-24 space-y-4 text-right">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => {
              setSelectedId(null);
              window.scrollTo(0, 0);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#DCE6E1] text-xs font-extrabold text-[#123D33] hover:bg-[#ECF7F3] shadow-xs"
          >
            <ArrowRight className="w-4 h-4" />
            <span>{groupTitle}</span>
          </button>
          <span className="px-2.5 py-1 rounded-xl bg-[#EAF6F1] text-[#1B5548] text-[11px] font-black">
            {selected.categoryUr} · {selected.number}/{activeList.length}
          </span>
        </div>

        <article className="rounded-3xl bg-white border border-[#DCE6E1] shadow-sm overflow-hidden">
          <div className="bg-gradient-to-l from-[#123D33] to-[#1B5548] text-white p-5 space-y-1.5">
            <div className="text-[11px] font-bold text-[#A7F3D0] font-serif">
              {selected.arabicTitleUr}
            </div>
            <h2 className="text-xl sm:text-2xl font-black leading-snug">{selected.titleUr}</h2>
            <p className="text-xs sm:text-sm text-[#DCEFE8] font-medium leading-relaxed">
              {selected.shortDescUr}
            </p>
          </div>

          <div className="p-4 sm:p-5 space-y-4">
            {/* Vector Illustration Diagram */}
            <UloomDiagram diagramId={selected.diagramId} />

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
              <h3 className="text-sm font-black text-[#1E3A8A]">3. کیسے سیکھا اور عملی طور پر پرکھا جائے؟</h3>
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
                {selected.keyTableTitleUr} ({selected.keyTable.length})
              </h3>
              <div className="space-y-1.5">
                {selected.keyTable.map((row, i) => (
                  <div
                    key={i}
                    className="rounded-xl bg-[#F5FAF8] border border-[#DDEBE4] p-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-black text-[#123D33]">{row.labelUr}</div>
                      <div className="text-[11px] font-semibold text-[#52635D] leading-5 mt-0.5">
                        {row.noteUr}
                      </div>
                    </div>
                    <div className="text-xs font-black text-[#1B5548] bg-white border border-[#CFE4DA] px-2.5 py-1 rounded-lg self-start sm:self-center shrink-0">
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
            onClick={() => {
              if (prevScience) {
                setSelectedId(prevScience.id);
                window.scrollTo(0, 0);
              }
            }}
            className="min-h-[46px] px-3 py-2 rounded-2xl bg-white border border-[#DCE6E1] hover:bg-[#F2F9F6] disabled:opacity-35 text-xs font-black text-[#123D33] flex items-center justify-center gap-1.5 shadow-xs"
          >
            <ChevronRight className="w-4 h-4 shrink-0" />
            <span className="truncate">{prevScience ? prevScience.titleUr : 'پہلا علم'}</span>
          </button>
          <button
            type="button"
            disabled={!nextScience}
            onClick={() => {
              if (nextScience) {
                setSelectedId(nextScience.id);
                window.scrollTo(0, 0);
              }
            }}
            className="min-h-[46px] px-3 py-2 rounded-2xl bg-[#1B5548] hover:bg-[#144439] disabled:opacity-35 text-xs font-black text-white flex items-center justify-center gap-1.5 shadow-xs"
          >
            <span className="truncate">{nextScience ? nextScience.titleUr : 'آخری علم'}</span>
            <ChevronLeft className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </div>
    );
  }

  // LEVEL 2: SELECTED GROUP VERTICAL LIST (only Esoteric OR only Informative)
  if (selectedGroup) {
    const isEsoteric = selectedGroup === 'esoteric';
    return (
      <div className="max-w-3xl mx-auto px-3 sm:px-4 pt-3 pb-24 space-y-4 text-right">
        <button
          type="button"
          onClick={() => {
            setSelectedGroup(null);
            window.scrollTo(0, 0);
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#DCE6E1] text-xs font-extrabold text-[#123D33] hover:bg-[#ECF7F3] shadow-xs"
        >
          <ArrowRight className="w-4 h-4" />
          <span>شعبہ جاتِ علوم (پراسرار و معلوماتی)</span>
        </button>

        <section className="rounded-3xl bg-gradient-to-l from-[#123D33] to-[#1B5548] text-white p-5 shadow-md">
          <div className="flex items-center gap-2.5">
            <span className="w-10 h-10 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
              {isEsoteric ? (
                <Sparkles className="w-5 h-5 text-[#FDE047]" />
              ) : (
                <BookOpen className="w-5 h-5 text-[#A7F3D0]" />
              )}
            </span>
            <div>
              <h2 className="text-xl sm:text-2xl font-black">
                {isEsoteric ? 'پراسرار علوم' : 'معلوماتی علوم'}
              </h2>
              <p className="text-[11px] font-bold text-[#CBEFE2] mt-0.5">
                کل {activeList.length} علوم · مکمل اے ٹو زی تفصیل، جداول اور ویکٹر خاکے
              </p>
            </div>
          </div>
        </section>

        <section aria-label="علوم کی فہرست" className="grid grid-cols-1 gap-2.5">
          {activeList.map((item) => (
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
  }

  // LEVEL 1: ROOT VERTICAL LIST — TWO SECTIONS ONLY (پراسرار علوم & معلوماتی علوم)
  const rootGroups: Array<{
    id: UloomScienceGroup;
    title: string;
    subtitle: string;
    count: number;
    icon: React.FC<{className?: string}>;
    iconBg: string;
  }> = [
    {
      id: 'esoteric',
      title: 'پراسرار علوم',
      subtitle: `${ESOTERIC_ULOOM_SCIENCES.length} علوم · علم الاعداد (28 حروف)، تل شناسی، پامسٹری، نجوم (12 بروج)، جفر، رمل، قیافہ، فراست، عروض`,
      count: ESOTERIC_ULOOM_SCIENCES.length,
      icon: Sparkles,
      iconBg: 'bg-[#F3E8FF] text-[#6B21A8]',
    },
    {
      id: 'informative',
      title: 'معلوماتی علوم',
      subtitle: `${INFORMATIVE_ULOOM_SCIENCES.length} علوم · منطق، نفسیات، جدید فلکیات، طبیعات، حیاتیات، تاریخ، معاشیات، قانون، جغرافیہ، کمپیوٹر و AI`,
      count: INFORMATIVE_ULOOM_SCIENCES.length,
      icon: BookOpen,
      iconBg: 'bg-[#ECFDF5] text-[#047857]',
    },
  ];

  return (
    <div className="max-w-3xl mx-auto px-3 sm:px-4 pt-3 pb-24 space-y-4 text-right">
      <section className="rounded-3xl bg-gradient-to-l from-[#123D33] to-[#1B5548] text-white p-5 shadow-md">
        <div className="flex items-center gap-2.5">
          <span className="w-10 h-10 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
            <Compass className="w-5 h-5 text-[#FDE047]" />
          </span>
          <div>
            <h2 className="text-xl sm:text-2xl font-black">علومِ پراسرار و معلوماتی</h2>
            <p className="text-[11px] font-bold text-[#CBEFE2] mt-0.5">
              کل {ULOOM_SCIENCES.length} علوم · 2 شعبے · مکمل اے ٹو زی تفصیل و ویکٹر خاکے
            </p>
          </div>
        </div>
      </section>

      <section aria-label="علوم کے دو شعبے" className="grid grid-cols-1 gap-2.5">
        {rootGroups.map((grp) => {
          const Icon = grp.icon;
          return (
            <button
              key={grp.id}
              type="button"
              onClick={() => {
                setSelectedGroup(grp.id);
                window.scrollTo(0, 0);
              }}
              className="w-full min-h-[76px] px-4 py-4 rounded-2xl bg-white hover:bg-[#F2F9F6] border border-[#DCE6E1] hover:border-[#1B5548]/60 flex items-center justify-between gap-3 text-right shadow-xs transition-all"
            >
              <div className="flex items-center gap-3.5 min-w-0 flex-1">
                <span
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${grp.iconBg}`}
                >
                  <Icon className="w-5 h-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-base sm:text-lg font-black text-[#123D33] leading-snug flex items-center gap-2">
                    <span>{grp.title}</span>
                    <span className="text-[11px] font-black text-[#1B5548] bg-[#EAF6F1] px-2 py-0.5 rounded-lg tabular-nums">
                      {grp.count} علوم
                    </span>
                  </div>
                  <div className="text-[11px] font-bold text-[#5E736B] mt-0.5 line-clamp-2">
                    {grp.subtitle}
                  </div>
                </div>
              </div>
              <ChevronLeft className="w-4 h-4 text-[#1B5548] shrink-0" />
            </button>
          );
        })}
      </section>
    </div>
  );
};
