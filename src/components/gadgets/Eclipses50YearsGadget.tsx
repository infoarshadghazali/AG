import React, {useMemo, useState} from 'react';
import {Moon, Sun} from 'lucide-react';
import {ECLIPSES_50_YEARS, filterEclipses} from '../../data/eclipses50Years';

const DECADES = [
  {id: 'all', label: 'سب (50 سال)'},
  {id: '2026-2035', label: '2026–2035'},
  {id: '2036-2045', label: '2036–2045'},
  {id: '2046-2055', label: '2046–2055'},
  {id: '2056-2065', label: '2056–2065'},
  {id: '2066-2075', label: '2066–2075'},
];

export const Eclipses50YearsGadget: React.FC<{dark?: boolean}> = ({dark = false}) => {
  const [kind, setKind] = useState<'all' | 'solar' | 'lunar'>('all');
  const [decade, setDecade] = useState('2026-2035');
  const [pkOnly, setPkOnly] = useState(false);

  const list = useMemo(
    () => filterEclipses({kind, decade, pakistanOnly: pkOnly}),
    [kind, decade, pkOnly],
  );

  const cardCls = dark
    ? 'border-white/15 bg-black/25 text-white'
    : 'border-[#DCE6E1] bg-white text-[#172824]';
  const mutedCls = dark ? 'text-white/75' : 'text-[#52635D]';
  const activeBtn = dark ? 'bg-[#FDE047] text-[#172824] border-[#FDE047]' : 'bg-[#1B5548] text-white border-[#1B5548]';
  const idleBtn = dark ? 'bg-white/10 text-white/85 border-white/15' : 'bg-[#F3F6F4] text-[#2C473E] border-[#DCE6E1]';

  return (
    <div className="space-y-2.5 text-right">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
        <span className="flex items-center gap-1.5">
          <Moon className="w-4 h-4 text-amber-400" />
          اگلے 50 سال کے سورج و چاند گرہن (2026–2075)
        </span>
        <span className={`text-[11px] tabular-nums ${mutedCls}`}>
          کل: {ECLIPSES_50_YEARS.length} · دکھائے گئے: {list.length}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {(
          [
            {id: 'all', label: 'دونوں'},
            {id: 'solar', label: 'سورج گرہن'},
            {id: 'lunar', label: 'چاند گرہن'},
          ] as const
        ).map((k) => (
          <button
            key={k.id}
            type="button"
            onClick={() => setKind(k.id)}
            className={`min-h-[30px] px-2.5 rounded-lg border text-[11px] font-bold ${kind === k.id ? activeBtn : idleBtn}`}
          >
            {k.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setPkOnly((v) => !v)}
          className={`min-h-[30px] px-2.5 rounded-lg border text-[11px] font-bold ${pkOnly ? activeBtn : idleBtn}`}
        >
          صرف پاکستان میں ممکن
        </button>
      </div>

      <div className="flex gap-1 overflow-x-auto pb-1">
        {DECADES.map((d) => (
          <button
            key={d.id}
            type="button"
            onClick={() => setDecade(d.id)}
            className={`min-h-[28px] shrink-0 whitespace-nowrap px-2.5 rounded-lg border text-[10px] font-bold tabular-nums ${decade === d.id ? activeBtn : idleBtn}`}
          >
            {d.label}
          </button>
        ))}
      </div>

      <div className="max-h-72 overflow-y-auto space-y-2 pr-0.5">
        {list.length === 0 ? (
          <p className={`text-xs text-center py-4 ${mutedCls}`}>اس فلٹر میں کوئی گرہن نہیں ملا۔</p>
        ) : (
          list.map((ev) => (
            <div key={ev.id} className={`rounded-xl border p-2.5 text-[11px] ${cardCls}`}>
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 font-extrabold">
                  {ev.kind === 'solar' ? (
                    <Sun className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  ) : (
                    <Moon className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  )}
                  {ev.typeUr}
                </span>
                <span className="font-mono text-[10px] font-bold tabular-nums shrink-0">{ev.displayDateUr}</span>
              </div>
              <div className={`mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-[10px] ${mutedCls}`}>
                <span className={ev.visibleInPakistan ? 'font-bold text-emerald-500' : ''}>
                  {ev.pakistanVisibilityUr}
                </span>
                <span>عروج: <span dir="ltr" className="font-mono">{ev.peakTimePkt}</span></span>
                <span>دورانیہ: {ev.durationTextUr}</span>
              </div>
              <p className={`mt-1 text-[10px] leading-relaxed ${mutedCls}`}>{ev.detailUr}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
