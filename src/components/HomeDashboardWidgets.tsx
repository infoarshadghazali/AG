import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {
  AlarmClock,
  ArrowLeftRight,
  Calculator,
  Cloud,
  Coins,
  Droplets,
  Eye,
  EyeOff,
  Gauge,
  Signal,
  Sun,
  Thermometer,
  Timer,
  Type,
  Wind,
} from 'lucide-react';
import {
  formatIslamicDateUr,
  getWeatherDescriptionUr,
  PAKISTAN_CITIES,
} from '../utils/prayerQibla';
import {CurrencyConverterGadget} from './gadgets/CurrencyConverterGadget';
import {LiveRatesGadget} from './gadgets/LiveRatesGadget';
import {
  BatteryHealthGadget,
  CalculatorGadget,
  CustomAlarm,
  CustomAlarmGadget,
  FontSettingsGadget,
  StopwatchTimerGadget,
} from './gadgets/UtilityToolsGadgets';

export type PrayerAlarmKey = 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';

type InlineToolId =
  | 'currency'
  | 'rates'
  | 'calc'
  | 'timer'
  | 'alarm'
  | 'font'
  | 'battery';

interface WeatherState {
  tempC: number;
  apparentC: number;
  humidity: number;
  pressureHpa: number;
  windKmh: number;
  uvIndex: number;
  cloudCover: number;
  conditionUr: string;
}

const WEATHER_CACHE_KEY = 'ag_home_weather_cache_v3';

const DEFAULT_WEATHER: WeatherState = {
  tempC: 20,
  apparentC: 20,
  humidity: 42,
  pressureHpa: 1013,
  windKmh: 10,
  uvIndex: 3,
  cloudCover: 15,
  conditionUr: 'روشن آسمان',
};

function readCachedWeather(cityId: string): WeatherState {
  try {
    const raw = localStorage.getItem(`${WEATHER_CACHE_KEY}_${cityId}`);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<WeatherState>;
      if (typeof parsed?.tempC === 'number' && typeof parsed?.humidity === 'number') {
        return {
          ...DEFAULT_WEATHER,
          ...parsed,
        };
      }
    }
  } catch {
    // ignore
  }
  return DEFAULT_WEATHER;
}

/** Mobile-style bare Battery SVG icon with the charge percentage rendered INSIDE the battery glyph */
const BatteryGlyphWithPct: React.FC<{
  level: number | null;
  charging: boolean | null;
}> = ({level, charging}) => {
  const pct = level !== null ? Math.max(0, Math.min(100, level)) : 100;
  const fillColor = charging ? '#FDE047' : pct <= 20 ? '#F87171' : '#6EE7B7';
  const fillWidth = Math.round((pct / 100) * 26);

  return (
    <svg
      width="34"
      height="18"
      viewBox="0 0 34 18"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      {/* Outer battery body */}
      <rect
        x="1"
        y="2"
        width="28"
        height="14"
        rx="2.5"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="rgba(0,0,0,0.35)"
      />
      {/* Battery tip */}
      <rect x="30" y="6" width="2.5" height="6" rx="1" fill="currentColor" />
      {/* Dynamic fill */}
      <rect
        x="2"
        y="3"
        width={fillWidth}
        height="12"
        rx="1.5"
        fill={fillColor}
        fillOpacity="0.45"
      />
      {/* Percentage number inside the battery glyph */}
      <text
        x="15"
        y="12.2"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="8.2"
        fontWeight="800"
        fontFamily="JetBrains Mono, ui-monospace, monospace"
      >
        {pct}
      </text>
    </svg>
  );
};

