import React from 'react';
import {RotateCcw} from 'lucide-react';
import {PatientInfo, ThirstType} from '../data/types';

interface Page2PatientInfoProps {
  patient: PatientInfo;
  onChange: (next: PatientInfo) => void;
  onClear?: () => void;
}

const ALLERGY_OPTIONS = [
  'درد کش (NSAID / اسپرین) الرجی',
  'پینی سلین / اموکساسلین الرجی',
  'سلفا ادویات سے الرجی',
  'پیراسیٹامول / جگر حساسیت',
  'گرد / پولن / ماحول الرجی',
  'غذائی / دودھ / نٹس الرجی',
  'جڑی بوٹیوں سے الرجی',
  'کوئی معلوم الرجی نہیں',
];

const REGULAR_MED_OPTIONS = [
  'خون پتلا کرنے والی دوائیں',
  'بلڈ پریشر کی مستقل دوائیں',
  'شوگر کی دوائیں / انسولین',
  'اسٹیرائیڈ یا مدافعتی دوائیں',
  'تھائرائیڈ کی مستقل دوا',
  'دل یا کولیسٹرول دوائیں',
  'دماغ یا نیند کی دوائیں',
  'کوئی مستقل دوا نہیں',
];

const EXISTING_DISEASE_OPTIONS = [
  'شوگر (ذیابیطس)',
  'ہائی بلڈ پریشر',
  'دمہ یا سانس کی الرجی',
  'معدے کا السر / تیزابیت',
  'گردے کی تکلیف',
  'جگر / فیٹی لیور',
  'تھائرائیڈ کا مسئلہ',
  'خون کی کمی',
];

const FAMILY_HISTORY_OPTIONS = [
  'شوگر (خاندانی)',
  'بلڈ پریشر / دل کے امراض',
  'دمہ یا الرجی',
  'میگرین / آدھے سر کا درد',
  'جوڑوں یا یورک ایسڈ',
  'کینسر یا رسولی کی تاریخ',
  'تھائرائیڈ',
  'کوئی خاص موروثی مرض نہیں',
];

const VITAL_OPTIONS = [
  'معمول کی حرارت (بخار نہیں)',
  'ہلکا بخار محسوس ہو رہا ہے',
  'تیز بخار (101°F یا زیادہ)',
  'بلڈ پریشر بڑھا ہوا',
  'بلڈ پریشر کم / چکر',
  'نبض یا دل کی دھڑکن تیز',
  'کمزوری / پانی کی کمی',
  'سانس میں بھاری پن',
];

const toggleListItem = (list: string[] | undefined, item: string): string[] => {
  const cur = list || [];
  return cur.includes(item) ? cur.filter((x) => x !== item) : [...cur, item];
};

const CheckboxCardGrid: React.FC<{
  title: string;
  subtitle: string;
  options: string[];
  selected: string[];
  onToggle: (item: string) => void;
}> = ({title, subtitle, options, selected, onToggle}) => (
  <section className="rounded-2xl bg-white border border-[#DCE6E1] shadow-xs p-3 sm:p-4 space-y-2.5">
    <div className="flex items-baseline justify-between gap-2">
      <div>
        <h3 className="text-sm sm:text-base font-black text-[#123D33]">{title}</h3>
        <p className="text-[11px] text-[#556B63]">{subtitle}</p>
      </div>
      {selected.length > 0 && (
        <span className="text-[11px] font-extrabold text-[#1B5548] tabular-nums shrink-0">
          {selected.length} منتخب
        </span>
      )}
    </div>
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
      {options.map((item) => {
        const checked = selected.includes(item);
        return (
          <button
            key={item}
            type="button"
            onClick={() => onToggle(item)}
            aria-pressed={checked}
            className={`min-h-[42px] px-2.5 py-1.5 rounded-xl border text-right flex items-center justify-between gap-1.5 transition-colors ${
              checked
                ? 'bg-[#EAF6F1] border-[#1B5548] text-[#123D33]'
                : 'bg-white hover:bg-[#F7FAF9] border-[#D8E2DE] text-[#2A3F38]'
            }`}
          >
            <span className="text-[11px] sm:text-xs font-bold leading-snug">{item}</span>
            <span
              className={`w-4 h-4 rounded border-2 shrink-0 flex items-center justify-center text-[10px] transition-colors ${
                checked ? 'bg-[#1B5548] border-[#1B5548] text-white' : 'border-[#9BAEA7] bg-white'
              }`}
            >
              {checked ? '✓' : ''}
            </span>
          </button>
        );
      })}
    </div>
  </section>
);

