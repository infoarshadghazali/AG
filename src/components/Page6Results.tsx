import React, {useState} from 'react';
import {
  BookmarkCheck,
  BookOpen,
  ChevronDown,
  ChevronUp,
  FlaskConical,
  Leaf,
  Pill,
  Printer,
  RotateCcw,
  Sparkles,
  Sprout,
} from 'lucide-react';
import {BookReferenceCard, getTop5BookExcerpts} from '../data/bookExcerptHelper';
import {
  ENCYCLOPEDIA_ALLOPATHY,
  ENCYCLOPEDIA_HOMEO_HERBS,
  ENCYCLOPEDIA_NATUROPATHY,
} from '../data/encyclopediaData';
import {DiseaseArticleSection} from '../data/diseaseEncyclopedia';
import {HikmatScoringResult} from '../data/hikmatTypes';
import {SystemScoringResult} from '../data/medicalSystemsTypes';
import {Disease, PatientInfo, ScoringResult, SubDisease} from '../data/types';

interface Page6ResultsProps {
  patient: PatientInfo;
  primaryDisease: Disease | undefined;
  selectedSubDiseases: SubDisease[];
  homeoResult: ScoringResult;
  hikmatResult: HikmatScoringResult;
  allopathyResult: SystemScoringResult;
  naturopathyResult: SystemScoringResult;
  onSaveCase: () => void;
  onNewCase: () => void;
  caseSavedBanner: boolean;
}

type FilterTab = 'all' | 'homeo' | 'hikmat' | 'allopathy' | 'naturopathy';