export interface HomeDashboardWidgetsProps {
  cityId: string;
  areaName: string;
  coordsOverride?: {lat: number; lon: number} | null;
  onCityChange: (id: string) => void;
  onAreaChange: (area: string) => void;
  sunriseText?: string;
  sunsetText?: string;
  battery: {level: number | null; charging: boolean | null; dischargingMin?: number | null};
  eyeComfortOn: boolean;
  onToggleEyeComfort: () => void;
  fontId: string;
  fontSizePx: number;
  isFontBold?: boolean;
  onChangeFont: (id: string) => void;
  onChangeSize: (px: number) => void;
  onToggleBold?: () => void;
  customAlarms: CustomAlarm[];
  onChangeCustomAlarms: (next: CustomAlarm[]) => void;
  onTestCustomAlarm: (label: string) => void;
  onDetectLocation?: () => void;
  prayerAlarms?: Record<PrayerAlarmKey, boolean>;
  onTogglePrayerAlarm?: (key: PrayerAlarmKey) => void;
  onTestPrayerAlarm?: () => void;
}

/**
 * Minimal Inline Green Box Dashboard:
 * - Zero modal popups; clicking the clock/date expands or shrinks in place.
 * - Zero open/close text labels.
 * - Bare icons only (no square/rounded boxes around icons).
 * - Top status bar: Eye & Font on left, Signal & Battery-with-%-inside on right (mobile style).
 * - Clicking any icon expands/collapses its panel inline inside the Green Box (single-active).
 */
