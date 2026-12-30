import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {
  Cloud,
  CloudRain,
  Compass,
  Droplets,
  Eye,
  Gauge,
  MapPin,
  RefreshCw,
  Sun,
  Sunrise,
  Sunset,
  Thermometer,
  Wind,
} from 'lucide-react';
import {PAKISTAN_CITIES} from '../data/pakistanLocations';
import {getWeatherDescriptionUr} from '../utils/prayerQibla';

interface HourlySlot {
  timeLabel: string;
  tempC: number;
  precipProb: number;
  windKmh: number;
  humidity: number;
  conditionUr: string;
}

interface DailySlot {
  dateLabel: string;
  tempMax: number;
  tempMin: number;
  precipProb: number;
  windMax: number;
  sunrise: string;
  sunset: string;
  conditionUr: string;
}

interface AirQualityState {
  aqi: number | null;
  pm25: number | null;
  pm10: number | null;
  labelUr: string;
}

interface FullWeatherState {
  updatedAt: string;
  tempC: number;
  apparentC: number;
  humidity: number;
  dewPointC: number;
  pressureHpa: number;
  windKmh: number;
  windGustKmh: number;
  windDirDeg: number;
  uvIndex: number;
  cloudCover: number;
  visibilityKm: number;
  precipitationMm: number;
  conditionUr: string;
  sunrise: string;
  sunset: string;
  hourly: HourlySlot[];
  daily: DailySlot[];
  airQuality: AirQualityState;
}

interface WeatherForecastPageProps {
  cityId: string;
  areaName: string;
  coordsOverride?: {lat: number; lon: number} | null;
  sunriseText?: string;
  sunsetText?: string;
  onCityChange: (id: string) => void;
  onAreaChange: (area: string) => void;
  onDetectLocation?: () => void;
}

const CACHE_KEY = 'ag_full_weather_v1';

function getWindDirectionUr(deg: number): string {
  const dirs = ['شمال', 'شمال مشرق', 'مشرق', 'جنوب مشرق', 'جنوب', 'جنوب مغرب', 'مغرب', 'شمال مغرب'];
  return dirs[Math.round(((deg % 360) + 360) % 360 / 45) % 8];
}

function getAqiLabelUr(aqi: number | null): string {
  if (aqi === null) return 'دستیاب نہیں';
  if (aqi <= 50) return 'بہترین / صاف ہوا';
  if (aqi <= 100) return 'درمیانہ';
  if (aqi <= 150) return 'حساس افراد کے لیے غیر موزوں';
  if (aqi <= 200) return 'غیر صحت بخش';
  return 'نہایت آلودہ / خطرناک';
}

function formatClock(iso: string): string {
  if (!iso) return '--:--';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso.slice(11, 16) || iso;
  return d.toLocaleTimeString('en-US', {hour: 'numeric', minute: '2-digit', hour12: true});
}

function formatDayUr(iso: string, index: number): string {
  if (index === 0) return 'آج';
  if (index === 1) return 'کل';
  const d = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  const days = ['اتوار', 'پیر', 'منگل', 'بدھ', 'جمعرات', 'جمعہ', 'ہفتہ'];
  return `${days[d.getDay()]} (${d.getDate()}/${d.getMonth() + 1})`;
}

