import React, {useMemo} from 'react';
import {AlertOctagon, RotateCcw} from 'lucide-react';
import {
  Disease,
  DurationType,
  PatientInfo,
  SeverityLevel,
  SubDisease,
} from '../data/types';

interface Step3SymptomsProps {
  patient: PatientInfo;
  onChangePatient: (next: PatientInfo) => void;
  primaryDisease: Disease | undefined;
  selectedSubDiseases: SubDisease[];
  selectedQuestionOptions: Record<string, string[]>;
  onToggleQuestionOption: (questionId: string, optionId: string, multi: boolean) => void;
  selectedSymptomIds: string[];
  onToggleSymptom: (symptomId: string) => void;
  onClear?: () => void;
}

const RED_FLAGS = [
  'سینے میں شدید دباؤ یا بازو تک درد',
  'سانس میں شدید تنگی / نیلا پن',
  'چہرے کا ٹیڑھا پن یا زبان لڑکھڑانا',
  'بے ہوشی، جھٹکے یا شدید غنودگی',
  'قے، پاخانے یا ناک سے شدید خون',
  'تیز بخار کے ساتھ گردن کی اکڑن',
];

const DURATIONS: Array<{id: DurationType; label: string}> = [
  {id: 'acute', label: 'نئی (چند دن)'},
  {id: 'subacute', label: 'کچھ ہفتے'},
  {id: 'chronic', label: 'پرانی / دائمی'},
  {id: 'recurrent', label: 'بار بار'},
];

const SEVERITIES: Array<{id: SeverityLevel; label: string}> = [
  {id: 'mild', label: 'ہلکی'},
  {id: 'moderate', label: 'درمیانی'},
  {id: 'severe', label: 'شدید'},
];

function normText(val: string): string {
  return (val || '')
    .toLowerCase()
    .replace(/[\u064B-\u0652]/g, '')
    .replace(/[.,،؛:?؟()[\]{}\-_/\s]+/g, ' ')
    .replace(/ة/g, 'ہ')
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .trim();
}

// Strip aggravation/amelioration timing modality questions as requested by user
const EXCLUDED_MODALITY_RE =
  /کب\s*کم|کب\s*زیادہ|کس\s*عمل\s*سے\s*راحت|کس\s*چیز\s*سے\s*راحت|کس\s*چیز\s*سے\s*آرام|کس\s*عمل\s*سے\s*آرام|راحت\s*ملتی|کمی\s*یا\s*زیادتی|کس\s*سے\s*بہتر|کس\s*سے\s*بدتر|بڑھ\s*جاتی\s*ہے\s*یا\s*کم|کس\s*وقت\s*زیادہ|کس\s*وقت\s*کم|aggravat|ameliorat|modalit/i;

interface CombinedChecklistItem {
  key: string;
  label: string;
  source: 'symptom' | 'question';
  symptomId?: string;
  questionId?: string;
  optionId?: string;
}