const BookRefsList: React.FC<{
  refs: BookReferenceCard[];
  accentText: string;
  cardBorder: string;
  cardBg: string;
}> = ({refs, accentText, cardBorder, cardBg}) => {
  if (!refs || refs.length === 0) return null;
  return (
    <div className="pt-3 border-t border-[#E6EEEA] space-y-2">
      <div className={`flex items-center gap-1.5 text-xs font-black ${accentText}`}>
        <BookOpen className="w-3.5 h-3.5 shrink-0" />
        <span>ٹاپ 5 مستند کتب کے حوالے اور اصل متن کا خلاصہ</span>
      </div>
      <div className="space-y-1.5">
        {refs.slice(0, 5).map((b, i) => (
          <div
            key={`${b.bookTitle}_${i}`}
            className={`rounded-xl border ${cardBorder} ${cardBg} p-2.5 text-[11px] sm:text-xs leading-6`}
          >
            <div className={`font-black ${accentText}`}>
              {i + 1}. {b.bookTitle}
              {b.author ? <span className="font-semibold opacity-80"> — {b.author}</span> : null}
              {b.year ? <span className="font-normal opacity-70 tabular-nums"> ({b.year})</span> : null}
            </div>
            <p className="mt-1 text-[#2A3F38]">{b.excerpt}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const FullArticleSections: React.FC<{
  sections: DiseaseArticleSection[];
  headingColor: string;
}> = ({sections, headingColor}) => {
  if (!sections || sections.length === 0) return null;
  return (
    <div className="pt-3 border-t border-[#E6EEEA] space-y-2.5">
      <div className={`text-xs font-black ${headingColor}`}>مکمل انسائیکلوپیڈیا مضمون</div>
      {sections.map((sec, idx) => (
        <div key={`${sec.heading}_${idx}`} className="space-y-1">
          <h4 className={`text-xs sm:text-sm font-extrabold ${headingColor}`}>{sec.heading}</h4>
          <p className="text-xs sm:text-sm text-[#273B34] leading-7 whitespace-pre-line">
            {sec.body}
          </p>
        </div>
      ))}
    </div>
  );
};

export const Page6Results: React.FC<Page6ResultsProps> = ({
  patient,
  primaryDisease,
  selectedSubDiseases,
  homeoResult,
  hikmatResult,
  allopathyResult,
  naturopathyResult,
  onSaveCase,
  onNewCase,
  caseSavedBanner,
}) => {
  const [filter, setFilter] = useState<FilterTab>('all');

  // ALL medicine/herb/drug/naturopathy cards start CLOSED by default; opening one closes the previous.
  const [expandedKey, setExpandedKey] = useState<string | null>(null);

  const isCardOpen = (key: string) => expandedKey === key;

  const toggleCard = (key: string) => {
    setExpandedKey((prev) => (prev === key ? null : key));
  };

  const homeoPct = homeoResult.pureMatch || 0;
  const hikmatPct = hikmatResult.pureMatch || 0;
  const alloPct = allopathyResult.pureMatch || 0;
  const natPct = naturopathyResult.pureMatch || 0;

  const hikmatFormula = hikmatResult.matchingFormulas?.[0];
  const natFormula = naturopathyResult.matchingFormula;

  return (
    <div className="max-w-3xl mx-auto px-3 sm:px-4 pt-3 pb-16 space-y-4">
      {/* Report Summary Header Card */}
      <section className="rounded-3xl bg-gradient-to-b from-[#1B5548] to-[#133F35] text-white p-4 sm:p-6 shadow-md space-y-4">
        <div>
          <div className="text-[11px] font-bold text-[#CBEFE2]">
            4 طبی نظاموں کی جامع تشخیصی رپورٹ
          </div>
          <h2 className="text-xl sm:text-2xl font-black mt-0.5">
            {primaryDisease?.name || 'تشخیصی خلاصہ'}
          </h2>
          {selectedSubDiseases.length > 0 && (
            <p className="text-xs sm:text-sm text-[#DCF5EC] mt-1">
              ذیلی قسم: {selectedSubDiseases.map((s) => s.name).join('، ')}
            </p>
          )}
          <p className="text-xs text-[#BCE6D7] mt-1">
            مریض: {patient.name || 'نام درج نہیں'}
            {patient.age ? ` · ${patient.age} سال` : ''}
            {patient.gender === 'male' ? ' · مرد' : patient.gender === 'female' ? ' · خاتون' : ''}
            {patient.weight ? ` · ${patient.weight} کلو` : ''}
          </p>
        </div>

        {/* 4-System Comparison Bar Chart */}
        <div className="space-y-2 pt-2 border-t border-white/15">
          {[
            {label: 'ہومیوپیتھی', pct: homeoPct, bar: 'bg-[#6EE7B7]'},
            {label: 'حکمت (طبِ یونانی)', pct: hikmatPct, bar: 'bg-[#FCD34D]'},
            {label: 'ایلوپیتھی', pct: alloPct, bar: 'bg-[#93C5FD]'},
            {label: 'نیچر تھراپی', pct: natPct, bar: 'bg-[#86EFAC]'},
          ].map((row) => (
            <div key={row.label} className="space-y-1">
              <div className="flex items-center justify-between text-xs font-bold">
                <span>{row.label}</span>
                <span className="tabular-nums">{row.pct}%</span>
              </div>
              <div className="h-2 rounded-full bg-white/15 overflow-hidden">
                <div
                  className={`h-full rounded-full ${row.bar} transition-all`}
                  style={{width: `${Math.min(100, Math.max(0, row.pct))}%`}}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-1.5 pt-1 no-print">
          <button
            type="button"
            onClick={onNewCase}
            className="min-h-[40px] flex-1 px-2.5 sm:px-4 rounded-xl bg-white text-[#1B5548] hover:bg-[#ECF7F3] text-xs sm:text-sm font-black flex items-center justify-center gap-1 shadow-sm whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" />
            <span>نیا کیس شروع کریں</span>
          </button>

          <button
            type="button"
            onClick={onSaveCase}
            className="min-h-[40px] px-2.5 sm:px-3.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-1 whitespace-nowrap shrink-0"
          >
            <BookmarkCheck className="w-3.5 h-3.5 shrink-0" />
            <span>{caseSavedBanner ? 'محفوظ ✓' : 'محفوظ کریں'}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            aria-label="پرنٹ"
            className="min-h-[40px] px-2.5 sm:px-3 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-1 whitespace-nowrap shrink-0"
          >
            <Printer className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">پرنٹ</span>
          </button>
        </div>
      </section>

      {/* Emergency Warning Banner if Red Flags Selected */}
      {(patient.redFlags || []).length > 0 && (
        <div className="rounded-2xl bg-[#991B1B] text-white p-3.5 text-xs sm:text-sm font-extrabold">
          اہم ہنگامی انتباہ: آپ نے {patient.redFlags?.length} خطرے کی علامات منتخب کی ہیں۔ اس رپورٹ پر انحصار کرنے کے بجائے فوراً قریبی ہسپتال ایمرجنسی تشریف لے جائیں۔
        </div>
      )}

      {/* 4-System Filter Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-1 p-1 rounded-2xl bg-white border border-[#DCE6E1] no-print">
        {(
          [
            {id: 'all', label: 'تمام 4 نظام'},
            {id: 'homeo', label: `ہومیو ${homeoPct}%`},
            {id: 'hikmat', label: `حکمت ${hikmatPct}%`},
            {id: 'allopathy', label: `ایلوپیتھی ${alloPct}%`},
            {id: 'naturopathy', label: `نیچر ${natPct}%`},
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setFilter(t.id)}
            className={`min-h-[38px] px-1.5 rounded-xl text-[11px] sm:text-xs font-extrabold tabular-nums transition-colors ${
              t.id === 'all' ? 'col-span-2 sm:col-span-1' : ''
            } ${
              filter === t.id
                ? 'bg-[#1B5548] text-white'
                : 'text-[#2C473E] hover:bg-[#F2F7F5]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* 1. HOMEOPATHY SECTION */}
      {(filter === 'all' || filter === 'homeo') && (
        <section className="rounded-3xl bg-white border border-[#C6E5D8] shadow-xs overflow-hidden">
          <div className="bg-[#EEF8F4] px-4 py-3 border-b border-[#C6E5D8] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <FlaskConical className="w-5 h-5 text-[#1B5548] shrink-0" />
              <div>
                <h3 className="text-base font-black text-[#123D33]">
                  1. ہومیوپیتھی (Homeopathy)
                </h3>
                <p className="text-[11px] font-semibold text-[#3C6A5E]">
                  250 مستند کتب کے تجزیے سے منتخب · {homeoResult.topRemedies.length === 1 ? 'ایک جامع دوا' : `${homeoResult.topRemedies.length} ادویات`}
                </p>
              </div>
            </div>
            <div className="text-left tabular-nums shrink-0">
              <div className="text-lg font-black text-[#123D33]">{homeoPct}%</div>
              <div className="text-[10px] font-bold text-[#3C6A5E]">
                درستگی {homeoResult.diagnosticAccuracy}%
              </div>
            </div>
          </div>

          <div className="p-3.5 space-y-3">
            <p className="text-xs text-[#2D4B41] bg-[#F4FAF7] border border-[#D4E8DF] rounded-xl px-3 py-2 leading-6">
              {homeoResult.modeExplanation}
            </p>

            {homeoResult.topRemedies.map((item, idx) => {
              const key = `homeo_${item.remedy.id}`;
              const open = isCardOpen(key);
              const entry = ENCYCLOPEDIA_HOMEO_HERBS.find(
                (e) =>
                  e.subtype === 'homeopathy' &&
                  (e.id === `homeo_${item.remedy.id}` ||
                    e.id === item.remedy.id ||
                    e.nameEn === item.remedy.name),
              );
              const refs =
                entry?.bookRefs && entry.bookRefs.length >= 5
                  ? entry.bookRefs
                  : getTop5BookExcerpts('homeopathy', {
                      id: item.remedy.id,
                      nameUr: item.remedy.urduName,
                      nameEn: item.remedy.name,
                      keyPoint: item.whySelected,
                      mechanism: item.composition.mechanism,
                      usage: `${homeoResult.dosingDetails.doseAmount} · ${homeoResult.dosingDetails.frequency}`,
                      caution: item.benefits.antidotesNote,
                      bookRefs: item.remedy.bookRefs,
                    });

              return (
                <div key={key} className="rounded-2xl border border-[#DCE6E1] overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => toggleCard(key)}
                    className="w-full px-3.5 py-3 bg-[#FBFCFC] hover:bg-[#F2F8F5] flex items-center justify-between gap-2 text-right"
                  >
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold text-[#1B5548]">
                        {idx === 0 ? 'بنیادی انتخاب' : `معاون انتخاب ${idx + 1}`} · پوٹینسی: {item.suggestedPotency}
                      </div>
                      <div className="text-base font-black text-[#123D33] leading-snug">
                        {item.remedy.urduName}{' '}
                        <span className="inline-block text-xs font-bold text-[#4C6B61]" dir="ltr">
                          ({item.remedy.name})
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-sm font-black text-[#1B5548] tabular-nums">
                        {item.percentage}%
                      </span>
                      {open ? <ChevronUp className="w-4 h-4 text-[#4C615A]" /> : <ChevronDown className="w-4 h-4 text-[#4C615A]" />}
                    </div>
                  </button>

                  {open && (
                    <div className="p-3.5 border-t border-[#E6EEEA] space-y-3 text-xs sm:text-sm text-[#273B34] leading-7">
                      <div className="rounded-xl bg-[#F4FAF7] border border-[#D4E8DF] p-3 space-y-1.5">
                        <p>
                          <strong className="text-[#123D33]">یہ دوا کیوں تجویز کی گئی اور کیا فائدہ دے گی:</strong>{' '}
                          {item.whySelected}
                        </p>
                        <p>
                          <strong className="text-[#123D33]">فعال اجزاء اور ماخذ:</strong>{' '}
                          {item.composition.madeFrom} — {item.composition.activeIngredients}
                        </p>
                        <p>
                          <strong className="text-[#123D33]">عمل کا طریقہ:</strong>{' '}
                          {item.composition.mechanism}
                        </p>
                        <p>
                          <strong className="text-[#123D33]">خوراک اور استعمال کی رہنمائی:</strong>{' '}
                          {entry?.usageGuide ||
                            `${homeoResult.dosingDetails.doseAmount} · ${homeoResult.dosingDetails.frequency}`}
                        </p>
                        <p>
                          <strong className="text-[#123D33]">احتیاط و توڑ:</strong>{' '}
                          {item.benefits.antidotesNote}
                        </p>
                      </div>

                      {entry && (
                        <FullArticleSections
                          sections={entry.sections}
                          headingColor="text-[#123D33]"
                        />
                      )}

                      <BookRefsList
                        refs={refs}
                        accentText="text-[#1B5548]"
                        cardBorder="border-[#DCE6E1]"
                        cardBg="bg-[#F8FBFA]"
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 2. HIKMAT / UNANI SECTION */}
      {(filter === 'all' || filter === 'hikmat') && (
        <section className="rounded-3xl bg-white border border-[#F5D89B] shadow-xs overflow-hidden">
          <div className="bg-[#FEF7EA] px-4 py-3 border-b border-[#F5D89B] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Leaf className="w-5 h-5 text-[#9A5B13] shrink-0" />
              <div>
                <h3 className="text-base font-black text-[#78350F]">
                  2. حکمت / طبِ یونانی (Hikmat)
                </h3>
                <p className="text-[11px] font-semibold text-[#9A5B13]">
                  250 مستند کتب کے تجزیے سے منتخب · {hikmatResult.topHerbs.length === 1 ? 'ایک مفرد دوا' : `${hikmatResult.topHerbs.length} مفرد دوائیں`} + 1 گھریلو نسخہ
                </p>
              </div>
            </div>
            <div className="text-left tabular-nums shrink-0">
              <div className="text-lg font-black text-[#78350F]">{hikmatPct}%</div>
              <div className="text-[10px] font-bold text-[#9A5B13]">
                درستگی {hikmatResult.diagnosticAccuracy}%
              </div>
            </div>
          </div>

          <div className="p-3.5 space-y-3">
            <p className="text-xs text-[#593A12] bg-[#FFF9ED] border border-[#F2DFB4] rounded-xl px-3 py-2 leading-6">
              {hikmatResult.modeExplanation}
            </p>

            {hikmatResult.topHerbs.map((item, idx) => {
              const key = `hikmat_${item.herb.id}`;
              const open = isCardOpen(key);
              const entry = ENCYCLOPEDIA_HOMEO_HERBS.find(
                (e) =>
                  e.subtype === 'herb' &&
                  (e.id === `herb_${item.herb.id}` || e.nameEn === item.herb.name),
              );
              const refs =
                entry?.bookRefs && entry.bookRefs.length >= 5
                  ? entry.bookRefs
                  : getTop5BookExcerpts('hikmat', {
                      id: item.herb.id,
                      nameUr: item.herb.urduName,
                      nameEn: item.herb.name,
                      keyPoint: item.whySelected,
                      mechanism: item.herb.benefits.join('؛ '),
                      usage: `${item.herb.dosage} (${item.herb.form})`,
                      caution: item.herb.precautions,
                      bookRefs: item.herb.bookRefs,
                    });

              return (
                <div key={key} className="rounded-2xl border border-[#EFE1C6] overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => toggleCard(key)}
                    className="w-full px-3.5 py-3 bg-[#FFFDF8] hover:bg-[#FEF7EA] flex items-center justify-between gap-2 text-right"
                  >
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold text-[#9A5B13]">
                        {idx === 0 ? 'بنیادی مفرد جڑی بوٹی' : `معاون جڑی بوٹی ${idx + 1}`} · صورت: {item.herb.form}
                      </div>
                      <div className="text-base font-black text-[#78350F] leading-snug">
                        {item.herb.urduName}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-sm font-black text-[#9A5B13] tabular-nums">
                        {item.percentage}%
                      </span>
                      {open ? <ChevronUp className="w-4 h-4 text-[#9A5B13]" /> : <ChevronDown className="w-4 h-4 text-[#9A5B13]" />}
                    </div>
                  </button>

                  {open && (
                    <div className="p-3.5 border-t border-[#F4E8D2] space-y-3 text-xs sm:text-sm text-[#3F2E1A] leading-7">
                      <div className="rounded-xl bg-[#FFF9ED] border border-[#F2DFB4] p-3 space-y-1.5">
                        <p>
                          <strong className="text-[#78350F]">یہ جڑی بوٹی کیوں تجویز کی گئی اور کیا فائدہ دے گی:</strong>{' '}
                          {item.whySelected}
                        </p>
                        <p>
                          <strong className="text-[#78350F]">نمایاں فوائد:</strong>{' '}
                          {item.herb.benefits.join('؛ ')}
                        </p>
                        <p>
                          <strong className="text-[#78350F]">خوراک اور تیاری کا تفصیلی طریقہ:</strong>{' '}
                          {entry?.usageGuide || `${item.herb.dosage} (${item.herb.form})`}
                        </p>
                        <p>
                          <strong className="text-[#78350F]">مصلح، بدل اور احتیاط:</strong>{' '}
                          مصلح: {item.herb.muslih} · بدل: {item.herb.badal} · احتیاط: {item.herb.precautions}
                        </p>
                      </div>

                      {entry && (
                        <FullArticleSections
                          sections={entry.sections}
                          headingColor="text-[#78350F]"
                        />
                      )}

                      <BookRefsList
                        refs={refs}
                        accentText="text-[#9A5B13]"
                        cardBorder="border-[#EFE1C6]"
                        cardBg="bg-[#FFFDF8]"
                      />
                    </div>
                  )}
                </div>
              );
            })}

            {/* Hikmat Mandatory 1 DIY Homemade Preparation Formula (also starts CLOSED / single-open) */}
            {hikmatFormula && (() => {
              const hfKey = 'hikmat_diy_formula';
              const hfOpen = isCardOpen(hfKey);
              return (
                <div className="rounded-2xl border-2 border-[#E9C16D] bg-[#FFF8E8] overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={hfOpen}
                    onClick={() => toggleCard(hfKey)}
                    className="w-full px-3.5 py-3 text-right flex items-center justify-between gap-2 hover:bg-[#FEF2D6] transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="inline-flex items-center gap-1 text-[11px] font-black text-[#9A5B13]">
                        <Sparkles className="w-3.5 h-3.5 shrink-0" />
                        <span>خود بنانے والا گھریلو نسخہ</span>
                      </div>
                      <h4 className="text-base font-black text-[#78350F] mt-0.5 leading-snug">
                        {hikmatFormula.formula.urduTitle}
                      </h4>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-xs font-black text-[#9A5B13] tabular-nums">
                        {hikmatFormula.matchPercentage}%
                      </span>
                      {hfOpen ? <ChevronUp className="w-4 h-4 text-[#9A5B13]" /> : <ChevronDown className="w-4 h-4 text-[#9A5B13]" />}
                    </div>
                  </button>
                  {hfOpen && (
                    <div className="px-3.5 pb-3.5 pt-2 border-t border-[#EBD49E] space-y-2.5">
                      <p className="text-xs text-[#593A12] leading-6">{hikmatFormula.reasonSummary}</p>

                      <div>
                        <div className="text-xs font-black text-[#78350F] mb-1">اجزاء اور مقدار:</div>
                        <ul className="list-disc pr-5 text-xs sm:text-sm text-[#3F2E1A] space-y-0.5 leading-6">
                    {(hikmatFormula.formula.ingredientWeights && hikmatFormula.formula.ingredientWeights.length > 0
                      ? hikmatFormula.formula.ingredientWeights
                      : hikmatFormula.formula.ingredients
                    ).map((ing, i) => (
                      <li key={i}>{ing}</li>
                    ))}
                  </ul>
                </div>

                {hikmatFormula.formula.preparationSteps && hikmatFormula.formula.preparationSteps.length > 0 && (
                  <div>
                    <div className="text-xs font-black text-[#78350F] mb-1">تیاری کے مراحل:</div>
                    <ol className="list-decimal pr-5 text-xs sm:text-sm text-[#3F2E1A] space-y-0.5 leading-6">
                      {hikmatFormula.formula.preparationSteps.map((st, i) => (
                        <li key={i}>{st}</li>
                      ))}
                    </ol>
                  </div>
                )}

                <div className="text-xs text-[#3F2E1A] leading-6 space-y-1 pt-1 border-t border-[#EBD49E]">
                  <p><strong className="text-[#78350F]">مقدار خوراک:</strong> {hikmatFormula.formula.dosage}</p>
                  <p><strong className="text-[#78350F]">احتیاط:</strong> {hikmatFormula.formula.precautions}</p>
                  <p><strong className="text-[#78350F]">ماخذ:</strong> {hikmatFormula.formula.source}</p>
                </div>
                    </div>
                  )}
                </div>
              );
            })()}
          </div>
        </section>
      )}

      {/* 3. ALLOPATHY SECTION (Zero Combination Formulas!) */}
      {(filter === 'all' || filter === 'allopathy') && (
        <section className="rounded-3xl bg-white border border-[#C3D8FA] shadow-xs overflow-hidden">
          <div className="bg-[#EEF4FF] px-4 py-3 border-b border-[#C3D8FA] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Pill className="w-5 h-5 text-[#1E40AF] shrink-0" />
              <div>
                <h3 className="text-base font-black text-[#1E3A8A]">
                  3. ایلوپیتھی (Allopathy)
                </h3>
                <p className="text-[11px] font-semibold text-[#1E40AF]">
                  250 مستند کتب کے تجزیے سے منتخب · {allopathyResult.topRemedies.length === 1 ? 'ایک معیاری دوا' : `${allopathyResult.topRemedies.length} ادویات`}
                </p>
              </div>
            </div>
            <div className="text-left tabular-nums shrink-0">
              <div className="text-lg font-black text-[#1E3A8A]">{alloPct}%</div>
              <div className="text-[10px] font-bold text-[#1E40AF]">
                درستگی {allopathyResult.diagnosticAccuracy}%
              </div>
            </div>
          </div>

          <div className="p-3.5 space-y-3">
            <p className="text-xs text-[#1E3A8A] bg-[#F4F8FF] border border-[#D4E2FA] rounded-xl px-3 py-2 leading-6">
              {allopathyResult.modeExplanation}
            </p>

            {allopathyResult.topRemedies.map((item, idx) => {
              const key = `allo_${item.remedy.id}`;
              const open = isCardOpen(key);
              const entry = ENCYCLOPEDIA_ALLOPATHY.find(
                (e) => e.remedy.id === item.remedy.id || e.id === item.remedy.id,
              );
              const refs =
                entry?.bookRefs && entry.bookRefs.length >= 5
                  ? entry.bookRefs
                  : getTop5BookExcerpts('allopathy', {
                      id: item.remedy.id,
                      nameUr: item.remedy.genericUr || item.remedy.urduName,
                      nameEn: item.remedy.genericEn || item.remedy.name,
                      keyPoint: item.whySelected,
                      mechanism: item.remedy.mechanism,
                      usage: item.remedy.dosage,
                      caution: item.remedy.precautions,
                      bookRefs: item.remedy.bookRefs,
                    });

              return (
                <div key={key} className="rounded-2xl border border-[#D4E0F5] overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => toggleCard(key)}
                    className="w-full px-3.5 py-3 bg-[#FAFCFF] hover:bg-[#EEF4FF] flex items-center justify-between gap-2 text-right"
                  >
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold text-[#1E40AF]">
                        {idx === 0 ? 'بنیادی انتخاب' : `معاون انتخاب ${idx + 1}`} · {item.remedy.drugClassUr || item.remedy.form}
                      </div>
                      <div className="text-base font-black text-[#1E3A8A] leading-snug">
                        {item.remedy.urduName}{' '}
                        {item.remedy.genericEn ? (
                          <span className="inline-block text-xs font-bold text-[#3B5CA8]" dir="ltr">
                            ({item.remedy.genericEn})
                          </span>
                        ) : null}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-sm font-black text-[#1E40AF] tabular-nums">
                        {item.percentage}%
                      </span>
                      {open ? <ChevronUp className="w-4 h-4 text-[#1E40AF]" /> : <ChevronDown className="w-4 h-4 text-[#1E40AF]" />}
                    </div>
                  </button>

                  {open && (
                    <div className="p-3.5 border-t border-[#DBE7FC] space-y-3 text-xs sm:text-sm text-[#1E293B] leading-7">
                      <div className="rounded-xl bg-[#F4F8FF] border border-[#D4E2FA] p-3 space-y-1.5">
                        <p>
                          <strong className="text-[#1E3A8A]">جینرک اور لوکل برانڈ نام:</strong>{' '}
                          {item.remedy.genericUr || item.remedy.urduName}{' '}
                          <span dir="ltr">({item.remedy.genericEn || item.remedy.name})</span>
                          {item.remedy.brandsUr && item.remedy.brandsUr.length > 0
                            ? ` — ${item.remedy.brandsUr.join('، ')}`
                            : ''}
                          {item.remedy.brandsEn && item.remedy.brandsEn.length > 0 ? (
                            <span dir="ltr"> ({item.remedy.brandsEn.join(', ')})</span>
                          ) : null}
                        </p>
                        <p>
                          <strong className="text-[#1E3A8A]">یہ دوا کیوں تجویز کی گئی اور کیا فائدہ دے گی:</strong>{' '}
                          {item.whySelected}
                        </p>
                        <p>
                          <strong className="text-[#1E3A8A]">عمل کا طریقہ:</strong>{' '}
                          {item.remedy.mechanism}
                        </p>
                        <p>
                          <strong className="text-[#1E3A8A]">خوراک اور دستیاب اشکال:</strong>{' '}
                          {entry?.usageGuide || `${item.remedy.dosage} (${item.remedy.localForms || item.remedy.form})`}
                        </p>
                        <p>
                          <strong className="text-[#1E3A8A]">احتیاط اور حمل:</strong>{' '}
                          {item.remedy.precautions}
                          {item.remedy.pregnancyNote ? ` — ${item.remedy.pregnancyNote}` : ''}
                        </p>
                      </div>

                      {entry && (
                        <FullArticleSections
                          sections={entry.sections}
                          headingColor="text-[#1E3A8A]"
                        />
                      )}

                      <BookRefsList
                        refs={refs}
                        accentText="text-[#1E40AF]"
                        cardBorder="border-[#D4E0F5]"
                        cardBg="bg-[#F8FAFF]"
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 4. NATUROPATHY SECTION (Vitamins, Foods & Mandatory 1 DIY Homemade Formula) */}
      {(filter === 'all' || filter === 'naturopathy') && (
        <section className="rounded-3xl bg-white border border-[#BBF7D0] shadow-xs overflow-hidden">
          <div className="bg-[#F0FDF4] px-4 py-3 border-b border-[#BBF7D0] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sprout className="w-5 h-5 text-[#15803D] shrink-0" />
              <div>
                <h3 className="text-base font-black text-[#14532D]">
                  4. نیچر تھراپی (وٹامنز، غذائیں اور فطری علاج)
                </h3>
                <p className="text-[11px] font-semibold text-[#15803D]">
                  250 مستند کتب کے تجزیے سے منتخب · 1 وٹامن/معدن + 1 قدرتی غذا + 1 گھریلو نسخہ
                </p>
              </div>
            </div>
            <div className="text-left tabular-nums shrink-0">
              <div className="text-lg font-black text-[#14532D]">{natPct}%</div>
              <div className="text-[10px] font-bold text-[#15803D]">
                درستگی {naturopathyResult.diagnosticAccuracy}%
              </div>
            </div>
          </div>

          <div className="p-3.5 space-y-3">
            <p className="text-xs text-[#14532D] bg-[#F4FDF7] border border-[#C7F2D5] rounded-xl px-3 py-2 leading-6">
              {naturopathyResult.modeExplanation}
            </p>

            {naturopathyResult.topRemedies.map((item, idx) => {
              const key = `nat_${item.remedy.id}`;
              const open = isCardOpen(key);
              const entry = ENCYCLOPEDIA_NATUROPATHY.find(
                (e) => e.remedy.id === item.remedy.id || e.id === `nat_${item.remedy.id}`,
              );
              const refs =
                entry?.bookRefs && entry.bookRefs.length >= 5
                  ? entry.bookRefs
                  : getTop5BookExcerpts('naturopathy', {
                      id: item.remedy.id,
                      nameUr: item.remedy.urduName,
                      nameEn: item.remedy.name,
                      keyPoint: item.whySelected,
                      mechanism: item.remedy.mechanism,
                      usage: item.remedy.dosage,
                      caution: item.remedy.precautions,
                      bookRefs: item.remedy.bookRefs,
                    });

              return (
                <div key={key} className="rounded-2xl border border-[#C7EED2] overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => toggleCard(key)}
                    className="w-full px-3.5 py-3 bg-[#FAFFFC] hover:bg-[#F0FDF4] flex items-center justify-between gap-2 text-right"
                  >
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold text-[#15803D]">
                        {idx === 0
                          ? 'وٹامن / معدن / سپلیمنٹ'
                          : idx === 1
                            ? 'قدرتی غذا / غذائی انتخاب'
                            : `معاون انتخاب ${idx + 1}`}{' '}
                        · {item.remedy.form}
                      </div>
                      <div className="text-base font-black text-[#14532D] leading-snug">
                        {item.remedy.urduName}{' '}
                        <span className="inline-block text-xs font-bold text-[#1E6B3B]" dir="ltr">
                          ({item.remedy.name})
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-sm font-black text-[#15803D] tabular-nums">
                        {item.percentage}%
                      </span>
                      {open ? <ChevronUp className="w-4 h-4 text-[#15803D]" /> : <ChevronDown className="w-4 h-4 text-[#15803D]" />}
                    </div>
                  </button>

                  {open && (
                    <div className="p-3.5 border-t border-[#D2F2DC] space-y-3 text-xs sm:text-sm text-[#1E3326] leading-7">
                      <div className="rounded-xl bg-[#F4FDF7] border border-[#C7F2D5] p-3 space-y-1.5">
                        <p>
                          <strong className="text-[#14532D]">یہ وٹامن / غذا کیوں تجویز کی گئی اور کیا فائدہ دے گی:</strong>{' '}
                          {item.whySelected}
                        </p>
                        <p>
                          <strong className="text-[#14532D]">قدرتی ماخذ اور فعال اجزاء:</strong>{' '}
                          {item.remedy.madeFrom} — {item.remedy.activeIngredients}
                        </p>
                        <p>
                          <strong className="text-[#14532D]">فوائد:</strong>{' '}
                          {item.remedy.benefits.join('؛ ')}
                        </p>
                        <p>
                          <strong className="text-[#14532D]">استعمال اور خوراک کا طریقہ:</strong>{' '}
                          {entry?.usageGuide || item.remedy.dosage}
                        </p>
                        <p>
                          <strong className="text-[#14532D]">احتیاط:</strong>{' '}
                          {item.remedy.precautions}
                        </p>
                      </div>

                      {entry && (
                        <FullArticleSections
                          sections={entry.sections}
                          headingColor="text-[#14532D]"
                        />
                      )}

                      <BookRefsList
                        refs={refs}
                        accentText="text-[#15803D]"
                        cardBorder="border-[#C7EED2]"
                        cardBg="bg-[#FAFFFC]"
                      />
                    </div>
                  )}
                </div>
              );
            })}

            {/* Naturopathy Mandatory 1 DIY Homemade Preparation Formula (also starts CLOSED / single-open) */}
            {natFormula && (() => {
              const fKey = 'nat_diy_formula';
              const fOpen = isCardOpen(fKey);
              return (
                <div className="rounded-2xl border-2 border-[#86EFAC] bg-[#EEFCF3] overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={fOpen}
                    onClick={() => toggleCard(fKey)}
                    className="w-full px-3.5 py-3 text-right flex items-center justify-between gap-2 hover:bg-[#E2F8EA] transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="inline-flex items-center gap-1 text-[11px] font-black text-[#15803D]">
                        <Sparkles className="w-3.5 h-3.5 shrink-0" />
                        <span>خود بنانے والا غذائی و قدرتی نسخہ</span>
                      </div>
                      <h4 className="text-base font-black text-[#14532D] mt-0.5 leading-snug">
                        {natFormula.formula.urduTitle}
                      </h4>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-xs font-black text-[#15803D] tabular-nums">
                        {natFormula.matchPercentage}%
                      </span>
                      {fOpen ? <ChevronUp className="w-4 h-4 text-[#15803D]" /> : <ChevronDown className="w-4 h-4 text-[#15803D]" />}
                    </div>
                  </button>
                  {fOpen && (
                    <div className="px-3.5 pb-3.5 pt-2 border-t border-[#B6EBC8] space-y-2.5">
                      <p className="text-xs text-[#1B4A2E] leading-6">{natFormula.reasonSummary}</p>

                      <div>
                        <div className="text-xs font-black text-[#14532D] mb-1">اجزاء اور مقدار:</div>
                        <ul className="list-disc pr-5 text-xs sm:text-sm text-[#1E3326] space-y-0.5 leading-6">
                    {natFormula.formula.ingredients.map((ing, i) => (
                      <li key={i}>{ing}</li>
                    ))}
                  </ul>
                </div>

                {natFormula.formula.steps && natFormula.formula.steps.length > 0 && (
                  <div>
                    <div className="text-xs font-black text-[#14532D] mb-1">تیاری کا طریقہ:</div>
                    <ol className="list-decimal pr-5 text-xs sm:text-sm text-[#1E3326] space-y-0.5 leading-6">
                      {natFormula.formula.steps.map((st, i) => (
                        <li key={i}>{st}</li>
                      ))}
                    </ol>
                  </div>
                )}

                <div className="text-xs text-[#1E3326] leading-6 space-y-1 pt-1 border-t border-[#B6EBC8]">
                  <p><strong className="text-[#14532D]">طریقۂ استعمال:</strong> {natFormula.formula.dosage}</p>
                  <p><strong className="text-[#14532D]">احتیاط:</strong> {natFormula.formula.precautions}</p>
                  <p><strong className="text-[#14532D]">ماخذ:</strong> {natFormula.formula.source}</p>
                </div>
                    </div>
                  )}
                </div>
              );
            })()}
          </div>
        </section>
      )}

      {/* Prominent Bottom New Case Button */}
      <div className="pt-2 flex justify-center no-print">
        <button
          type="button"
          onClick={onNewCase}
          className="w-full sm:w-auto min-h-[50px] px-8 rounded-2xl bg-[#1B5548] hover:bg-[#144338] text-white text-sm sm:text-base font-black shadow-md flex items-center justify-center gap-2 transition-colors"
        >
          <RotateCcw className="w-5 h-5" />
          <span>نیا کیس شروع کریں</span>
        </button>
      </div>
    </div>
  );
};
