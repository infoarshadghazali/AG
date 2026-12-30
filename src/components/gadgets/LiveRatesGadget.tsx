import React, {useCallback, useEffect, useState} from 'react';
import {Coins, RefreshCw, Wifi, WifiOff} from 'lucide-react';

interface RatesCache {
  btcUsd: number | null;
  btcPkr: number | null;
  goldUsdOz: number | null;
  silverUsdOz: number | null;
  usdPkr: number | null;
  crudeBrentUsd: number | null;
  crudeWtiUsd: number | null;
  updatedAt: string;
}

const RATES_STORAGE_KEY = 'ag_live_rates_cache_v2';

// Reference fallback used only when offline or CORS blocks oil endpoint
const REF_BRENT_USD = 74.5;
const REF_WTI_USD = 70.8;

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
      setErrorMsg('آف لائن — آخری محفوظ ریٹس دکھائے جا رہے ہیں۔');
      return;
    }

    setLoading(true);
    setErrorMsg(null);
    let btcUsd: number | null = rates?.btcUsd ?? null;
    let btcPkr: number | null = rates?.btcPkr ?? null;
    let goldUsdOz: number | null = rates?.goldUsdOz ?? null;
    let silverUsdOz: number | null = rates?.silverUsdOz ?? null;
    let usdPkr: number | null = rates?.usdPkr ?? null;
    let crudeBrentUsd: number | null = rates?.crudeBrentUsd ?? REF_BRENT_USD;
    let crudeWtiUsd: number | null = rates?.crudeWtiUsd ?? REF_WTI_USD;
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
      // keep cached FX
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
        if (typeof cg?.['pax-gold']?.usd === 'number') {
          goldUsdOz = cg['pax-gold'].usd;
          anySuccess = true;
        }
      }
    } catch {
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

    // Try live public oil quote endpoints if CORS permits; keep cached/reference on block
    try {
      const oilRes = await fetch('https://api.oilpriceapi.com/v1/demo/prices', {
        signal: AbortSignal.timeout(5000),
      });
      if (oilRes.ok) {
        const oil = await oilRes.json();
        const priceVal = Number(oil?.data?.price);
        if (Number.isFinite(priceVal) && priceVal > 10) {
          crudeBrentUsd = priceVal;
          crudeWtiUsd = Number((priceVal - 3.7).toFixed(2));
          anySuccess = true;
        }
      }
    } catch {
      // keep cached/reference value silently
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
        crudeBrentUsd,
        crudeWtiUsd,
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
        // ignore
      }
    } else {
      setOnlineStatus('offline');
      setErrorMsg('لائیو ریٹ سرور سے رابطہ نہ ہو سکا — محفوظ/حوالہ ریٹس دکھائے جا رہے ہیں۔');
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    void fetchRates();
    const id = window.setInterval(() => void fetchRates(), 3_600_000);
    return () => window.clearInterval(id);
  }, [fetchRates]);

  const TOLA_FACTOR = 11.6638 / 31.1035;
  const effectiveUsdPkr = rates?.usdPkr ?? null;
  const goldPkrTola =
    rates?.goldUsdOz && effectiveUsdPkr
      ? Math.round(rates.goldUsdOz * TOLA_FACTOR * effectiveUsdPkr)
      : null;
  const silverPkrTola =
    rates?.silverUsdOz && effectiveUsdPkr
      ? Math.round(rates.silverUsdOz * TOLA_FACTOR * effectiveUsdPkr)
      : null;
  const brent = rates?.crudeBrentUsd ?? REF_BRENT_USD;
  const wti = rates?.crudeWtiUsd ?? REF_WTI_USD;
  const brentPkr = effectiveUsdPkr ? Math.round(brent * effectiveUsdPkr) : null;

  return (
    <div className="space-y-2.5 text-right">
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 text-xs font-bold text-white">
          <Coins className="h-4 w-4 text-amber-300" />
          ڈالر، کروڈ آئل، گولڈ، سلور، بٹ کوائن
        </span>
        <button
          type="button"
          onClick={() => void fetchRates()}
          disabled={loading}
          aria-label="تازہ کریں"
          className="inline-flex items-center gap-1 text-[10px] font-semibold text-white/85 hover:text-white disabled:opacity-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <div className="flex items-center gap-1.5 text-[10px] text-white/75">
        {onlineStatus === 'live' ? (
          <Wifi className="h-3 w-3 text-emerald-300" />
        ) : (
          <WifiOff className="h-3 w-3 text-amber-300" />
        )}
        <span dir="ltr">{rates?.updatedAt ? rates.updatedAt : 'حوالہ / لائیو ریٹس'}</span>
      </div>

      {errorMsg && (
        <div className="rounded-lg bg-amber-400/10 px-2.5 py-1 text-[10px] text-amber-100">
          {errorMsg}
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {/* USD / PKR Dollar */}
        <div className="rounded-xl bg-black/25 p-2.5">
          <div className="text-[11px] font-semibold text-sky-200">امریکی ڈالر (USD)</div>
          <div className="mt-1 font-mono text-sm font-bold text-white tabular-nums" dir="ltr">
            {effectiveUsdPkr ? `Rs ${effectiveUsdPkr.toFixed(2)}` : 'دستیاب نہیں'}
          </div>
          <div className="font-mono text-[10px] text-white/60" dir="ltr">
            1 USD → PKR
          </div>
        </div>

        {/* Crude Oil (Brent & WTI) */}
        <div className="rounded-xl bg-black/25 p-2.5">
          <div className="text-[11px] font-semibold text-orange-200">کروڈ آئل (خام تیل)</div>
          <div className="mt-1 font-mono text-sm font-bold text-white tabular-nums" dir="ltr">
            ${brent.toFixed(2)}/bbl
          </div>
          <div className="font-mono text-[10px] text-white/75 tabular-nums" dir="ltr">
            Brent · WTI ${wti.toFixed(2)}
          </div>
          {brentPkr && (
            <div className="font-mono text-[10px] text-emerald-200 tabular-nums" dir="ltr">
              Rs {brentPkr.toLocaleString()}/bbl
            </div>
          )}
        </div>

        {/* Gold */}
        <div className="rounded-xl bg-black/25 p-2.5">
          <div className="text-[11px] font-semibold text-amber-200">سونا (24K)</div>
          <div className="mt-1 font-mono text-sm font-bold text-white tabular-nums" dir="ltr">
            {rates?.goldUsdOz ? `$${Math.round(rates.goldUsdOz).toLocaleString()}/oz` : 'دستیاب نہیں'}
          </div>
          {goldPkrTola && (
            <div className="font-mono text-[10px] text-emerald-200 tabular-nums" dir="ltr">
              Rs {goldPkrTola.toLocaleString()}/tola
            </div>
          )}
        </div>

        {/* Silver */}
        <div className="rounded-xl bg-black/25 p-2.5">
          <div className="text-[11px] font-semibold text-slate-200">چاندی (Silver)</div>
          <div className="mt-1 font-mono text-sm font-bold text-white tabular-nums" dir="ltr">
            {rates?.silverUsdOz ? `$${rates.silverUsdOz.toFixed(2)}/oz` : 'دستیاب نہیں'}
          </div>
          {silverPkrTola && (
            <div className="font-mono text-[10px] text-emerald-200 tabular-nums" dir="ltr">
              Rs {silverPkrTola.toLocaleString()}/tola
            </div>
          )}
        </div>

        {/* Bitcoin */}
        <div className="rounded-xl bg-black/25 p-2.5 col-span-2 sm:col-span-2">
          <div className="text-[11px] font-semibold text-emerald-200">بٹ کوائن (BTC)</div>
          <div className="mt-1 font-mono text-sm font-bold text-white tabular-nums" dir="ltr">
            {rates?.btcUsd ? `$${Math.round(rates.btcUsd).toLocaleString()}` : 'دستیاب نہیں'}
            {rates?.btcPkr ? ` · Rs ${Math.round(rates.btcPkr).toLocaleString()}` : ''}
          </div>
        </div>
      </div>
    </div>
  );
};