export const Page2PatientInfo: React.FC<Page2PatientInfoProps> = ({
  patient,
  onChange,
  onClear,
}) => {
  const selectedThirsts = patient.thirsts && patient.thirsts.length > 0
    ? patient.thirsts
    : patient.thirst
      ? [patient.thirst]
      : [];

  const toggleThirst = (th: ThirstType) => {
    const exists = selectedThirsts.includes(th);
    const next = exists
      ? selectedThirsts.filter((x) => x !== th)
      : [...selectedThirsts, th];
    onChange({
      ...patient,
      thirst: next[0] || '',
      thirsts: next,
    });
  };

  return (
    <div className="max-w-3xl mx-auto px-3 sm:px-4 pt-3 pb-36 space-y-3">
      {/* Basic Patient Profile Card */}
      <section className="rounded-2xl bg-white border border-[#DCE6E1] shadow-xs p-3.5 sm:p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="text-base sm:text-lg font-black text-[#123D33]">
              مریض کا بنیادی تعارف
            </h2>
            <p className="text-[11px] text-[#556B63] mt-0.5">
              چاروں طبی نظاموں (ہومیو، حکمت، ایلوپیتھی اور نیچر تھراپی) کے متوازن نتیجے کے لیے
            </p>
          </div>
          {onClear && (
            <button
              type="button"
              onClick={onClear}
              className="min-h-[30px] px-2 py-1 rounded-lg border border-[#D4E0DB] bg-[#F5F8F6] hover:bg-[#E7EFEA] text-[#355348] text-[11px] font-bold flex items-center gap-1 shrink-0 transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              <span>سلیکشن کلئیر کریں</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <div className="col-span-2 sm:col-span-2">
            <label className="block text-[11px] font-extrabold text-[#2A3F38] mb-1">
              مریض کا نام (اختیاری)
            </label>
            <input
              type="text"
              value={patient.name}
              onChange={(e) => onChange({...patient, name: e.target.value})}
              placeholder="مثال: احمد علی"
              className="w-full min-h-[40px] px-3 rounded-xl border border-[#CBD9D3] bg-[#FBFCFC] text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#1B5548]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-extrabold text-[#2A3F38] mb-1">
              عمر (سال)
            </label>
            <input
              type="number"
              min={0}
              max={120}
              inputMode="numeric"
              value={patient.age}
              onChange={(e) => onChange({...patient, age: e.target.value})}
              placeholder="0"
              className="w-full min-h-[40px] px-3 rounded-xl border border-[#CBD9D3] bg-[#FBFCFC] text-xs sm:text-sm font-semibold tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1B5548]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-extrabold text-[#2A3F38] mb-1">
              وزن (کلو)
            </label>
            <input
              type="number"
              min={0}
              max={250}
              inputMode="numeric"
              value={patient.weight || ''}
              onChange={(e) => onChange({...patient, weight: e.target.value})}
              placeholder="0"
              className="w-full min-h-[40px] px-3 rounded-xl border border-[#CBD9D3] bg-[#FBFCFC] text-xs sm:text-sm font-semibold tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1B5548]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-[#E6EEEA]">
          <div>
            <div className="text-[11px] font-extrabold text-[#2A3F38] mb-1">جنس</div>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  {id: 'male', label: 'مرد'},
                  {id: 'female', label: 'خاتون'},
                ] as const
              ).map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => onChange({...patient, gender: g.id})}
                  className={`min-h-[38px] rounded-xl border text-xs font-extrabold transition-colors ${
                    patient.gender === g.id
                      ? 'bg-[#1B5548] border-[#1B5548] text-white'
                      : 'bg-white border-[#CBD9D3] text-[#2A3F38] hover:bg-[#F3F8F6]'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-[11px] font-extrabold text-[#2A3F38] mb-1">
              پیاس کی کیفیت (ایک یا زیادہ منتخب کریں)
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  {id: 'thirsty', label: 'زیادہ پیاس'},
                  {id: 'normal', label: 'معمول'},
                  {id: 'thirstless', label: 'کم پیاس'},
                ] as const
              ).map((th) => {
                const active = selectedThirsts.includes(th.id);
                return (
                  <button
                    key={th.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleThirst(th.id)}
                    className={`min-h-[38px] px-1.5 rounded-xl border text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1 transition-colors ${
                      active
                        ? 'bg-[#EAF6F1] border-[#1B5548] text-[#123D33]'
                        : 'bg-white border-[#D8E2DE] text-[#3B5149] hover:bg-[#F5F9F7]'
                    }`}
                  >
                    <span>{th.label}</span>
                    {active && <span className="text-[#1B5548] font-black">✓</span>}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <CheckboxCardGrid
        title="ادویات یا خوراک سے معلوم الرجی"
        subtitle="حفاظتی جانچ کے لیے — ایک یا زیادہ منتخب کریں"
        options={ALLERGY_OPTIONS}
        selected={patient.allergies || []}
        onToggle={(item) =>
          onChange({
            ...patient,
            allergies: toggleListItem(patient.allergies, item),
          })
        }
      />

      <CheckboxCardGrid
        title="موجودہ زیرِ استعمال مستقل ادویات"
        subtitle="دواؤں کے تداخل سے بچاؤ کے لیے"
        options={REGULAR_MED_OPTIONS}
        selected={patient.regularMedicines || []}
        onToggle={(item) =>
          onChange({
            ...patient,
            regularMedicines: toggleListItem(patient.regularMedicines, item),
          })
        }
      />

      <CheckboxCardGrid
        title="موجودہ بیماریوں کی لسٹ"
        subtitle="ایک یا زیادہ منتخب کریں (اختیاری)"
        options={EXISTING_DISEASE_OPTIONS}
        selected={patient.existingDiseaseList || []}
        onToggle={(item) => {
          const next = toggleListItem(patient.existingDiseaseList, item);
          onChange({
            ...patient,
            existingDiseaseList: next,
            existingConditions: next.join('، '),
          });
        }}
      />

      <CheckboxCardGrid
        title="موروثی بیماریوں کی لسٹ"
        subtitle="خاندانی طبی پس منظر (اختیاری)"
        options={FAMILY_HISTORY_OPTIONS}
        selected={patient.familyHistory || []}
        onToggle={(item) =>
          onChange({
            ...patient,
            familyHistory: toggleListItem(patient.familyHistory, item),
          })
        }
      />

      <CheckboxCardGrid
        title="موجودہ کیفیت اور علامتی حالت"
        subtitle="اگر بخار، بلڈ پریشر یا کمزوری ہو تو نشان لگائیں"
        options={VITAL_OPTIONS}
        selected={patient.currentVitals || []}
        onToggle={(item) =>
          onChange({
            ...patient,
            currentVitals: toggleListItem(patient.currentVitals, item),
          })
        }
      />
    </div>
  );
};
