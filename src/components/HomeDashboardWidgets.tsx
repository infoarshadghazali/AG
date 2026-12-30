import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {
  AlarmClock,
  ArrowLeftRight,
  Battery,
  BatteryCharging,
  Calculator,
  ChevronDown,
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
  X,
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

type GadgetPopupId =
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
  onChangeFont: (id: string) => void;
  onChangeSize: (px: number) => void;
  customAlarms: CustomAlarm[];
  onChangeCustomAlarms: (next: CustomAlarm[]) => void;
  onTestCustomAlarm: (label: string) => void;
  onDetectLocation?: () => void;
  prayerAlarms?: Record<PrayerAlarmKey, boolean>;
  onTogglePrayerAlarm?: (key: PrayerAlarmKey) => void;
  onTestPrayerAlarm?: () => void;
}

/**
 * Green Box Dashboard on Page 1:
 * - Resting state (collapsed): Shows ONLY Time, English Date, and Islamic Date.
 * - Clicking it expands inline (in place) to show the full dashboard widgets, weather gadgets, and bottom tools. Clicking again collapses it.
 * - Battery icon shows exact battery percentage text next to it.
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
  onChangeFont,
  onChangeSize,
  customAlarms,
  onChangeCustomAlarms,
  onTestCustomAlarm,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showFullAtmosphere, setShowFullAtmosphere] = useState(false);
  const [now, setNow] = useState<Date>(() => new Date());
  const [weather, setWeather] = useState<WeatherState>(() => readCachedWeather(cityId));
  const [activePopup, setActivePopup] = useState<GadgetPopupId | null>(null);

  const city = useMemo(
    () => PAKISTAN_CITIES.find((c) => c.id === cityId) || PAKISTAN_CITIES[0],
    [cityId],
  );
  const activeArea = city.areas.includes(areaName) ? areaName : city.areas[0] || '';
  const activeLat = coordsOverride?.lat ?? city.lat;
  const activeLon = coordsOverride?.lon ?? city.lon;

  // Instant load from per-city cache when city switches
  useEffect(() => {
    setWeather(readCachedWeather(cityId));
  }, [cityId]);

  // Live clock tick every second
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
      // keep cached value silently
    }
  }, [activeLat, activeLon, cityId]);

  // Immediate silent update on mount + auto-refresh every 10 minutes (600,000 ms)
  useEffect(() => {
    void fetchWeather();
    const timer = window.setInterval(() => {
      void fetchWeather();
    }, 600_000);
    return () => window.clearInterval(timer);
  }, [fetchWeather]);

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

  const bottomGadgetIcons: Array<{
    id: GadgetPopupId;
    titleUr: string;
    icon: React.ComponentType<{className?: string}>;
    badge?: string;
  }> = [
    {id: 'currency', titleUr: 'کرنسی کنورٹر', icon: ArrowLeftRight},
    {id: 'rates', titleUr: 'گولڈ اور کرپٹو ریٹس', icon: Coins},
    {
      id: 'alarm',
      titleUr: 'ذاتی الارم و یاددہانی',
      icon: AlarmClock,
      badge: activeCustomAlarmsCount > 0 ? String(activeCustomAlarmsCount) : undefined,
    },
    {id: 'timer', titleUr: 'اسٹاپ واچ اور ٹائمر', icon: Timer},
    {id: 'calc', titleUr: 'کیلکولیٹر', icon: Calculator},
  ];

  const POPUP_TITLES: Record<GadgetPopupId, string> = {
    currency: 'کرنسی کنورٹر (روزانہ لائیو ریٹس)',
    rates: 'گولڈ، سلور اور کرپٹو ریٹس',
    calc: 'اسٹینڈرڈ کیلکولیٹر',
    timer: 'اسٹاپ واچ اور ٹائمر',
    alarm: 'ذاتی الارم و یاددہانی',
    font: 'اردو فونٹس اور سائز سیٹنگز',
    battery: 'بیٹری ہیلتھ و اسٹیٹس',
  };

  const activePopupTitle = activePopup ? POPUP_TITLES[activePopup] || '' : '';

  return (
    <>
      {/* Green Box Dashboard Card (Collapsible In-Place) */}
      <section
        className="rounded-3xl bg-gradient-to-b from-[#174A3E] via-[#184F42] to-[#123B32] text-white shadow-lg border border-white/10 p-5 sm:p-6 text-center space-y-3 transition-all"
      >
        {/* Clickable Header Area: Always visible (Time, Dates, and Expand/Collapse prompt) */}
        <div
          role="button"
          tabIndex={0}
          aria-label={isExpanded ? 'گرین باکس بند کریں' : 'گرین باکس کھولیں'}
          onClick={() => setIsExpanded((prev) => !prev)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setIsExpanded((prev) => !prev);
            }
          }}
          className="cursor-pointer space-y-1.5 outline-none select-none group"
        >
          {/* Time */}
          <div
            dir="ltr"
            className="text-3xl sm:text-4xl font-black font-mono tracking-tight tabular-nums leading-none text-white drop-shadow-xs"
          >
            {timeText}
          </div>
          {/* English Date */}
          <div dir="ltr" className="text-xs sm:text-sm font-semibold text-[#CBEFE2]">
            {englishDate}
          </div>
          {/* Islamic Hijri Date */}
          <div className="text-xs sm:text-sm font-extrabold text-[#FDE68A]">
            {islamicDate}
          </div>

          {/* Prompt Toggle Hint */}
          <div className="pt-1 flex items-center justify-center gap-1.5 text-[11px] font-bold text-[#A7F3D0] group-hover:text-[#FDE047] transition-colors">
            <span>{isExpanded ? 'گرین باکس سکیڑیں (بند کریں)' : 'مکمل تفصیلات اور گیجٹس کے لیے کلک کریں'}</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${
                isExpanded ? 'rotate-180' : ''
              }`}
            />
          </div>
        </div>

        {/* Expanded Content Section */}
        {isExpanded && (
          <div className="pt-3.5 border-t border-white/15 space-y-3.5 animate-in fade-in duration-200 text-right">
            {/* Top Bar: Icons with NO text labels (Eye, Font, Signal, Battery with % text) */}
            <div className="flex items-center justify-between pb-2.5 border-b border-white/12">
              <div className="flex items-center gap-2">
                {/* Eye Comfort Button */}
                <button
                  type="button"
                  onClick={onToggleEyeComfort}
                  title={eyeComfortOn ? 'آئی کمفرٹ موڈ آن ہے' : 'آئی کمفرٹ موڈ آف ہے'}
                  aria-label="آئی کمفرٹ موڈ"
                  className={`w-10 h-10 rounded-2xl border flex items-center justify-center transition-all ${
                    eyeComfortOn
                      ? 'bg-[#FDE047] text-[#172824] border-[#FDE047] shadow-xs'
                      : 'bg-white/10 hover:bg-white/20 text-[#A7F3D0] border-white/15'
                  }`}
                >
                  {eyeComfortOn ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                </button>

                {/* Font Button */}
                <button
                  type="button"
                  onClick={() => setActivePopup('font')}
                  title="اردو فونٹ اور سائز سیٹنگز"
                  aria-label="اردو فونٹس"
                  className="w-10 h-10 rounded-2xl bg-white/10 hover:bg-white/20 active:scale-95 border border-white/15 flex items-center justify-center text-[#A7F3D0] transition-all shadow-xs"
                >
                  <Type className="w-5 h-5" />
                </button>

                {/* Signal Icon */}
                <div
                  title="نیٹ ورک سگنلز: آن لائن"
                  className="w-10 h-10 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center text-[#6EE7B7]"
                >
                  <Signal className="w-5 h-5" />
                </div>

                {/* Battery Icon with Percentage Text */}
                <button
                  type="button"
                  onClick={() => setActivePopup('battery')}
                  title={`بیٹری: ${battery.level !== null ? `${battery.level}%` : '100%'}`}
                  aria-label="بیٹری اسٹیٹس"
                  className="px-3 h-10 rounded-2xl bg-white/10 hover:bg-white/20 active:scale-95 border border-white/15 flex items-center gap-1.5 text-white transition-all shadow-xs"
                >
                  {battery.charging ? (
                    <BatteryCharging className="w-5 h-5 text-[#FDE047]" />
                  ) : (
                    <Battery className="w-5 h-5 text-[#A7F3D0]" />
                  )}
                  <span dir="ltr" className="text-xs font-mono font-black tabular-nums text-white">
                    {battery.level !== null ? `${battery.level}%` : '100%'}
                  </span>
                </button>
              </div>

              {/* Collapse Button */}
              <button
                type="button"
                onClick={() => setIsExpanded(false)}
                title="سکیڑیں"
                aria-label="سکیڑیں"
                className="px-3 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white/90 flex items-center gap-1 transition-colors"
              >
                <span>بند کریں</span>
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Coordinates: Placed between Date and Temperature */}
            <div className="flex justify-center my-0.5">
              <div
                dir="ltr"
                className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-mono font-bold text-[#A7F3D0] tabular-nums inline-flex items-center gap-1.5 shadow-xs"
              >
                <span>{activeLat.toFixed(4)}° N, {activeLon.toFixed(4)}° E</span>
              </div>
            </div>

            {/* Weather 2 Gadgets: Temperature & Sky Condition */}
            <div className="grid grid-cols-2 gap-2.5">
              {/* Gadget 1: Temperature */}
              <div className="rounded-2xl bg-white/10 border border-white/15 p-2.5 sm:p-3 text-center shadow-xs">
                <div className="text-[10px] font-bold text-[#A7F3D0]">درجہ حرارت</div>
                <div className="text-xl sm:text-2xl font-black font-mono tabular-nums text-white mt-0.5" dir="ltr">
                  {weather.tempC}°C
                </div>
              </div>

              {/* Gadget 2: Sky Condition */}
              <div className="rounded-2xl bg-white/10 border border-white/15 p-2.5 sm:p-3 text-center shadow-xs">
                <div className="text-[10px] font-bold text-[#A7F3D0]">کیفیتِ آسمان</div>
                <div className="text-sm sm:text-base font-extrabold text-[#FDE68A] mt-0.5 truncate">
                  {weather.conditionUr || 'روشن آسمان'}
                </div>
              </div>
            </div>

            {/* Directly Below: "مکمل موسمی اور فضائی تفصیلات" Button */}
            <div>
              <button
                type="button"
                onClick={() => setShowFullAtmosphere((prev) => !prev)}
                className="w-full py-2.5 px-3 rounded-2xl bg-white/10 hover:bg-white/15 active:scale-[0.99] border border-white/20 text-xs font-black text-[#FDE047] flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
                aria-expanded={showFullAtmosphere}
              >
                <span>مکمل موسمی اور فضائی تفصیلات</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    showFullAtmosphere ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Collapsible Full Atmospheric Telemetry */}
              {showFullAtmosphere && (
                <div className="mt-2.5 p-3 rounded-2xl bg-black/25 border border-white/15 space-y-2.5 animate-in fade-in duration-150">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-center">
                    <div className="rounded-xl bg-white/10 border border-white/15 p-2 space-y-0.5">
                      <Gauge className="w-4 h-4 text-[#A7F3D0] mx-auto" />
                      <div className="text-[9px] text-[#CBEFE2] font-bold">ہوا کا دباؤ (Pressure)</div>
                      <div dir="ltr" className="text-xs font-black font-mono text-white">
                        {weather.pressureHpa} hPa
                      </div>
                    </div>

                    <div className="rounded-xl bg-white/10 border border-white/15 p-2 space-y-0.5">
                      <Droplets className="w-4 h-4 text-[#7DD3FC] mx-auto" />
                      <div className="text-[9px] text-[#CBEFE2] font-bold">ہوا میں نمی (Humidity)</div>
                      <div dir="ltr" className="text-xs font-black font-mono text-white">
                        {weather.humidity}%
                      </div>
                    </div>

                    <div className="rounded-xl bg-white/10 border border-white/15 p-2 space-y-0.5">
                      <Wind className="w-4 h-4 text-[#7DD3FC] mx-auto" />
                      <div className="text-[9px] text-[#CBEFE2] font-bold">ہوا کی رفتار (Wind)</div>
                      <div dir="ltr" className="text-xs font-black font-mono text-white">
                        {weather.windKmh} km/h
                      </div>
                    </div>

                    <div className="rounded-xl bg-white/10 border border-white/15 p-2 space-y-0.5">
                      <Sun className="w-4 h-4 text-[#FDBA74] mx-auto" />
                      <div className="text-[9px] text-[#CBEFE2] font-bold">UV انڈیکس</div>
                      <div dir="ltr" className="text-xs font-black font-mono text-white">
                        {weather.uvIndex}
                      </div>
                    </div>

                    <div className="rounded-xl bg-white/10 border border-white/15 p-2 space-y-0.5">
                      <Cloud className="w-4 h-4 text-white/80 mx-auto" />
                      <div className="text-[9px] text-[#CBEFE2] font-bold">بادلوں کا تناسب</div>
                      <div dir="ltr" className="text-xs font-black font-mono text-white">
                        {weather.cloudCover}%
                      </div>
                    </div>

                    <div className="rounded-xl bg-white/10 border border-white/15 p-2 space-y-0.5">
                      <Thermometer className="w-4 h-4 text-[#FDE047] mx-auto" />
                      <div className="text-[9px] text-[#CBEFE2] font-bold">محسوس درجہ حرارت</div>
                      <div dir="ltr" className="text-xs font-black font-mono text-white">
                        {weather.apparentC}°C
                      </div>
                    </div>
                  </div>

                  <div className="text-[11px] text-[#CBEFE2] text-center pt-1 border-t border-white/10">
                    Open-Meteo لائیو فضائی سینسرز سے ہر 10 منٹ بعد خودکار اپڈیٹ
                  </div>
                </div>
              )}
            </div>

            {/* Location Selector: City & Area centered (NO map pin icon) */}
            <div className="pt-2 border-t border-white/12">
              <div className="grid grid-cols-2 gap-2 w-full max-w-sm mx-auto">
                <select
                  aria-label="شہر منتخب کریں"
                  value={cityId}
                  onChange={(e) => onCityChange(e.target.value)}
                  className="w-full min-h-[38px] px-2.5 rounded-xl bg-white/12 border border-white/20 text-white text-xs font-bold text-center focus:outline-none focus:ring-2 focus:ring-[#A7E3CE]"
                >
                  {PAKISTAN_CITIES.map((c) => (
                    <option key={c.id} value={c.id} className="text-[#18332C] bg-white">
                      {c.nameUr} ({c.provinceUr})
                    </option>
                  ))}
                </select>

                <select
                  aria-label="علاقہ منتخب کریں"
                  value={activeArea}
                  onChange={(e) => onAreaChange(e.target.value)}
                  className="w-full min-h-[38px] px-2.5 rounded-xl bg-white/12 border border-white/20 text-white text-xs font-bold text-center focus:outline-none focus:ring-2 focus:ring-[#A7E3CE]"
                >
                  {city.areas.map((a) => (
                    <option key={a} value={a} className="text-[#18332C] bg-white">
                      {a}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Below Location: Remaining Bottom Icons (Currency, Gold, Personal Alarm, Timer, Calculator) */}
            <div className="pt-2.5 border-t border-white/12">
              <div className="flex items-center justify-center gap-2.5 sm:gap-3 flex-wrap">
                {bottomGadgetIcons.map((tool) => {
                  const Icon = tool.icon;
                  return (
                    <button
                      key={tool.id}
                      type="button"
                      onClick={() => setActivePopup(tool.id)}
                      title={tool.titleUr}
                      aria-label={tool.titleUr}
                      className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-white/10 hover:bg-white/20 active:scale-95 border border-white/15 flex items-center justify-center text-white transition-all shadow-xs relative"
                    >
                      <Icon className="w-5 h-5 text-[#A7F3D0]" />
                      {tool.badge && (
                        <span className="absolute -top-1 -right-1 px-1 rounded-full bg-amber-400 text-[#172824] text-[9px] font-black font-mono">
                          {tool.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Sub-modals for Gadgets (Currency, Rates, Calc, Timer, Alarm, Font, Battery) */}
      {activePopup && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePopupTitle}
          onClick={() => setActivePopup(null)}
          className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-xs flex items-center justify-center p-3"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-gradient-to-b from-[#174A3E] to-[#10352C] border border-white/20 text-white shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150"
          >
            {/* Modal Header */}
            <div className="px-4 py-3 bg-black/20 border-b border-white/15 flex items-center justify-between gap-2">
              <h3 className="text-sm font-black text-[#FDE047]">{activePopupTitle}</h3>
              <button
                type="button"
                aria-label="بند کریں"
                onClick={() => setActivePopup(null)}
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-4 max-h-[80dvh] overflow-y-auto">
              {activePopup === 'currency' && <CurrencyConverterGadget dark />}
              {activePopup === 'rates' && <LiveRatesGadget />}
              {activePopup === 'calc' && <CalculatorGadget />}
              {activePopup === 'timer' && <StopwatchTimerGadget />}
              {activePopup === 'alarm' && (
                <CustomAlarmGadget
                  alarms={customAlarms}
                  onChange={onChangeCustomAlarms}
                  onTestRing={onTestCustomAlarm}
                />
              )}
              {activePopup === 'font' && (
                <FontSettingsGadget
                  fontId={fontId}
                  fontSizePx={fontSizePx}
                  onChangeFont={onChangeFont}
                  onChangeSize={onChangeSize}
                />
              )}
              {activePopup === 'battery' && (
                <BatteryHealthGadget
                  level={battery.level}
                  charging={battery.charging}
                  dischargingMin={battery.dischargingMin}
                />
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