function buildFallbackWeather(sunrise = '06:30 AM', sunset = '05:45 PM'): FullWeatherState {
  const now = new Date();
  const hourly: HourlySlot[] = Array.from({length: 24}, (_, i) => {
    const dt = new Date(now.getTime() + i * 3600_000);
    return {
      timeLabel: dt.toLocaleTimeString('en-US', {hour: 'numeric', hour12: true}),
      tempC: Math.round(20 + Math.sin(((dt.getHours() - 9) / 24) * Math.PI * 2) * 5),
      precipProb: i % 6 === 0 ? 15 : 5,
      windKmh: 9 + (i % 5),
      humidity: 42 + (i % 15),
      conditionUr: dt.getHours() >= 6 && dt.getHours() <= 18 ? 'روشن آسمان' : 'صاف رات',
    };
  });
  const daily: DailySlot[] = Array.from({length: 7}, (_, i) => {
    const dt = new Date(now.getTime() + i * 86_400_000);
    const iso = dt.toISOString().slice(0, 10);
    return {
      dateLabel: formatDayUr(iso, i),
      tempMax: 25 + (i % 4),
      tempMin: 13 + (i % 3),
      precipProb: i === 3 ? 25 : 10,
      windMax: 14 + (i % 6),
      sunrise,
      sunset,
      conditionUr: i === 3 ? 'جزوی ابر آلود' : 'صاف و خوشگوار',
    };
  });
  return {
    updatedAt: 'محفوظ شدہ / آف لائن اندازہ',
    tempC: 22,
    apparentC: 22,
    humidity: 44,
    dewPointC: 9,
    pressureHpa: 1014,
    windKmh: 11,
    windGustKmh: 18,
    windDirDeg: 240,
    uvIndex: 4.5,
    cloudCover: 18,
    visibilityKm: 10,
    precipitationMm: 0,
    conditionUr: 'روشن آسمان',
    sunrise,
    sunset,
    hourly,
    daily,
    airQuality: {aqi: null, pm25: null, pm10: null, labelUr: 'انٹرنیٹ پر تازہ AQI'},
  };
}

function readCached(cityId: string, sr?: string, ss?: string): FullWeatherState {
  try {
    const raw = localStorage.getItem(`${CACHE_KEY}_${cityId}`);
    if (raw) {
      const parsed = JSON.parse(raw) as FullWeatherState;
      if (parsed && Array.isArray(parsed.hourly) && Array.isArray(parsed.daily)) {
        return parsed;
      }
    }
  } catch {
    // ignore
  }
  return buildFallbackWeather(sr, ss);
}