export const HomeDashboardWidgets: React.FC<HomeDashboardWidgetsProps> = ({
  cityId,
  areaName,
  coordsOverride,
  onCityChange,
  onAreaChange,
  battery,
  eyeComfortOn,
  onToggleEyeComfort,
  fontId,
  fontSizePx,
  isFontBold = false,
  onChangeFont,
  onChangeSize,
  onToggleBold,
  customAlarms,
  onChangeCustomAlarms,
  onTestCustomAlarm,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showFullAtmosphere, setShowFullAtmosphere] = useState(false);
  const [now, setNow] = useState<Date>(() => new Date());
  const [weather, setWeather] = useState<WeatherState>(() => readCachedWeather(cityId));
  const [activeTool, setActiveTool] = useState<InlineToolId | null>(null);

  const city = useMemo(
    () => PAKISTAN_CITIES.find((c) => c.id === cityId) || PAKISTAN_CITIES[0],
    [cityId],
  );
  const activeArea = city.areas.includes(areaName) ? areaName : city.areas[0] || '';
  const activeLat = coordsOverride?.lat ?? city.lat;
  const activeLon = coordsOverride?.lon ?? city.lon;

  useEffect(() => {
    setWeather(readCachedWeather(cityId));
  }, [cityId]);

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const fetchWeather = useCallback(async () => {
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${activeLat}&longitude=${activeLon}&current=temperature_2m,apparent_temperature,relative_humidity_2m,pressure_msl,wind_speed_10m,uv_index,cloud_cover,weather_code&timezone=auto&forecast_days=1`;
      const res = await fetch(url, {signal: AbortSignal.timeout(8000)});
      if (!res.ok) return;
      const data = await res.json();
      const cur = data?.current;
      if (cur) {
        const next: WeatherState = {
          tempC: Math.round(cur.temperature_2m ?? 20),
          apparentC: Math.round(cur.apparent_temperature ?? cur.temperature_2m ?? 20),
          humidity: Math.round(cur.relative_humidity_2m ?? 42),
          pressureHpa: Math.round(cur.pressure_msl ?? 1013),
          windKmh: Math.round(cur.wind_speed_10m ?? 10),
          uvIndex: Number((cur.uv_index ?? 3).toFixed(1)),
          cloudCover: Math.round(cur.cloud_cover ?? 15),
          conditionUr: getWeatherDescriptionUr(Number(cur.weather_code ?? 0)) || 'روشن آسمان',
        };
        setWeather(next);
        try {
          localStorage.setItem(`${WEATHER_CACHE_KEY}_${cityId}`, JSON.stringify(next));
        } catch {
          // quota
        }
      }
    } catch {
      // silent cached fallback
    }
  }, [activeLat, activeLon, cityId]);

  useEffect(() => {
    void fetchWeather();
    const timer = window.setInterval(() => {
      void fetchWeather();
    }, 600_000);
    return () => window.clearInterval(timer);
  }, [fetchWeather]);

  const toggleTool = (id: InlineToolId) => {
    setActiveTool((prev) => (prev === id ? null : id));
  };

  const toggleBox = () => {
    setIsExpanded((prev) => {
      if (prev) {
        setActiveTool(null);
        setShowFullAtmosphere(false);
      }
      return !prev;
    });
  };

  const timeText = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });

  const englishDate = useMemo(() => {
    try {
      return new Intl.DateTimeFormat('en-GB', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }).format(now);
    } catch {
      return now.toDateString();
    }
  }, [now]);

  const islamicDate = useMemo(() => formatIslamicDateUr(now), [now]);
  const activeCustomAlarmsCount = customAlarms.filter((a) => a.enabled).length;

  const bottomTools: Array<{
    id: InlineToolId;
    titleUr: string;
    icon: React.ComponentType<{className?: string}>;
    badge?: string;
  }> = [
    {id: 'currency', titleUr: 'کرنسی کنورٹر', icon: ArrowLeftRight},
    {id: 'rates', titleUr: 'ڈالر، کروڈ آئل، گولڈ ریٹس', icon: Coins},
    {
      id: 'alarm',
      titleUr: 'ذاتی الارم',
      icon: AlarmClock,
      badge: activeCustomAlarmsCount > 0 ? String(activeCustomAlarmsCount) : undefined,
    },
    {id: 'timer', titleUr: 'ٹائمر', icon: Timer},
    {id: 'calc', titleUr: 'کیلکولیٹر', icon: Calculator},
  ];

  return (
    <section
      className="rounded-3xl bg-gradient-to-b from-[#174A3E] via-[#184F42] to-[#123B32] text-white shadow-lg border border-white/10 p-4 sm:p-5 text-center space-y-2.5 transition-all"
    >
      {/* Mobile-Style Top Status Bar (Bare icons only, NO boxes around icons):
          dir="ltr" ensures Eye/Font sit strictly on Top-Left and Signal/Battery on Top-Right */}
      {isExpanded && (
        <div dir="ltr" className="flex items-center justify-between px-1 pb-1.5">
          {/* Top-Left: Eye Protection & Font (bare icons) */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onToggleEyeComfort}
              aria-label="آئی کمفرٹ"
              className={`p-1 transition-opacity hover:opacity-100 active:scale-90 ${
                eyeComfortOn ? 'text-[#FDE047] opacity-100' : 'text-[#A7F3D0] opacity-85'
              }`}
            >
              {eyeComfortOn ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
            </button>

            <button
              type="button"
              onClick={() => toggleTool('font')}
              aria-label="اردو فونٹس"
              className={`p-1 transition-opacity hover:opacity-100 active:scale-90 ${
                activeTool === 'font' ? 'text-[#FDE047] opacity-100' : 'text-[#A7F3D0] opacity-85'
              }`}
            >
              <Type className="w-5 h-5" />
            </button>
          </div>

          {/* Top-Right: Signal & Battery glyph with percentage inside (bare icons) */}
          <div className="flex items-center gap-3">
            <span aria-label="سگنلز" className="text-[#6EE7B7] opacity-90">
              <Signal className="w-4 h-4" />
            </span>

            <button
              type="button"
              onClick={() => toggleTool('battery')}
              aria-label={`بیٹری ${battery.level ?? 100}%`}
              className={`p-0.5 flex items-center transition-opacity hover:opacity-100 active:scale-90 ${
                activeTool === 'battery' ? 'text-[#FDE047]' : 'text-white/95'
              }`}
            >
              <BatteryGlyphWithPct level={battery.level} charging={battery.charging} />
            </button>
          </div>
        </div>
      )}

      {/* Clickable Clock & Date Header (zero helper text) */}
      <div
        role="button"
        tabIndex={0}
        aria-expanded={isExpanded}
        aria-label="گرین باکس"
        onClick={toggleBox}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleBox();
          }
        }}
        className="cursor-pointer space-y-1 outline-none select-none py-1"
      >
        <div
          dir="ltr"
          className="text-3xl sm:text-4xl font-black font-mono tracking-tight tabular-nums leading-none text-white"
        >
          {timeText}
        </div>
        <div dir="ltr" className="text-xs sm:text-sm font-semibold text-[#CBEFE2]">
          {englishDate}
        </div>
        <div className="text-xs sm:text-sm font-extrabold text-[#FDE68A]">
          {islamicDate}
        </div>
      </div>

      {/* Inline Expanded Content */}
      {isExpanded && (
        <div className="pt-2.5 border-t border-white/15 space-y-3 text-right">
          {/* Coordinates between Date & Weather */}
          <div className="flex justify-center">
            <span
              dir="ltr"
              className="text-[11px] font-mono font-bold text-[#A7F3D0] tabular-nums"
            >
              {activeLat.toFixed(4)}° N, {activeLon.toFixed(4)}° E
            </span>
          </div>

          {/* 2 Weather Badges: Temperature & Sky Condition (click expands/shrinks full weather inline) */}
          <button
            type="button"
            onClick={() => setShowFullAtmosphere((prev) => !prev)}
            aria-expanded={showFullAtmosphere}
            className="w-full grid grid-cols-2 gap-2.5 text-center cursor-pointer"
          >
            <div className="rounded-2xl bg-white/10 p-2.5">
              <div className="text-[10px] font-bold text-[#A7F3D0]">درجہ حرارت</div>
              <div className="text-xl sm:text-2xl font-black font-mono tabular-nums text-white mt-0.5" dir="ltr">
                {weather.tempC}°C
              </div>
            </div>

            <div className="rounded-2xl bg-white/10 p-2.5">
              <div className="text-[10px] font-bold text-[#A7F3D0]">کیفیتِ آسمان</div>
              <div className="text-sm sm:text-base font-extrabold text-[#FDE68A] mt-0.5 truncate">
                {weather.conditionUr || 'روشن آسمان'}
              </div>
            </div>
          </button>

          {/* Inline Full Weather Details */}
          {showFullAtmosphere && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-center pt-1">
              <div className="rounded-xl bg-black/20 p-2 space-y-0.5">
                <Gauge className="w-4 h-4 text-[#A7F3D0] mx-auto" />
                <div className="text-[9px] text-[#CBEFE2] font-bold">ہوا کا دباؤ</div>
                <div dir="ltr" className="text-xs font-black font-mono text-white">
                  {weather.pressureHpa} hPa
                </div>
              </div>

              <div className="rounded-xl bg-black/20 p-2 space-y-0.5">
                <Droplets className="w-4 h-4 text-[#7DD3FC] mx-auto" />
                <div className="text-[9px] text-[#CBEFE2] font-bold">نمی</div>
                <div dir="ltr" className="text-xs font-black font-mono text-white">
                  {weather.humidity}%
                </div>
              </div>

              <div className="rounded-xl bg-black/20 p-2 space-y-0.5">
                <Wind className="w-4 h-4 text-[#7DD3FC] mx-auto" />
                <div className="text-[9px] text-[#CBEFE2] font-bold">ہوا کی رفتار</div>
                <div dir="ltr" className="text-xs font-black font-mono text-white">
                  {weather.windKmh} km/h
                </div>
              </div>

              <div className="rounded-xl bg-black/20 p-2 space-y-0.5">
                <Sun className="w-4 h-4 text-[#FDBA74] mx-auto" />
                <div className="text-[9px] text-[#CBEFE2] font-bold">UV انڈیکس</div>
                <div dir="ltr" className="text-xs font-black font-mono text-white">
                  {weather.uvIndex}
                </div>
              </div>

              <div className="rounded-xl bg-black/20 p-2 space-y-0.5">
                <Cloud className="w-4 h-4 text-white/80 mx-auto" />
                <div className="text-[9px] text-[#CBEFE2] font-bold">بادل</div>
                <div dir="ltr" className="text-xs font-black font-mono text-white">
                  {weather.cloudCover}%
                </div>
              </div>

              <div className="rounded-xl bg-black/20 p-2 space-y-0.5">
                <Thermometer className="w-4 h-4 text-[#FDE047] mx-auto" />
                <div className="text-[9px] text-[#CBEFE2] font-bold">محسوس</div>
                <div dir="ltr" className="text-xs font-black font-mono text-white">
                  {weather.apparentC}°C
                </div>
              </div>
            </div>
          )}

          {/* City & Area Centered Selector */}
          <div className="grid grid-cols-2 gap-2 w-full max-w-sm mx-auto pt-1">
            <select
              aria-label="شہر منتخب کریں"
              value={cityId}
              onChange={(e) => onCityChange(e.target.value)}
              className="w-full min-h-[38px] px-2.5 rounded-xl bg-white/12 text-white text-xs font-bold text-center focus:outline-none focus:ring-2 focus:ring-[#A7E3CE]"
            >
              {PAKISTAN_CITIES.map((c) => (
                <option key={c.id} value={c.id} className="text-[#18332C] bg-white">
                  {c.nameUr}
                </option>
              ))}
            </select>

            <select
              aria-label="علاقہ منتخب کریں"
              value={activeArea}
              onChange={(e) => onAreaChange(e.target.value)}
              className="w-full min-h-[38px] px-2.5 rounded-xl bg-white/12 text-white text-xs font-bold text-center focus:outline-none focus:ring-2 focus:ring-[#A7E3CE]"
            >
              {city.areas.map((a) => (
                <option key={a} value={a} className="text-[#18332C] bg-white">
                  {a}
                </option>
              ))}
            </select>
          </div>

          {/* Bottom Bar: BARE icons only (no boxes around them!) */}
          <div className="flex items-center justify-around pt-2.5 border-t border-white/12">
            {bottomTools.map((tool) => {
              const Icon = tool.icon;
              const isActive = activeTool === tool.id;
              return (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => toggleTool(tool.id)}
                  title={tool.titleUr}
                  aria-label={tool.titleUr}
                  aria-expanded={isActive}
                  className={`relative p-1.5 transition-all active:scale-90 ${
                    isActive ? 'text-[#FDE047] scale-110' : 'text-[#A7F3D0] hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {tool.badge && (
                    <span className="absolute -top-0.5 -right-1 px-1 rounded-full bg-amber-400 text-[#172824] text-[8px] font-black font-mono leading-tight">
                      {tool.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Inline Active Tool Panel (expands directly inside the Green Box, NO modal popup!) */}
          {activeTool && (
            <div className="rounded-2xl bg-black/25 p-3.5 text-right border border-white/10">
              {activeTool === 'currency' && <CurrencyConverterGadget dark />}
              {activeTool === 'rates' && <LiveRatesGadget />}
              {activeTool === 'calc' && <CalculatorGadget />}
              {activeTool === 'timer' && <StopwatchTimerGadget />}
              {activeTool === 'alarm' && (
                <CustomAlarmGadget
                  alarms={customAlarms}
                  onChange={onChangeCustomAlarms}
                  onTestRing={onTestCustomAlarm}
                />
              )}
              {activeTool === 'font' && (
                <FontSettingsGadget
                  fontId={fontId}
                  fontSizePx={fontSizePx}
                  isBold={isFontBold}
                  onChangeFont={onChangeFont}
                  onChangeSize={onChangeSize}
                  onToggleBold={onToggleBold}
                />
              )}
              {activeTool === 'battery' && (
                <BatteryHealthGadget
                  level={battery.level}
                  charging={battery.charging}
                  dischargingMin={battery.dischargingMin}
                />
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
};
