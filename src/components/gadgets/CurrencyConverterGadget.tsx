import React, {useCallback, useEffect, useState} from 'react';
import {ArrowLeftRight, RefreshCw, Wifi, WifiOff} from 'lucide-react';
import {convertCurrencyAmount, SUPPORTED_CURRENCIES} from '../../utils/islamicFinance';

const FX_CACHE_KEY = 'ag_fx_rates_cache_v1';

interface FxCache {
  rates: Record<string, number>;
  updatedAt: string;
}

function loadFallbackRates(): Record<string, number> {
  const map: Record<string, number> = {};
  for (const c of SUPPORTED_CURRENCIES) map[c.code] = c.fallbackPerUsd;
  return map;
}

export const CurrencyConverterGadget: React.FC<{dark?: boolean}> = ({dark = false}) => {
  const [amount, setAmount] = useState('0');
  const [fromCode, setFromCode] = useState('USD');
  const [toCode, setToCode] = useState('PKR');
  const [rates, setRates] = useState<Record<string, number>>(() => {
    try {
      const raw = localStorage.getItem(FX_CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as FxCache;
        if (parsed?.rates?.PKR) return parsed.rates;
      }
    } catch {
      // ignore
    }
    return loadFallbackRates();
  });
  const [updatedAt, setUpdatedAt] = useState<string>(() => {
    try {
      const raw = localStorage.getItem(FX_CACHE_KEY);
      return raw ? (JSON.parse(raw) as FxCache).updatedAt || '' : '';
    } catch {
      return '';
    }
  });
  const [isLive, setIsLive] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchFx = useCallback(async () => {
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setIsLive(false);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('https://open.er-api.com/v6/latest/USD', {
        signal: AbortSignal.timeout(7000),
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.rates && typeof data.rates.PKR === 'number') {
          const ts = new Date().toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
          });
          setRates(data.rates);
          setUpdatedAt(ts);
          setIsLive(true);
          try {
            localStorage.setItem(FX_CACHE_KEY, JSON.stringify({rates: data.rates, updatedAt: ts}));
          } catch {
            // quota
          }
        }
      }
    } catch {
      setIsLive(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchFx();
    const id = window.setInterval(() => void fetchFx(), 3_600_000);
    return () => window.clearInterval(id);
  }, [fetchFx]);

  const numericAmount = Number.parseFloat(amount) || 0;
  const converted = convertCurrencyAmount(numericAmount, fromCode, toCode, rates);
  const unitRate = convertCurrencyAmount(1, fromCode, toCode, rates);

  const boxCls = dark
    ? 'bg-black/20 border-white/15 text-white'
    : 'bg-[#F6FAF8] border-[#DCE6E1] text-[#172824]';
  const inputCls = dark
    ? 'bg-black/30 border-white/20 text-white'
    : 'bg-white border-[#CBD9D2] text-[#172824]';
  const mutedCls = dark ? 'text-white/70' : 'text-[#52635D]';
  const accentCls = dark ? 'text-[#FDE047]' : 'text-[#1B5548]';

  return (
    <div className="space-y-3 text-right">
      <div className="flex items-center justify-between gap-2">
        <div className={`flex items-center gap-1.5 text-[11px] font-bold ${mutedCls}`}>
          {isLive ? <Wifi className="w-3.5 h-3.5 text-emerald-400" /> : <WifiOff className="w-3.5 h-3.5 text-amber-400" />}
          <span>{isLive ? `لائیو ریٹس (${updatedAt})` : updatedAt ? `محفوظ ریٹس (${updatedAt})` : 'تخمینی / آف لائن ریٹس'}</span>
        </div>
        <button
          type="button"
          onClick={() => void fetchFx()}
          disabled={loading}
          className={`min-h-[30px] px-2.5 rounded-lg border text-[11px] font-bold flex items-center gap-1 ${
            dark ? 'border-white/20 bg-white/10 text-white' : 'border-[#CBD9D2] bg-white text-[#1B5548]'
          }`}
        >
          <RefreshCw className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} />
          <span>اپڈیٹ</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-2 items-end">
        <div className="space-y-1">
          <label className={`text-[11px] font-bold ${mutedCls}`}>مقدار و کرنسی</label>
          <div className="flex gap-1.5">
            <input
              type="number"
              min="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              dir="ltr"
              className={`w-28 min-h-[42px] px-2.5 rounded-xl border font-mono text-sm font-bold ${inputCls}`}
            />
            <select
              value={fromCode}
              onChange={(e) => setFromCode(e.target.value)}
              className={`flex-1 min-h-[42px] px-2 rounded-xl border text-xs font-bold ${inputCls}`}
            >
              {SUPPORTED_CURRENCIES.map((c) => (
                <option key={c.code} value={c.code} className="text-[#172824] bg-white">
                  {c.code} — {c.labelUr}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setFromCode(toCode);
            setToCode(fromCode);
          }}
          aria-label="کرنسی تبدیل کریں"
          className={`min-h-[42px] w-full sm:w-11 rounded-xl border flex items-center justify-center transition-colors ${
            dark ? 'bg-white/15 border-white/20 text-white hover:bg-white/25' : 'bg-[#1B5548] border-[#1B5548] text-white'
          }`}
        >
          <ArrowLeftRight className="w-4 h-4" />
        </button>

        <div className="space-y-1">
          <label className={`text-[11px] font-bold ${mutedCls}`}>تبدیل شدہ کرنسی</label>
          <select
            value={toCode}
            onChange={(e) => setToCode(e.target.value)}
            className={`w-full min-h-[42px] px-2.5 rounded-xl border text-xs font-bold ${inputCls}`}
          >
            {SUPPORTED_CURRENCIES.map((c) => (
              <option key={c.code} value={c.code} className="text-[#172824] bg-white">
                {c.code} — {c.labelUr}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={`rounded-2xl border p-3.5 text-center ${boxCls}`}>
        <div className={`text-xs font-bold ${mutedCls}`} dir="ltr">
          {numericAmount.toLocaleString()} {fromCode} =
        </div>
        <div className={`text-2xl sm:text-3xl font-black font-mono tabular-nums mt-0.5 ${accentCls}`} dir="ltr">
          {converted.toLocaleString()} {toCode}
        </div>
        <div className={`text-[11px] mt-1 font-mono ${mutedCls}`} dir="ltr">
          1 {fromCode} ≈ {unitRate} {toCode}
        </div>
      </div>
    </div>
  );
};