export const WeatherForecastPage: React.FC<WeatherForecastPageProps> = ({
  cityId,
  areaName,
  coordsOverride,
  sunriseText,
  sunsetText,
  onCityChange,
  onAreaChange,
  onDetectLocation,
}) => {
  const city = useMemo(
    () => PAKISTAN_CITIES.find((c) => c.id === cityId) || PAKISTAN_CITIES[0],
    [cityId],
  );
  const activeArea = city.areas.includes(areaName) ? areaName : city.areas[0] || '';
  const activeLat = coordsOverride?.lat ?? city.lat;
  const activeLon = coordsOverride?.lon ?? city.lon;

  const [weather, setWeather] = useState<FullWeatherState>(() =>
    readCached(cityId, sunriseText, sunsetText),
  );
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setWeather(readCached(cityId, sunriseText, sunsetText));
  }, [cityId, sunriseText, sunsetText]);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const weatherUrl =
        `https://api.open-meteo.com/v1/forecast?latitude=${activeLat}&longitude=${activeLon}` +
        `&current=temperature_2m,apparent_temperature,relative_humidity_2m,dew_point_2m,pressure_msl,wind_speed_10m,wind_gusts_10m,wind_direction_10m,uv_index,cloud_cover,visibility,precipitation,weather_code` +
        `&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,wind_speed_10m,weather_code` +
        `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max,sunrise,sunset` +
        `&timezone=auto&forecast_days=7`;
      const aqiUrl =
        `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${activeLat}&longitude=${activeLon}` +
        `&current=us_aqi,pm2_5,pm10&timezone=auto`;

      const [wRes, aRes] = await Promise.allSettled([
        fetch(weatherUrl, {signal: AbortSignal.timeout(9000)}),
        fetch(aqiUrl, {signal: AbortSignal.timeout(7000)}),
      ]);

      let airQuality: AirQualityState = weather.airQuality;
      if (aRes.status === 'fulfilled' && aRes.value.ok) {
        const aJson = await aRes.value.json();
        const ac = aJson?.current;
        if (ac) {
          const aqiVal = typeof ac.us_aqi === 'number' ? Math.round(ac.us_aqi) : null;
          airQuality = {
            aqi: aqiVal,
            pm25: typeof ac.pm2_5 === 'number' ? Number(ac.pm2_5.toFixed(1)) : null,
            pm10: typeof ac.pm10 === 'number' ? Number(ac.pm10.toFixed(1)) : null,
            labelUr: getAqiLabelUr(aqiVal),
          };
        }
      }

      if (wRes.status === 'fulfilled' && wRes.value.ok) {
        const data = await wRes.value.json();
        const cur = data?.current;
        const hr = data?.hourly;
        const dy = data?.daily;
        if (cur && hr && dy) {
          const nowMs = Date.now();
          let startIdx = 0;
          if (Array.isArray(hr.time)) {
            const idx = hr.time.findIndex((t: string) => new Date(t).getTime() >= nowMs - 3600_000);
            if (idx >= 0) startIdx = idx;
          }
          const hourly: HourlySlot[] = (hr.time || [])
            .slice(startIdx, startIdx + 24)
            .map((t: string, k: number) => {
              const i = startIdx + k;
              return {
                timeLabel: formatClock(t),
                tempC: Math.round(hr.temperature_2m?.[i] ?? 20),
                precipProb: Math.round(hr.precipitation_probability?.[i] ?? 0),
                windKmh: Math.round(hr.wind_speed_10m?.[i] ?? 0),
                humidity: Math.round(hr.relative_humidity_2m?.[i] ?? 0),
                conditionUr: getWeatherDescriptionUr(Number(hr.weather_code?.[i] ?? 0)),
              };
            });

          const daily: DailySlot[] = (dy.time || []).slice(0, 7).map((d: string, i: number) => ({
            dateLabel: formatDayUr(d, i),
            tempMax: Math.round(dy.temperature_2m_max?.[i] ?? 25),
            tempMin: Math.round(dy.temperature_2m_min?.[i] ?? 14),
            precipProb: Math.round(dy.precipitation_probability_max?.[i] ?? 0),
            windMax: Math.round(dy.wind_speed_10m_max?.[i] ?? 0),
            sunrise: formatClock(dy.sunrise?.[i] || ''),
            sunset: formatClock(dy.sunset?.[i] || ''),
            conditionUr: getWeatherDescriptionUr(Number(dy.weather_code?.[i] ?? 0)),
          }));

          const next: FullWeatherState = {
            updatedAt: new Date().toLocaleTimeString('en-US', {
              hour: 'numeric',
              minute: '2-digit',
              hour12: true,
            }),
            tempC: Math.round(cur.temperature_2m ?? 20),
            apparentC: Math.round(cur.apparent_temperature ?? cur.temperature_2m ?? 20),
            humidity: Math.round(cur.relative_humidity_2m ?? 42),
            dewPointC: Math.round(cur.dew_point_2m ?? 10),
            pressureHpa: Math.round(cur.pressure_msl ?? 1013),
            windKmh: Math.round(cur.wind_speed_10m ?? 10),
            windGustKmh: Math.round(cur.wind_gusts_10m ?? cur.wind_speed_10m ?? 12),
            windDirDeg: Math.round(cur.wind_direction_10m ?? 0),
            uvIndex: Number((cur.uv_index ?? 0).toFixed(1)),
            cloudCover: Math.round(cur.cloud_cover ?? 0),
            visibilityKm: Number(((cur.visibility ?? 10000) / 1000).toFixed(1)),
            precipitationMm: Number((cur.precipitation ?? 0).toFixed(1)),
            conditionUr: getWeatherDescriptionUr(Number(cur.weather_code ?? 0)),
            sunrise: daily[0]?.sunrise || sunriseText || '06:30 AM',
            sunset: daily[0]?.sunset || sunsetText || '05:45 PM',
            hourly,
            daily,
            airQuality,
          };
          setWeather(next);
          try {
            localStorage.setItem(`${CACHE_KEY}_${cityId}`, JSON.stringify(next));
          } catch {
            // quota
          }
        }
      }
    } catch {
      // keep cached fallback
    } finally {
      setLoading(false);
    }
  }, [activeLat, activeLon, cityId, sunriseText, sunsetText]);

  useEffect(() => {
    void fetchAll();
  }, [fetchAll]);

  return (
    <div className="max-w-3xl mx-auto px-3 sm:px-4 pt-3 pb-24 space-y-4 text-right">
      {/* Main Hero Weather Card */}
      <section className="rounded-3xl bg-gradient-to-l from-[#0F382F] via-[#174E42] to-[#1B5548] text-white p-5 shadow-md space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="text-[11px] font-bold text-[#A7F3D0] flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              <span>{city.nameUr}{activeArea ? ` · ${activeArea}` : ''}</span>
            </div>
            <div className="flex items-end gap-3 mt-1">
              <span dir="ltr" className="text-5xl font-black font-mono tabular-nums leading-none">
                {weather.tempC}°C
              </span>
              <div className="pb-1">
                <div className="text-sm font-black text-[#FDE047]">{weather.conditionUr}</div>
                <div className="text-[11px] text-[#CBEFE2] font-bold">
                  محسوس شدہ درجہ حرارت: <span dir="ltr" className="inline-block font-mono">{weather.apparentC}°C</span>
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => void fetchAll()}
            disabled={loading}
            className="px-3 py-2 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-[11px] font-black inline-flex items-center gap-1.5"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>تازہ کریں</span>
          </button>
        </div>

        {/* Location Selectors */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <select
            value={cityId}
            onChange={(e) => onCityChange(e.target.value)}
            aria-label="شہر منتخب کریں"
            className="min-h-[38px] px-3 rounded-xl bg-white/15 border border-white/25 text-white text-xs font-bold outline-none"
          >
            {PAKISTAN_CITIES.map((c) => (
              <option key={c.id} value={c.id} className="text-[#123D33]">
                {c.nameUr}
              </option>
            ))}
          </select>
          <select
            value={activeArea}
            onChange={(e) => onAreaChange(e.target.value)}
            aria-label="علاقہ منتخب کریں"
            className="min-h-[38px] px-3 rounded-xl bg-white/15 border border-white/25 text-white text-xs font-bold outline-none"
          >
            {city.areas.map((a) => (
              <option key={a} value={a} className="text-[#123D33]">
                {a}
              </option>
            ))}
          </select>
          {onDetectLocation && (
            <button
              type="button"
              onClick={onDetectLocation}
              className="min-h-[38px] px-3 rounded-xl bg-[#FDE047] text-[#123D33] text-xs font-black flex items-center justify-center gap-1.5"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>موجودہ لوکیشن</span>
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-bold text-[#CBEFE2] border-t border-white/15 pt-2.5">
          <span>آخری اپ ڈیٹ: {weather.updatedAt}</span>
          <span dir="ltr" className="font-mono">
            {activeLat.toFixed(3)}, {activeLon.toFixed(3)}
          </span>
        </div>
      </section>

      {/* Complete Atmospheric Parameters Grid */}
      <section className="rounded-3xl bg-white border border-[#DCE6E1] p-4 shadow-xs space-y-3">
        <h3 className="text-sm font-black text-[#123D33]">مکمل موسمی و فضائی پیرامیٹرز</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {[
            {icon: Droplets, label: 'نمی (Humidity)', value: `${weather.humidity}%`, ltr: true},
            {icon: Wind, label: 'ہوا کی رفتار', value: `${weather.windKmh} km/h (${getWindDirectionUr(weather.windDirDeg)})`, ltr: false},
            {icon: Wind, label: 'ہوا کے جھکڑ', value: `${weather.windGustKmh} km/h`, ltr: true},
            {icon: Gauge, label: 'فضائی دباؤ', value: `${weather.pressureHpa} hPa`, ltr: true},
            {icon: Thermometer, label: 'نقطۂ شبنم (Dew Point)', value: `${weather.dewPointC}°C`, ltr: true},
            {icon: Sun, label: 'UV انڈیکس', value: `${weather.uvIndex}`, ltr: true},
            {icon: Cloud, label: 'بادلوں کی مقدار', value: `${weather.cloudCover}%`, ltr: true},
            {icon: Eye, label: 'حدِ نگاہ (Visibility)', value: `${weather.visibilityKm} km`, ltr: true},
            {icon: CloudRain, label: 'موجودہ بارش', value: `${weather.precipitationMm} mm`, ltr: true},
            {icon: Sunrise, label: 'طلوعِ آفتاب', value: weather.sunrise, ltr: true},
            {icon: Sunset, label: 'غروبِ آفتاب', value: weather.sunset, ltr: true},
            {
              icon: Gauge,
              label: 'معیارِ ہوا (AQI)',
              value:
                weather.airQuality.aqi !== null
                  ? `${weather.airQuality.aqi} (${weather.airQuality.labelUr})`
                  : weather.airQuality.labelUr,
              ltr: false,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="rounded-2xl bg-[#F4FAF7] border border-[#DCECE4] p-2.5 space-y-1"
              >
                <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#52635D]">
                  <Icon className="w-3.5 h-3.5 text-[#1B5548] shrink-0" />
                  <span className="truncate">{item.label}</span>
                </div>
                <div
                  dir={item.ltr ? 'ltr' : undefined}
                  className={`text-xs sm:text-sm font-black text-[#123D33] tabular-nums ${item.ltr ? 'text-right font-mono' : ''}`}
                >
                  {item.value}
                </div>
              </div>
            );
          })}
        </div>
        {(weather.airQuality.pm25 !== null || weather.airQuality.pm10 !== null) && (
          <div className="rounded-xl bg-[#EEF7FF] border border-[#BFDBFE] px-3 py-2 text-[11px] font-bold text-[#1E3A8A] flex flex-wrap gap-4">
            <span>PM2.5: {weather.airQuality.pm25 ?? '--'} µg/m³</span>
            <span>PM10: {weather.airQuality.pm10 ?? '--'} µg/m³</span>
            <span>کیفیت: {weather.airQuality.labelUr}</span>
          </div>
        )}
      </section>

      {/* Next 24 Hours Hourly Forecast */}
      <section className="rounded-3xl bg-white border border-[#DCE6E1] p-4 shadow-xs space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-black text-[#123D33]">اگلے 24 گھنٹوں کا موسمی حال</h3>
          <span className="text-[10px] font-bold text-[#52635D]">بائیں دائیں اسکرول کریں</span>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {weather.hourly.map((h, i) => (
            <div
              key={i}
              className="shrink-0 w-24 rounded-2xl bg-[#F5FAF8] border border-[#DCE6E1] p-2.5 text-center space-y-1"
            >
              <div dir="ltr" className="text-[10px] font-black text-[#52635D] tabular-nums">
                {h.timeLabel}
              </div>
              <div dir="ltr" className="text-base font-black text-[#123D33] font-mono tabular-nums">
                {h.tempC}°
              </div>
              <div className="text-[10px] font-bold text-[#1B5548] truncate">{h.conditionUr}</div>
              <div className="text-[9px] font-bold text-[#1D4ED8]">بارش: {h.precipProb}%</div>
              <div className="text-[9px] font-bold text-[#52635D]">ہوا: {h.windKmh}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Next 7 Days Daily Forecast */}
      <section className="rounded-3xl bg-white border border-[#DCE6E1] p-4 shadow-xs space-y-3">
        <h3 className="text-sm font-black text-[#123D33]">اگلے 7 دنوں کی موسمی پیش گوئی</h3>
        <div className="space-y-2">
          {weather.daily.map((d, i) => (
            <div
              key={i}
              className="rounded-2xl bg-[#F7FBF9] border border-[#E0ECE6] px-3 py-2.5 flex flex-wrap items-center justify-between gap-2"
            >
              <div className="min-w-[110px]">
                <div className="text-xs font-black text-[#123D33]">{d.dateLabel}</div>
                <div className="text-[10px] font-bold text-[#1B5548]">{d.conditionUr}</div>
              </div>
              <div className="flex items-center gap-3 text-[11px] font-bold text-[#52635D]">
                <span className="text-[#1D4ED8]">بارش {d.precipProb}%</span>
                <span>ہوا {d.windMax} km/h</span>
              </div>
              <div dir="ltr" className="text-xs font-black font-mono tabular-nums text-[#123D33]">
                {d.tempMax}° / <span className="text-[#5E736B]">{d.tempMin}°</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