export const Step3Symptoms: React.FC<Step3SymptomsProps> = ({
  patient,
  onChangePatient,
  primaryDisease,
  selectedSubDiseases,
  selectedQuestionOptions,
  onToggleQuestionOption,
  selectedSymptomIds,
  onToggleSymptom,
  onClear,
}) => {
  // Single unified deduplicated checklist combining diagnostic questions + specific symptoms
  // with NO modality/aggravation/amelioration questions!
  const unifiedChecklist = useMemo<CombinedChecklistItem[]>(() => {
    if (!primaryDisease) return [];
    const seenLabels = new Set<string>();
    const items: CombinedChecklistItem[] = [];

    const pushUnique = (item: CombinedChecklistItem) => {
      if (!item.label || EXCLUDED_MODALITY_RE.test(item.label)) return;
      const key = normText(item.label);
      if (!key || seenLabels.has(key)) return;
      seenLabels.add(key);
      items.push(item);
    };

    // 1. Sub-disease extra symptoms first (most specific)
    for (const sub of selectedSubDiseases) {
      for (const sym of sub.extraSymptoms || []) {
        pushUnique({
          key: `sym_${sym.id}`,
          label: sym.label,
          source: 'symptom',
          symptomId: sym.id,
        });
      }
    }

    // 2. Primary disease specific symptoms
    for (const sym of primaryDisease.symptoms) {
      pushUnique({
        key: `sym_${sym.id}`,
        label: sym.label,
        source: 'symptom',
        symptomId: sym.id,
      });
    }

    // 3. Non-modality diagnostic question options merged cleanly (no duplicate labels!)
    for (const q of primaryDisease.questions) {
      if (EXCLUDED_MODALITY_RE.test(q.question)) continue;
      for (const opt of q.options) {
        if (EXCLUDED_MODALITY_RE.test(opt.label)) continue;
        pushUnique({
          key: `q_${q.id}_${opt.id}`,
          label: opt.label,
          source: 'question',
          questionId: q.id,
          optionId: opt.id,
        });
      }
    }

    return items;
  }, [primaryDisease, selectedSubDiseases]);

  // Multi-select durations & severities
  const selectedDurations: DurationType[] =
    patient.durations && patient.durations.length > 0
      ? patient.durations
      : patient.duration
        ? [patient.duration]
        : [];

  const toggleDuration = (id: DurationType) => {
    const next = selectedDurations.includes(id)
      ? selectedDurations.filter((x) => x !== id)
      : [...selectedDurations, id];
    onChangePatient({
      ...patient,
      duration: next[0] || '',
      durations: next,
    });
  };

  const selectedSeverities: SeverityLevel[] =
    patient.severities && patient.severities.length > 0
      ? patient.severities
      : patient.severity
        ? [patient.severity]
        : [];

  const toggleSeverity = (id: SeverityLevel) => {
    const next = selectedSeverities.includes(id)
      ? selectedSeverities.filter((x) => x !== id)
      : [...selectedSeverities, id];
    onChangePatient({
      ...patient,
      severity: next[0] || '',
      severities: next,
    });
  };

  const isItemActive = (item: CombinedChecklistItem): boolean => {
    if (item.source === 'symptom' && item.symptomId) {
      return selectedSymptomIds.includes(item.symptomId);
    }
    if (item.source === 'question' && item.questionId && item.optionId) {
      return (selectedQuestionOptions[item.questionId] || []).includes(item.optionId);
    }
    return false;
  };

  const handleToggleItem = (item: CombinedChecklistItem) => {
    if (item.source === 'symptom' && item.symptomId) {
      onToggleSymptom(item.symptomId);
    } else if (item.source === 'question' && item.questionId && item.optionId) {
      // Force multi-select = true everywhere
      onToggleQuestionOption(item.questionId, item.optionId, true);
    }
  };

  const selectedCount = unifiedChecklist.filter(isItemActive).length;

  const redFlags = patient.redFlags || [];
  const toggleRedFlag = (flag: string) => {
    const next = redFlags.includes(flag)
      ? redFlags.filter((x) => x !== flag)
      : [...redFlags, flag];
    onChangePatient({...patient, redFlags: next});
  };

  if (!primaryDisease) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 text-center text-[#4C615A]">
        براہِ کرم پہلے مرحلہ 2 سے کوئی بیماری منتخب کریں۔
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-3 sm:px-4 pt-3 pb-44 space-y-3">
      {/* Disease Context Banner */}
      <section className="rounded-2xl bg-[#1B5548] text-white p-3.5 sm:p-4 shadow-sm flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="text-[11px] font-bold text-[#CBEFE2]">منتخب بنیادی مرض</div>
          <h2 className="text-lg sm:text-xl font-black mt-0.5 truncate">{primaryDisease.name}</h2>
          {selectedSubDiseases.length > 0 && (
            <p className="text-[11px] sm:text-xs text-[#DCF5EC] mt-0.5">
              ذیلی قسم: {selectedSubDiseases.map((s) => s.name).join('، ')}
            </p>
          )}
        </div>
        {onClear && (
          <button
            type="button"
            onClick={onClear}
            className="min-h-[30px] px-2 py-1 rounded-lg bg-white/15 hover:bg-white/25 border border-white/25 text-white text-[11px] font-bold flex items-center gap-1 shrink-0 transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>سلیکشن کلئیر کریں</span>
          </button>
        )}
      </section>

      {/* Multi-Select Duration & Severity Compact Horizontal Card */}
      <section className="rounded-2xl bg-white border border-[#DCE6E1] shadow-xs p-3.5 sm:p-4 space-y-3">
        <div>
          <h3 className="text-xs sm:text-sm font-black text-[#123D33] mb-1.5">
            تکلیف کب سے ہے؟ (ایک یا زیادہ منتخب کریں)
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {DURATIONS.map((d) => {
              const active = selectedDurations.includes(d.id);
              return (
                <button
                  key={d.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleDuration(d.id)}
                  className={`min-h-[38px] px-2 rounded-xl border text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1 transition-colors ${
                    active
                      ? 'bg-[#EAF6F1] border-[#1B5548] text-[#123D33]'
                      : 'bg-white border-[#D8E2DE] text-[#3B5149] hover:bg-[#F7FAF9]'
                  }`}
                >
                  <span>{d.label}</span>
                  {active && <span className="text-[#1B5548] font-black">✓</span>}
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-2 border-t border-[#E6EEEA]">
          <h3 className="text-xs sm:text-sm font-black text-[#123D33] mb-1.5">
            تکلیف کی شدت (ایک یا زیادہ منتخب کریں)
          </h3>
          <div className="grid grid-cols-3 gap-1.5">
            {SEVERITIES.map((sv) => {
              const active = selectedSeverities.includes(sv.id);
              return (
                <button
                  key={sv.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleSeverity(sv.id)}
                  className={`min-h-[38px] px-2 rounded-xl border text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1 transition-colors ${
                    active
                      ? 'bg-[#EAF6F1] border-[#1B5548] text-[#123D33]'
                      : 'bg-white border-[#D8E2DE] text-[#3B5149] hover:bg-[#F7FAF9]'
                  }`}
                >
                  <span>{sv.label}</span>
                  {active && <span className="text-[#1B5548] font-black">✓</span>}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ONE Unified Deduplicated Symptoms & Diagnostic Checklist */}
      <section className="rounded-2xl bg-white border border-[#DCE6E1] shadow-xs p-3.5 sm:p-4 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="text-sm sm:text-base font-black text-[#123D33]">
              مربوط تشخیصی علامات (ایک یا زیادہ منتخب کریں)
            </h3>
            <p className="text-[11px] text-[#556B63]">
              تمام ضروری تشخیصی نکات اور مخصوص علامات بغیر تکرار ایک ہی فہرست میں
            </p>
          </div>
          <span className="text-[11px] font-extrabold text-[#1B5548] tabular-nums shrink-0">
            {selectedCount} منتخب
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
          {unifiedChecklist.map((item) => {
            const active = isItemActive(item);
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handleToggleItem(item)}
                aria-pressed={active}
                className={`min-h-[44px] px-2.5 py-1.5 rounded-xl border text-right flex items-center justify-between gap-1.5 transition-colors ${
                  active
                    ? 'bg-[#EAF6F1] border-[#1B5548] text-[#123D33]'
                    : 'bg-white border-[#D8E2DE] text-[#2F443D] hover:bg-[#F6FAF8]'
                }`}
              >
                <span className="text-[11px] sm:text-xs font-bold leading-snug">{item.label}</span>
                <span
                  className={`w-4 h-4 rounded border-2 shrink-0 flex items-center justify-center text-[10px] ${
                    active ? 'bg-[#1B5548] border-[#1B5548] text-white' : 'border-[#9BAEA7] bg-white'
                  }`}
                >
                  {active ? '✓' : ''}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Emergency Red Flag Warning Card */}
      <section className="rounded-2xl bg-[#FFF6F6] border border-[#FECACA] p-3.5 sm:p-4 space-y-2.5">
        <div className="flex items-center gap-1.5 text-[#991B1B]">
          <AlertOctagon className="w-4 h-4 shrink-0" />
          <h3 className="text-xs sm:text-sm font-black">خطرے کی علامات (فوری ایمرجنسی)</h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
          {RED_FLAGS.map((flag) => {
            const active = redFlags.includes(flag);
            return (
              <button
                key={flag}
                type="button"
                aria-pressed={active}
                onClick={() => toggleRedFlag(flag)}
                className={`min-h-[40px] px-2.5 py-1.5 rounded-xl border text-right text-[11px] font-bold flex items-center justify-between gap-1.5 transition-colors ${
                  active
                    ? 'bg-[#FEE2E2] border-[#DC2626] text-[#7F1D1D]'
                    : 'bg-white border-[#FECACA] text-[#7F1D1D] hover:bg-[#FEF2F2]'
                }`}
              >
                <span className="leading-snug">{flag}</span>
                <span className="font-black shrink-0">{active ? '✓' : '○'}</span>
              </button>
            );
          })}
        </div>
        {redFlags.length > 0 && (
          <div className="rounded-xl bg-[#991B1B] text-white px-3 py-2 text-[11px] sm:text-xs font-extrabold">
            انتباہ: آپ نے {redFlags.length} ہنگامی علامت منتخب کی ہے۔ فوراً قریبی ہسپتال ایمرجنسی تشریف لے جائیں!
          </div>
        )}
      </section>
    </div>
  );
};
