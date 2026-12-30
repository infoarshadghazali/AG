import React, {useEffect, useState} from 'react';
import {
  AlarmClock,
  BatteryCharging,
  Calculator,
  Delete,
  Footprints,
  MapPin,
  Minus,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Scale,
  Sunrise,
  Sunset,
  Trash2,
  Type,
} from 'lucide-react';
import {calculateBmiFeetInches} from '../../utils/prayerQibla';

/* ======================== STOPWATCH & TIMER ======================== */
export const StopwatchTimerGadget: React.FC = () => {
  const [tab, setTab] = useState<'stopwatch' | 'timer'>('stopwatch');
  const [swMs, setSwMs] = useState(0);
  const [swRun, setSwRun] = useState(false);

  const [timerMin, setTimerMin] = useState('0');
  const [timerSecLeft, setTimerSecLeft] = useState(0);
  const [timerRun, setTimerRun] = useState(false);
  const [timerDone, setTimerDone] = useState(false);

  useEffect(() => {
    if (!swRun) return;
    const t = window.setInterval(() => setSwMs((v) => v + 100), 100);
    return () => window.clearInterval(t);
  }, [swRun]);

  useEffect(() => {
    if (!timerRun) return;
    const t = window.setInterval(() => {
      setTimerSecLeft((prev) => {
        if (prev <= 1) {
          setTimerRun(false);
          setTimerDone(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
  }, [timerRun]);

  const fmtSw = (ms: number) => {
    const m = Math.floor(ms / 60000);
    const s = Math.floor((ms % 60000) / 1000);
    const d = Math.floor((ms % 1000) / 100);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${d}`;
  };

  const fmtTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="space-y-3 text-right">
      <div className="flex gap-1.5 rounded-xl bg-black/20 p-1">
        <button
          type="button"
          onClick={() => setTab('stopwatch')}
          className={`flex-1 rounded-lg py-1.5 text-xs font-bold transition ${tab === 'stopwatch' ? 'bg-emerald-400/90 text-[#0F352C]' : 'text-white/75'}`}
        >
          اسٹاپ واچ
        </button>
        <button
          type="button"
          onClick={() => setTab('timer')}
          className={`flex-1 rounded-lg py-1.5 text-xs font-bold transition ${tab === 'timer' ? 'bg-emerald-400/90 text-[#0F352C]' : 'text-white/75'}`}
        >
          الٹی گنتی ٹائمر
        </button>
      </div>

      {tab === 'stopwatch' ? (
        <div className="space-y-3 text-center">
          <div className="font-mono text-3xl font-extrabold text-white tabular-nums" dir="ltr">
            {fmtSw(swMs)}
          </div>
          <div className="flex justify-center gap-2">
            <button
              type="button"
              onClick={() => setSwRun((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-400 px-4 py-2 text-xs font-bold text-[#0F352C]"
            >
              {swRun ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {swRun ? 'روکیں' : 'شروع'}
            </button>
            <button
              type="button"
              onClick={() => {
                setSwRun(false);
                setSwMs(0);
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-white/25 bg-white/10 px-3 py-2 text-xs text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              ری سیٹ
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-3 text-center">
          <div className="font-mono text-3xl font-extrabold text-amber-200 tabular-nums" dir="ltr">
            {fmtTimer(timerSecLeft)}
          </div>
          {timerDone && <div className="text-xs font-bold text-emerald-300">ٹائمر مکمل ہو گیا!</div>}
          <div className="flex items-center justify-center gap-2">
            <input
              type="number"
              min="0"
              max="180"
              value={timerMin}
              onChange={(e) => {
                setTimerMin(e.target.value);
                setTimerRun(false);
                setTimerDone(false);
                setTimerSecLeft(Math.max(0, Number.parseInt(e.target.value || '0', 10)) * 60);
              }}
              dir="ltr"
              className="w-16 rounded-lg border border-white/25 bg-black/25 px-2 py-1 text-center font-mono text-xs text-white"
            />
            <span className="text-xs text-white/80">منٹ</span>
          </div>
          <div className="flex justify-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (timerSecLeft <= 0) return;
                setTimerDone(false);
                setTimerRun((v) => !v);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-300 px-4 py-2 text-xs font-bold text-[#1A2A22]"
            >
              {timerRun ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {timerRun ? 'روکیں' : 'چلائیں'}
            </button>
            <button
              type="button"
              onClick={() => {
                setTimerRun(false);
                setTimerDone(false);
                setTimerSecLeft(Math.max(0, Number.parseInt(timerMin || '0', 10)) * 60);
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-white/25 bg-white/10 px-3 py-2 text-xs text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              ری سیٹ
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

/* ======================== STANDARD CALCULATOR ======================== */
export const CalculatorGadget: React.FC = () => {
  const [expr, setExpr] = useState('0');

  const press = (key: string) => {
    if (key === 'C') {
      setExpr('0');
      return;
    }
    if (key === 'B') {
      setExpr((prev) => (prev.length <= 1 ? '0' : prev.slice(0, -1)));
      return;
    }
    if (key === '=') {
      try {
        const sanitized = expr.replace(/×/g, '*').replace(/÷/g, '/').replace(/[^0-9+\-*/.%]/g, '');
        if (!sanitized) return;
        // Safe arithmetic evaluation using Function with strict digit/operator regex guard
        const result = Function(`"use strict"; return (${sanitized})`)();
        if (typeof result === 'number' && Number.isFinite(result)) {
          setExpr(String(Number(result.toFixed(6))));
        } else {
          setExpr('Error');
        }
      } catch {
        setExpr('Error');
      }
      return;
    }
    setExpr((prev) => (prev === '0' || prev === 'Error' ? key : prev + key));
  };

  const keys = ['C', '÷', '×', 'B', '7', '8', '9', '-', '4', '5', '6', '+', '1', '2', '3', '%', '0', '.', '='];

  return (
    <div className="space-y-2.5">
      <div className="flex items-center gap-1.5 text-xs font-bold text-white">
        <Calculator className="h-4 w-4 text-emerald-300" />
        کیلکولیٹر
      </div>
      <div
        dir="ltr"
        className="overflow-x-auto rounded-xl border border-white/20 bg-black/30 px-3 py-2.5 text-left font-mono text-2xl font-bold text-white tabular-nums"
      >
        {expr}
      </div>
      <div className="grid grid-cols-4 gap-1.5" dir="ltr">
        {keys.map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => press(k)}
            className={`rounded-xl py-2.5 font-mono text-sm font-bold transition active:scale-95 ${
              k === '='
                ? 'col-span-2 bg-emerald-400 text-[#0F352C]'
                : k === 'C'
                  ? 'bg-rose-400/25 text-rose-100'
                  : ['÷', '×', '-', '+', '%'].includes(k)
                    ? 'bg-amber-300/25 text-amber-100'
                    : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            {k === 'B' ? <Delete className="mx-auto h-4 w-4" /> : k}
          </button>
        ))}
      </div>
    </div>
  );
};

/* ======================== BMI (FEET + INCHES) ======================== */
export const BmiFeetInchesGadget: React.FC = () => {
  const [weight, setWeight] = useState('0');
  const [feet, setFeet] = useState('0');
  const [inches, setInches] = useState('0');

  const res = calculateBmiFeetInches(
    Number.parseFloat(weight) || 0,
    Number.parseFloat(feet) || 0,
    Number.parseFloat(inches) || 0,
  );

  return (
    <div className="space-y-3 text-right">
      <div className="flex items-center gap-1.5 text-xs font-bold text-white">
        <Scale className="h-4 w-4 text-emerald-300" />
        بی ایم آئی (BMI) — فٹ اور انچ میں
      </div>
      <div className="grid grid-cols-3 gap-2">
        <label className="space-y-1 text-[10px] text-white/75">
          <span>وزن (کلوگرام)</span>
          <input
            type="number"
            min="0"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            dir="ltr"
            className="w-full rounded-lg border border-white/20 bg-black/25 px-2 py-1.5 text-center font-mono text-xs text-white"
          />
        </label>
        <label className="space-y-1 text-[10px] text-white/75">
          <span>قد (فٹ)</span>
          <input
            type="number"
            min="0"
            max="8"
            value={feet}
            onChange={(e) => setFeet(e.target.value)}
            dir="ltr"
            className="w-full rounded-lg border border-white/20 bg-black/25 px-2 py-1.5 text-center font-mono text-xs text-white"
          />
        </label>
        <label className="space-y-1 text-[10px] text-white/75">
          <span>قد (انچ)</span>
          <input
            type="number"
            min="0"
            max="11"
            value={inches}
            onChange={(e) => setInches(e.target.value)}
            dir="ltr"
            className="w-full rounded-lg border border-white/20 bg-black/25 px-2 py-1.5 text-center font-mono text-xs text-white"
          />
        </label>
      </div>
      <div className="flex items-center justify-between rounded-xl border border-emerald-300/30 bg-white/10 p-3">
        <div>
          <div className="text-xs font-bold text-emerald-200">
            {res ? res.labelUr : 'وزن اور قد درج کریں'}
          </div>
          <div className="text-[10px] text-white/70">{feet || 0} فٹ {inches || 0} انچ · {weight || 0} کلو</div>
        </div>
        <div className="font-mono text-2xl font-extrabold text-amber-200 tabular-nums" dir="ltr">
          {res ? res.bmi : 0}
        </div>
      </div>
    </div>
  );
};

/* ======================== STEPS ONLY (NO WATER, NO TASBEEH) ======================== */
export const StepsGadget: React.FC = () => {
  const [steps, setSteps] = useState<number>(0);
  const [listening, setListening] = useState(false);

  const update = (n: number) => {
    const next = Math.max(0, n);
    setSteps(next);
    try {
      window.localStorage.setItem('ag_steps_today', String(next));
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    if (!listening) return;
    let lastMag = 0;
    let lastStep = 0;
    const handler = (ev: DeviceMotionEvent) => {
      const a = ev.accelerationIncludingGravity;
      if (!a) return;
      const mag = Math.sqrt((a.x || 0) ** 2 + (a.y || 0) ** 2 + (a.z || 0) ** 2);
      const now = Date.now();
      if (Math.abs(mag - lastMag) > 2.4 && now - lastStep > 320) {
        lastStep = now;
        setSteps((s) => {
          const next = s + 1;
          try {
            window.localStorage.setItem('ag_steps_today', String(next));
          } catch {
            // ignore
          }
          return next;
        });
      }
      lastMag = mag;
    };
    window.addEventListener('devicemotion', handler);
    return () => window.removeEventListener('devicemotion', handler);
  }, [listening]);

  return (
    <div className="space-y-3 text-center">
      <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-white">
        <Footprints className="h-4 w-4 text-emerald-300" />
        قدم کاؤنٹر (Steps)
      </div>
      <div className="font-mono text-3xl font-extrabold text-white tabular-nums" dir="ltr">
        {steps.toLocaleString()}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <button
          type="button"
          onClick={() => setListening((v) => !v)}
          className={`rounded-xl px-4 py-1.5 text-xs font-bold ${listening ? 'bg-amber-300 text-[#172824]' : 'bg-emerald-400 text-[#0F352C]'}`}
        >
          {listening ? 'سینسر بند کریں' : 'موبائل سینسر چلائیں'}
        </button>
        <button type="button" onClick={() => update(steps + 10)} className="rounded-xl bg-white/15 px-3 py-1.5 text-xs text-white">
          <Plus className="inline h-3.5 w-3.5" /> 10
        </button>
        <button type="button" onClick={() => update(steps - 10)} className="rounded-xl bg-white/15 px-3 py-1.5 text-xs text-white">
          <Minus className="inline h-3.5 w-3.5" /> 10
        </button>
        <button type="button" onClick={() => update(0)} className="rounded-xl border border-white/20 px-3 py-1.5 text-xs text-white/80">
          صفر
        </button>
      </div>
    </div>
  );
};

/* ======================== CUSTOM ALARM SETTER ======================== */
export interface CustomAlarm {
  id: string;
  label: string;
  timeHHMM: string;
  enabled: boolean;
}

export const CustomAlarmGadget: React.FC<{
  alarms: CustomAlarm[];
  onChange: (next: CustomAlarm[]) => void;
  onTestRing: (label: string) => void;
}> = ({alarms, onChange, onTestRing}) => {
  const [label, setLabel] = useState('');
  const [time, setTime] = useState('00:00');

  const add = () => {
    if (!time) return;
    onChange([
      {id: `alm-${Date.now()}`, label: label.trim() || 'الارم', timeHHMM: time, enabled: true},
      ...alarms,
    ]);
    setLabel('');
  };

  return (
    <div className="space-y-3 text-right">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-xs font-bold text-white">
          <AlarmClock className="h-4 w-4 text-amber-300" />
          الارم سیٹ کریں (الگ یاددہانی)
        </span>
        <button
          type="button"
          onClick={() => onTestRing('ٹیسٹ الارم')}
          className="rounded-lg border border-amber-300/35 bg-amber-400/15 px-2 py-0.5 text-[10px] text-amber-200"
        >
          ٹیسٹ آواز
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        <input
          type="text"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder="الارم کا نام (مثلاً دوا یا جاگنا)"
          className="min-w-[140px] flex-1 rounded-xl border border-white/20 bg-white/10 px-2.5 py-1.5 text-xs text-white placeholder-white/50 outline-none"
        />
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          dir="ltr"
          className="rounded-xl border border-white/20 bg-black/25 px-2.5 py-1.5 font-mono text-xs text-white outline-none"
        />
        <button
          type="button"
          onClick={add}
          className="rounded-xl bg-amber-300 px-3 py-1.5 text-xs font-bold text-[#172824]"
        >
          شامل کریں
        </button>
      </div>

      <div className="max-h-36 space-y-1.5 overflow-y-auto">
        {alarms.length === 0 ? (
          <div className="py-2 text-center text-[11px] text-white/60">ابھی کوئی ذاتی الارم سیٹ نہیں۔</div>
        ) : (
          alarms.map((a) => (
            <div key={a.id} className="flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-black/20 px-2.5 py-2 text-xs">
              <div className="min-w-0 flex-1">
                <div className="truncate font-semibold text-white">{a.label}</div>
                <div className="font-mono text-[11px] text-amber-200 tabular-nums" dir="ltr">{a.timeHHMM}</div>
              </div>
              <button
                type="button"
                onClick={() => onChange(alarms.map((x) => (x.id === a.id ? {...x, enabled: !x.enabled} : x)))}
                className={`rounded-lg px-2 py-1 text-[10px] font-bold ${a.enabled ? 'bg-emerald-400/90 text-[#0F352C]' : 'bg-white/15 text-white/60'}`}
              >
                {a.enabled ? 'آن' : 'آف'}
              </button>
              <button
                type="button"
                aria-label="حذف"
                onClick={() => onChange(alarms.filter((x) => x.id !== a.id))}
                className="text-white/55 hover:text-rose-300"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

/* ======================== FONT TYPE & SIZE ======================== */
export interface UrduFontOption {
  id: string;
  labelUr: string;
  cssFamily: string;
}

export const URDU_FONT_OPTIONS: UrduFontOption[] = [
  {id: 'vazirmatn', labelUr: 'وزیر متن', cssFamily: '"Vazirmatn", "Noto Sans Arabic", system-ui, sans-serif'},
  {id: 'nastaliq', labelUr: 'نوٹو نستعلیق', cssFamily: '"Jameel Noori Nastaleeq", "Noto Nastaliq Urdu", "Vazirmatn", serif'},
  {id: 'naskh', labelUr: 'نوٹو نسخ', cssFamily: '"Noto Naskh Arabic", "Vazirmatn", serif'},
  {id: 'gulzar', labelUr: 'گلزار نستعلیق', cssFamily: '"Gulzar", "Noto Nastaliq Urdu", serif'},
  {id: 'amiri', labelUr: 'امیری کلاسیکی', cssFamily: '"Amiri", "Noto Naskh Arabic", serif'},
  {id: 'noto_sans', labelUr: 'نوٹو سینس', cssFamily: '"Noto Sans Arabic", "Vazirmatn", sans-serif'},
  {id: 'scheherazade', labelUr: 'شہرزاد جدید', cssFamily: '"Scheherazade New", "Amiri", serif'},
  {id: 'lateef', labelUr: 'لطیف اردو', cssFamily: '"Lateef", "Noto Naskh Arabic", serif'},
  {id: 'harmattan', labelUr: 'ہرمتن صاف', cssFamily: '"Harmattan", "Noto Sans Arabic", sans-serif'},
  {id: 'cairo', labelUr: 'قاہرہ بولڈ', cssFamily: '"Cairo", "Vazirmatn", sans-serif'},
  {id: 'tajawal', labelUr: 'تجول ماڈرن', cssFamily: '"Tajawal", "Noto Sans Arabic", sans-serif'},
  {id: 'ibm_arabic', labelUr: 'آئی بی ایم عربک', cssFamily: '"IBM Plex Sans Arabic", "Vazirmatn", sans-serif'},
  {id: 'readex', labelUr: 'ریڈیکس پرو', cssFamily: '"Readex Pro", "Vazirmatn", sans-serif'},
  {id: 'reem_kufi', labelUr: 'ریم کوفی', cssFamily: '"Reem Kufi", "Cairo", sans-serif'},
];

export const FontSettingsGadget: React.FC<{
  fontId: string;
  fontSizePx: number;
  isBold?: boolean;
  onChangeFont: (id: string) => void;
  onChangeSize: (px: number) => void;
  onToggleBold?: () => void;
}> = ({fontId, fontSizePx, isBold = false, onChangeFont, onChangeSize, onToggleBold}) => (
  <div className="space-y-3 text-right">
    <div className="flex items-center justify-between gap-2 text-xs font-bold text-white">
      <span className="flex items-center gap-1.5">
        <Type className="h-4 w-4 text-emerald-300" />
        اردو فونٹ
      </span>
      <div className="flex items-center gap-2">
        {onToggleBold && (
          <button
            type="button"
            onClick={onToggleBold}
            className={`rounded-lg px-2.5 py-1 text-[11px] font-black transition ${
              isBold
                ? 'bg-[#FDE047] text-[#172824]'
                : 'bg-white/12 text-white/85 hover:bg-white/20'
            }`}
          >
            {isBold ? 'بولڈ ✓' : 'بولڈ'}
          </button>
        )}
        <span className="font-mono text-amber-200 tabular-nums" dir="ltr">{fontSizePx}px</span>
      </div>
    </div>

    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={() => onChangeSize(Math.max(13, fontSizePx - 1))}
        className="rounded-xl bg-white/15 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/25"
      >
        A−
      </button>
      <input
        type="range"
        min={13}
        max={22}
        step={0.5}
        value={fontSizePx}
        onChange={(e) => onChangeSize(Number(e.target.value))}
        className="flex-1 accent-emerald-400"
      />
      <button
        type="button"
        onClick={() => onChangeSize(Math.min(22, fontSizePx + 1))}
        className="rounded-xl bg-white/15 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/25"
      >
        A+
      </button>
    </div>

    <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
      {URDU_FONT_OPTIONS.map((f) => (
        <button
          key={f.id}
          type="button"
          onClick={() => onChangeFont(f.id)}
          style={{fontFamily: f.cssFamily}}
          className={`rounded-xl border px-2 py-2 text-xs transition ${
            fontId === f.id
              ? 'border-emerald-300 bg-emerald-400/25 font-bold text-white'
              : 'border-white/15 bg-white/5 text-white/85 hover:bg-white/15'
          }`}
        >
          {f.labelUr}
        </button>
      ))}
    </div>
  </div>
);

/* ======================== SUNRISE / SUNSET, GPS & BATTERY ======================== */
export const SunTimesGadget: React.FC<{sunrise: string; sunset: string; cityName: string}> = ({sunrise, sunset, cityName}) => (
  <div className="space-y-2.5 text-right">
    <div className="text-xs font-bold text-white">طلوع اور غروبِ آفتاب ({cityName})</div>
    <div className="grid grid-cols-2 gap-2">
      <div className="rounded-xl border border-amber-300/25 bg-black/20 p-3 text-center">
        <Sunrise className="mx-auto h-5 w-5 text-amber-300" />
        <div className="mt-1 text-[11px] text-white/75">طلوعِ آفتاب</div>
        <div className="font-mono text-sm font-bold text-white tabular-nums" dir="ltr">{sunrise}</div>
      </div>
      <div className="rounded-xl border border-orange-300/25 bg-black/20 p-3 text-center">
        <Sunset className="mx-auto h-5 w-5 text-orange-300" />
        <div className="mt-1 text-[11px] text-white/75">غروبِ آفتاب</div>
        <div className="font-mono text-sm font-bold text-white tabular-nums" dir="ltr">{sunset}</div>
      </div>
    </div>
  </div>
);

export const GpsCoordsGadget: React.FC<{lat: number; lon: number; onRefresh: () => void}> = ({lat, lon, onRefresh}) => {
  const [copied, setCopied] = useState(false);
  const text = `${lat.toFixed(5)}, ${lon.toFixed(5)}`;
  return (
    <div className="space-y-2.5 text-right">
      <div className="flex items-center gap-1.5 text-xs font-bold text-white">
        <MapPin className="h-4 w-4 text-emerald-300" />
        جی پی ایس کوآرڈینیٹس
      </div>
      <div className="rounded-xl border border-white/20 bg-black/25 p-3 text-center font-mono text-sm font-bold text-amber-200 tabular-nums" dir="ltr">
        {text}
      </div>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => {
            void navigator.clipboard?.writeText(text);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1800);
          }}
          className="flex-1 rounded-xl bg-emerald-400 py-2 text-xs font-bold text-[#0F352C]"
        >
          {copied ? 'کاپی ہو گیا ✓' : 'کاپی کریں'}
        </button>
        <button
          type="button"
          onClick={onRefresh}
          className="rounded-xl border border-white/25 bg-white/10 px-3 py-2 text-xs text-white"
        >
          تازہ لوکیشن
        </button>
      </div>
    </div>
  );
};

export const BatteryHealthGadget: React.FC<{
  level: number | null;
  charging: boolean | null;
  dischargingMin?: number | null;
}> = ({level, charging, dischargingMin}) => (
  <div className="space-y-2 text-right">
    <div className="flex items-center gap-1.5 text-xs font-bold text-white">
      <BatteryCharging className="h-4 w-4 text-emerald-300" />
      بیٹری صحت اور حالت
    </div>
    {level === null ? (
      <div className="rounded-xl bg-black/20 p-3 text-xs text-white/75">
        اس براؤزر میں بیٹری کی تفصیل دستیاب نہیں۔
      </div>
    ) : (
      <div className="grid grid-cols-2 gap-2 text-center">
        <div className="rounded-xl border border-white/15 bg-black/20 p-3">
          <div className="font-mono text-2xl font-extrabold text-emerald-200 tabular-nums" dir="ltr">{level}%</div>
          <div className="text-[11px] text-white/70">چارج لیول</div>
        </div>
        <div className="rounded-xl border border-white/15 bg-black/20 p-3">
          <div className="text-sm font-bold text-amber-200">{charging ? 'چارج ہو رہی ہے' : 'بیٹری پر چل رہی ہے'}</div>
          <div className="mt-0.5 text-[10px] text-white/70">
            {dischargingMin && dischargingMin > 0 ? `تقریباً ${Math.round(dischargingMin / 60)} گھنٹے باقی` : 'صحت مند حالت'}
          </div>
        </div>
      </div>
    )}
  </div>
);
