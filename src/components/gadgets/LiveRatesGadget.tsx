import React, {useCallback, useEffect, useState} from 'react';
import {Coins, RefreshCw, Wifi, WifiOff} from 'lucide-react';

interface RatesCache {
  btcUsd: number | null;
  btcPkr: number | null;
  goldUsdOz: number | null;
  silverUsdOz: number | null;
  usdPkr: number | null;
  updatedAt: string;
}

const RATES_STORAGE_KEY = 'ag_live_rates_cache_v1';

function loadCachedRates(): RatesCache | null {
  try {
    const raw = window.localStorage.getItem(RATES_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as RatesCache) : null;
  } catch {
    return null;
  }
}

export const LiveRatesGadget: React.FC = () => {
  const [rates, setRates] = useState<RatesCache | null>(() => loadCachedRates());
  const [loading, setLoading] = useState(false);
  const [onlineStatus, setOnlineStatus] = useState<'live' | 'cached' | 'offline'>('cached');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const fetchRates = useCallback(async () => {
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setOnlineStatus('offline');
      setErrorMsg('انٹرنیٹ بند ہے — آخری محفوظ ریٹس دکھائے جا رہے ہیں۔');
      return;
    }

    setLoading(true);
    setErrorMsg(null);
    let btcUsd: number | null = rates?.btcUsd ?? null;
    let btcPkr: number | null = rates?.btcPkr ?? null;
    let goldUsdOz: number | null = rates?.goldUsdOz ?? null;
    let silverUsdOz: number | null = rates?.silverUsdOz ?? null;
    let usdPkr: number | null = rates?.usdPkr ?? null;
    let anySuccess = false;

    try {
      const fxRes = await fetch('https://open.er-api.com/v6/latest/USD', {
        signal: AbortSignal.timeout(7000),
      });
      if (fxRes.ok) {
        const fx = await fxRes.json();
        if (typeof fx?.rates?.PKR === 'number') {
          usdPkr = fx.rates.PKR;
          anySuccess = true;
        }
      }
    } catch {
      // keep previous cached FX
    }

    try {
      const cgRes = await fetch(
        'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,pax-gold&vs_currencies=usd,pkr',
        {signal: AbortSignal.timeout(7000)},
      );
      if (cgRes.ok) {
        const cg = await cgRes.json();
        if (typeof cg?.bitcoin?.usd === 'number') {
          btcUsd = cg.bitcoin.usd;
          anySuccess = true;
        }
        if (typeof cg?.bitcoin?.pkr === 'number') {
          btcPkr = cg.bitcoin.pkr;
        }
        // PAX Gold (PAXG) tracks 1 troy ounce of physical gold on global markets
        if (typeof cg?.['pax-gold']?.usd === 'number') {
          goldUsdOz = cg['pax-gold'].usd;
          anySuccess = true;
        }
      }
    } catch {
      // try Coinbase BTC fallback
      try {
        const cb = await fetch('https://api.coinbase.com/v2/prices/BTC-USD/spot', {
          signal: AbortSignal.timeout(6000),
        });
        if (cb.ok) {
          const data = await cb.json();
          const val = Number.parseFloat(data?.data?.amount);
          if (Number.isFinite(val)) {
            btcUsd = val;
            anySuccess = true;
          }
        }
      } catch {
        // ignore
      }
    }

    // Live spot silver (XAG/USD) via public gold-api.com endpoint if accessible
    try {
      const agRes = await fetch('https://api.gold-api.com/price/XAG', {
        signal: AbortSignal.timeout(6000),
      });
      if (agRes.ok) {
        const ag = await agRes.json();
        if (typeof ag?.price === 'number') {
          silverUsdOz = ag.price;
          anySuccess = true;
        }
      }
    } catch {
      // ignore if CORS blocked
    }

    if (goldUsdOz === null) {
      try {
        const auRes = await fetch('https://api.gold-api.com/price/XAU', {
          signal: AbortSignal.timeout(6000),
        });
        if (auRes.ok) {
          const au = await auRes.json();
          if (typeof au?.price === 'number') {
            goldUsdOz = au.price;
            anySuccess = true;
          }
        }
      } catch {
        // ignore
      }
    }

    if (btcUsd && usdPkr && !btcPkr) {
      btcPkr = btcUsd * usdPkr;
    }

    if (anySuccess) {
      const next: RatesCache = {
        btcUsd,
        btcPkr,
        goldUsdOz,
        silverUsdOz,
        usdPkr,
        updatedAt: new Date().toLocaleString('en-PK', {
          day: '2-digit',
          month: 'short',
          hour: '2-digit',
          minute: '2-digit',
        }),
      };
      setRates(next);
      setOnlineStatus('live');
      try {
        window.localStorage.setItem(RATES_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore quota errors
      }
    } else {
      setOnlineStatus('offline');
      setErrorMsg('لائیو ریٹ سرور سے رابطہ نہ ہو سکا — نیٹ آن ہونے پر دوبارہ کوشش کریں۔');
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    void fetchRates();
    const id = window.setInterval(() => void fetchRates(), 3_600_000);
    return () => window.clearInterval(id);
  }, [fetchRates]);

  // 1 troy oz = 31.1035 g; 1 Pakistani tola = 11.6638 g
  const TOLA_FACTOR = 11.6638 / 31.1035;
  const goldPkrTola =
    rates?.goldUsdOz && rates?.usdPkr
      ? Math.round(rates.goldUsdOz * TOLA_FACTOR * rates.usdPkr)
      : null;
  const silverPkrTola =
    rates?.silverUsdOz && rates?.usdPkr
      ? Math.round(rates.silverUsdOz * TOLA_FACTOR * rates.usdPkr)
      : null;

  return (
    <div className="space-y-2.5 text-right">
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 text-xs font-bold text-white">
          <Coins className="h-4 w-4 text-amber-300" />
          یومیہ گولڈ، سلور اور بٹ کوائن ریٹس
        </span>
        <button
          type="button"
          onClick={() => void fetchRates()}
          disabled={loading}
          className="inline-flex items-center gap-1 rounded-lg border border-white/20 bg-white/10 px-2 py-1 text-[10px] font-semibold text-white hover:bg-white/20 disabled:opacity-50"
        >
          <RefreshCw className={`h-3 w-3 ${loading ? 'animate-spin' : ''}`} />
          تازہ کریں
        </button>
      </div>

      <div className="flex items-center gap-1.5 text-[10px] text-white/75">
        {onlineStatus === 'live' ? (
          <Wifi className="h-3 w-3 text-emerald-300" />
        ) : (
          <WifiOff className="h-3 w-3 text-amber-300" />
        )}
        <span>
          {onlineStatus === 'live'
            ? `لائیو اپڈیٹ: ${rates?.updatedAt ?? ''}`
            : rates?.updatedAt
              ? `آخری محفوظ اپڈیٹ: ${rates.updatedAt}`
              : 'انٹرنیٹ آن ہونے پر لائیو ریٹس حاصل ہوں گے'}
        </span>
      </div>

      {errorMsg && (
        <div className="rounded-lg border border-amber-300/30 bg-amber-400/10 px-2.5 py-1.5 text-[11px] text-amber-100">
          {errorMsg}
        </div>
      )}

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        <div className="rounded-xl border border-amber-300/25 bg-black/20 p-2.5">
          <div className="text-[11px] font-semibold text-amber-200">سونا (24K Gold)</div>
          <div className="mt-1 font-mono text-sm font-bold text-white tabular-nums" dir="ltr">
            {rates?.goldUsdOz ? `$${Math.round(rates.goldUsdOz).toLocaleString()}/oz` : 'دستیاب نہیں'}
          </div>
          {goldPkrTola && (
            <div className="font-mono text-[10px] text-emerald-200 tabular-nums" dir="ltr">
              ≈ Rs {goldPkrTola.toLocaleString()} / tola
            </div>
          )}
        </div>

        <div className="rounded-xl border border-white/20 bg-black/20 p-2.5">
          <div className="text-[11px] font-semibold text-slate-200">چاندی (Silver)</div>
          <div className="mt-1 font-mono text-sm font-bold text-white tabular-nums" dir="ltr">
            {rates?.silverUsdOz ? `$${rates.silverUsdOz.toFixed(2)}/oz` : 'دستیاب نہیں'}
          </div>
          {silverPkrTola && (
            <div className="font-mono text-[10px] text-emerald-200 tabular-nums" dir="ltr">
              ≈ Rs {silverPkrTola.toLocaleString()} / tola
            </div>
          )}
        </div>

        <div className="rounded-xl border border-emerald-300/25 bg-black/20 p-2.5">
          <div className="text-[11px] font-semibold text-emerald-200">بٹ کوائن (BTC)</div>
          <div className="mt-1 font-mono text-sm font-bold text-white tabular-nums" dir="ltr">
            {rates?.btcUsd ? `$${Math.round(rates.btcUsd).toLocaleString()}` : 'دستیاب نہیں'}
          </div>
          {rates?.btcPkr && (
            <div className="font-mono text-[10px] text-emerald-200 tabular-nums" dir="ltr">
              ≈ Rs {Math.round(rates.btcPkr).toLocaleString()}
            </div>
          )}
        </div>
      </div>

      {rates?.usdPkr && (
        <div className="text-[10px] text-white/65" dir="ltr">
          USD/PKR Spot ≈ Rs {rates.usdPkr.toFixed(2)}
        </div>
      )}
    </div>
  );
};
