import {PAKISTAN_CITIES} from '../data/pakistanLocations';
import {fetchSurahWithTranslations} from '../data/quranData';
import {fetchHadithSection} from '../data/hadithData';
import {fetchLiveAyahTafsir, ALL_TAFSIRS} from '../data/tafsirData';
import {getWeatherDescriptionUr} from './prayerQibla';

const SYNC_META_KEY = 'ag_offline_sync_meta_v1';
const WEATHER_CACHE_KEY = 'ag_home_weather_cache_v2';
const CURRENCY_CACHE_KEY = 'ag_currency_rates_cache_v1';
const LIVE_RATES_CACHE_KEY = 'ag_live_rates_cache_v1';
const SYNC_INTERVAL_MS = 3_600_000; // 1 hour

interface SyncMeta {
  lastFullSyncAt: number;
}

function readSyncMeta(): SyncMeta {
  try {
    const raw = localStorage.getItem(SYNC_META_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as SyncMeta;
      if (typeof parsed?.lastFullSyncAt === 'number') return parsed;
    }
  } catch {
    // ignore
  }
  return {lastFullSyncAt: 0};
}

function writeSyncMeta(lastFullSyncAt: number): void {
  try {
    localStorage.setItem(SYNC_META_KEY, JSON.stringify({lastFullSyncAt}));
  } catch {
    // quota
  }
}

async function syncWeatherForCity(cityId: string): Promise<void> {
  const city = PAKISTAN_CITIES.find((c) => c.id === cityId) || PAKISTAN_CITIES[0];
  if (!city) return;
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,apparent_temperature,relative_humidity_2m,pressure_msl,wind_speed_10m,uv_index,cloud_cover,weather_code&timezone=auto&forecast_days=1`;
    const res = await fetch(url, {signal: AbortSignal.timeout(7000)});
    if (!res.ok) return;
    const data = await res.json();
    const cur = data?.current;
    if (cur) {
      localStorage.setItem(
        `${WEATHER_CACHE_KEY}_${city.id}`,
        JSON.stringify({
          tempC: Math.round(cur.temperature_2m ?? 24),
          apparentC: Math.round(cur.apparent_temperature ?? cur.temperature_2m ?? 24),
          humidity: Math.round(cur.relative_humidity_2m ?? 42),
          pressureHpa: Math.round(cur.pressure_msl ?? 1013),
          windKmh: Math.round(cur.wind_speed_10m ?? 10),
          uvIndex: Number((cur.uv_index ?? 3).toFixed(1)),
          cloudCover: Math.round(cur.cloud_cover ?? 15),
          conditionUr: getWeatherDescriptionUr(Number(cur.weather_code ?? 0)),
          updatedAt: Date.now(),
        }),
      );
    }
  } catch {
    // silent offline skip
  }
}

async function syncCurrencyRates(): Promise<void> {
  try {
    const res = await fetch('https://open.er-api.com/v6/latest/USD', {
      signal: AbortSignal.timeout(7000),
    });
    if (!res.ok) return;
    const data = (await res.json()) as {rates?: Record<string, number>};
    if (data?.rates?.PKR) {
      localStorage.setItem(
        CURRENCY_CACHE_KEY,
        JSON.stringify({
          rates: data.rates,
          updatedAt: Date.now(),
        }),
      );
    }
  } catch {
    // silent offline skip
  }
}

async function syncBtcRate(): Promise<void> {
  try {
    const res = await fetch('https://api.binance.com/api/v3/ticker/price?symbol=BTCUSDT', {
      signal: AbortSignal.timeout(7000),
    });
    if (!res.ok) return;
    const data = (await res.json()) as {price?: string};
    const btcUsd = Number(data?.price);
    if (Number.isFinite(btcUsd) && btcUsd > 0) {
      const existingRaw = localStorage.getItem(LIVE_RATES_CACHE_KEY);
      const existing = existingRaw ? (JSON.parse(existingRaw) as Record<string, unknown>) : {};
      localStorage.setItem(
        LIVE_RATES_CACHE_KEY,
        JSON.stringify({...existing, btcUsd, updatedAt: Date.now()}),
      );
    }
  } catch {
    // silent offline skip
  }
}

async function syncCoreIslamicBooks(): Promise<void> {
  try {
    // Pre-cache Surah Al-Fatiha, Al-Baqarah opening, Ya-Sin, Ar-Rahman & 3 Quls
    await Promise.allSettled([
      fetchSurahWithTranslations(1),
      fetchSurahWithTranslations(112),
      fetchSurahWithTranslations(113),
      fetchSurahWithTranslations(114),
    ]);
    // Pre-cache opening Hadith sections from core Sihah Sitta books
    await Promise.allSettled([
      fetchHadithSection('bukhari', 1),
      fetchHadithSection('muslim', 1),
    ]);
    // Pre-cache Surah Al-Fatiha Ayah 1 live Urdu tafsir books cleanly
    const ibnKathir = ALL_TAFSIRS.find((t) => t.id === 'ibnkathir');
    const bashir = ALL_TAFSIRS.find((t) => t.id === 'bashir');
    if (ibnKathir) await fetchLiveAyahTafsir(ibnKathir, 1, 1);
    if (bashir) await fetchLiveAyahTafsir(bashir, 1, 1);
  } catch {
    // silent offline skip
  }
}

export async function runSilentFullOfflineSync(activeCityId: string, force = false): Promise<void> {
  if (typeof navigator !== 'undefined' && !navigator.onLine) return;
  const meta = readSyncMeta();
  const elapsed = Date.now() - meta.lastFullSyncAt;
  if (!force && elapsed < 300_000) return;

  await Promise.allSettled([
    syncWeatherForCity(activeCityId),
    syncCurrencyRates(),
    syncBtcRate(),
    syncCoreIslamicBooks(),
  ]);
  writeSyncMeta(Date.now());
}

/**
 * Starts the global offline-first background updater:
 * - Runs on initial mount when online
 * - Automatically triggers whenever internet reconnects ('online' event)
 * - Refreshes silently every 1 hour (3,600,000 ms)
 */
export function startOfflineAutoSyncLoop(getActiveCityId: () => string): () => void {
  const trigger = (force = false) => {
    void runSilentFullOfflineSync(getActiveCityId(), force);
  };

  trigger(false);

  const onOnline = () => trigger(true);
  window.addEventListener('online', onOnline);

  const intervalId = window.setInterval(() => {
    trigger(true);
  }, SYNC_INTERVAL_MS);

  return () => {
    window.removeEventListener('online', onOnline);
    window.clearInterval(intervalId);
  };
}
