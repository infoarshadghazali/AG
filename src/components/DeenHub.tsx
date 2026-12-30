import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {
  ArrowRight,
  Bell,
  BellOff,
  BookOpen,
  Coins,
  Compass,
  Moon,
  MoonStar,
  ScrollText,
  Sunrise,
} from 'lucide-react';
import {DREAM_INTERPRETATIONS} from '../data/dreamInterpretations';
import {ECLIPSES_50_YEARS} from '../data/eclipses50Years';
import {SIHAH_SITTA_BOOKS} from '../data/hadithData';
import {PakistanCity} from '../data/pakistanLocations';
import {QURAN_PARAS, QURAN_SURAHS} from '../data/quranData';
import {QURANIC_ROOTS, TAJWEED_RULES} from '../data/tajweedRootsData';
import {calculatePrayerSchedule, calculateQiblaBearing} from '../utils/prayerQibla';
import {PrayerAlarmKey} from './HomeDashboardWidgets';
import {DreamInterpretationHub} from './gadgets/DreamInterpretationHub';
import {Eclipses50YearsGadget} from './gadgets/Eclipses50YearsGadget';
import {QuranHadithHub} from './gadgets/QuranHadithHub';
import {SunTimesGadget} from './gadgets/UtilityToolsGadgets';
import {ZakatMirathCalculator} from './gadgets/ZakatMirathCalculator';

export type DeenTab =
  | 'quran'
  | 'hadith'
  | 'prayer_times'
  | 'sun_times'
  | 'dreams'
  | 'zakat_mirath'
  | 'qibla'
  | 'eclipses';

interface DeenHubProps {
  city: PakistanCity;
  activeLat: number;
  activeLon: number;
  initialTab?: DeenTab | null;
  prayerAlarms: Record<PrayerAlarmKey, boolean>;
  onTogglePrayerAlarm: (key: PrayerAlarmKey) => void;
  onToggleAllPrayerAlarms?: (enableAll: boolean) => void;
  onTestPrayerAlarm?: () => void;
  onRegisterBack?: (handler: (() => boolean) | null, active: boolean) => void;
}

const DEEN_TABS: Array<{
  id: DeenTab;
  labelUr: string;
  countUr?: string;
  icon: React.ComponentType<{className?: string}>;
}> = [
  {
    id: 'quran',
    labelUr: 'القرآن الکریم',
    countUr: `${QURAN_SURAHS.length} سورتیں · ${QURAN_PARAS.length} پارے · ${TAJWEED_RULES.length} تجوید · ${QURANIC_ROOTS.length.toLocaleString()} مادے · قرآن و سائنس · 5 لغات`,
    icon: BookOpen,
  },
  {
    id: 'hadith',
    labelUr: 'احادیثِ مبارکہ',
    countUr: `${SIHAH_SITTA_BOOKS.length} کتبِ حدیث`,
    icon: ScrollText,
  },
  {id: 'prayer_times', labelUr: 'نماز کے اوقات', countUr: '5 فرض نمازیں', icon: Bell},
  {id: 'sun_times', labelUr: 'طلوع و غروبِ آفتاب', icon: Sunrise},
  {
    id: 'dreams',
    labelUr: 'خوابوں کی تعبیر',
    countUr: `${DREAM_INTERPRETATIONS.length.toLocaleString()}+ تعبیرات`,
    icon: MoonStar,
  },
  {id: 'zakat_mirath', labelUr: 'زکوٰۃ و وراثت', icon: Coins},
  {id: 'qibla', labelUr: 'سمتِ قبلہ', icon: Compass},
  {id: 'eclipses', labelUr: 'سورج و چاند گرہن', countUr: `${ECLIPSES_50_YEARS.length} گرہن`, icon: Moon},
];

export const DeenHub: React.FC<DeenHubProps> = ({
  city,
  activeLat,
  activeLon,
  initialTab = null,
  prayerAlarms,
  onTogglePrayerAlarm,
  onRegisterBack,
}) => {
  const [tab, setTab] = useState<DeenTab | null>(initialTab);
  const [deviceHeading, setDeviceHeading] = useState<number | null>(null);
  const [now, setNow] = useState<Date>(() => new Date());
  const innerBackRef = useRef<(() => boolean) | null>(null);

  const registerInnerBack = useCallback((fn: (() => boolean) | null, _active: boolean) => {
    innerBackRef.current = fn;
  }, []);

  const stepBack = useCallback((): boolean => {
    if (innerBackRef.current && innerBackRef.current()) {
      return true;
    }
    if (tab !== null) {
      setTab(null);
      return true;
    }
    return false;
  }, [tab]);

  useEffect(() => {
    if (!onRegisterBack) return;
    onRegisterBack(stepBack, tab !== null);
    return () => onRegisterBack(null, false);
  }, [onRegisterBack, stepBack, tab]);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  // Automatically enable compass orientation sensors whenever Qibla view is open
  useEffect(() => {
    if (tab !== 'qibla') return;

    const onOrientation = (e: DeviceOrientationEvent) => {
      const ev = e as DeviceOrientationEvent & {webkitCompassHeading?: number};
      if (typeof ev.webkitCompassHeading === 'number' && Number.isFinite(ev.webkitCompassHeading)) {
        setDeviceHeading(ev.webkitCompassHeading);
      } else if (typeof e.alpha === 'number' && Number.isFinite(e.alpha)) {
        setDeviceHeading((360 - e.alpha) % 360);
      }
    };

    const startSensor = async () => {
      try {
        const doe = DeviceOrientationEvent as unknown as {
          requestPermission?: () => Promise<'granted' | 'denied'>;
        };
        if (typeof doe?.requestPermission === 'function') {
          const res = await doe.requestPermission();
          if (res !== 'granted') return;
        }
      } catch {
        // Desktop / non-iOS browsers continue without permission prompt
      }
      window.addEventListener('deviceorientationabsolute', onOrientation as EventListener);
      window.addEventListener('deviceorientation', onOrientation);
    };

    void startSensor();

    return () => {
      window.removeEventListener('deviceorientationabsolute', onOrientation as EventListener);
      window.removeEventListener('deviceorientation', onOrientation);
    };
  }, [tab]);

  const qiblaBearing = Math.round(calculateQiblaBearing(activeLat, activeLon));

  const qiblaNeedleRotation = useMemo(() => {
    if (deviceHeading !== null) {
      return ((qiblaBearing - deviceHeading) % 360 + 360) % 360;
    }
    return qiblaBearing;
  }, [qiblaBearing, deviceHeading]);

  const prayerSchedule = useMemo(
    () => calculatePrayerSchedule({...city, lat: activeLat, lon: activeLon}, now),
    [city, activeLat, activeLon, now],
  );

  const activeMeta = DEEN_TABS.find((t) => t.id === tab) || null;

  if (tab && activeMeta) {
    const ActiveIcon = activeMeta.icon;
    return (
      <div className="max-w-3xl mx-auto px-3 sm:px-4 pt-3 pb-16 space-y-3 text-right">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setTab(null)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#DCE6E1] text-xs font-extrabold text-[#123D33] hover:bg-[#ECF7F3] shadow-xs"
          >
            <ArrowRight className="w-4 h-4" />
            <span>واپس</span>
          </button>

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#EAF6F1] text-[#123D33] text-xs font-black">
            <ActiveIcon className="w-4 h-4 text-[#1B5548]" />
            <span>{activeMeta.labelUr}</span>
          </div>
        </div>

        <div className="rounded-3xl bg-white border border-[#DCE6E1] p-3.5 sm:p-4 shadow-xs">
          {tab === 'quran' && <QuranHadithHub mode="quran" onRegisterBack={registerInnerBack} />}
          {tab === 'hadith' && <QuranHadithHub mode="hadith" onRegisterBack={registerInnerBack} />}

          {/* Clean Compact Horizontal Prayer Grid with Bell Icon Toggle ONLY */}
          {tab === 'prayer_times' && (
            <div className="space-y-3 text-right">
              <div className="text-sm font-black text-[#123D33] text-center">
                {city.nameUr}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {prayerSchedule.times
                  .filter((t) => t.key !== 'sunrise')
                  .map((t) => {
                    const pKey = t.key as PrayerAlarmKey;
                    const isOn = Boolean(prayerAlarms[pKey]);
                    const isNext = prayerSchedule.nextPrayer.key === t.key;
                    return (
                      <div
                        key={t.key}
                        className={`${
                          pKey === 'isha' ? 'col-span-2 sm:col-span-1' : ''
                        } rounded-2xl p-3 border text-center flex flex-col items-center justify-between gap-2 ${
                          isNext
                            ? 'bg-[#174A3E] border-[#174A3E] text-white'
                            : 'bg-[#F8FBFA] border-[#DCE6E1] text-[#123D33]'
                        }`}
                      >
                        <div className="text-sm font-black">{t.labelUr}</div>
                        <div dir="ltr" className="font-mono text-xs font-extrabold tabular-nums opacity-95">
                          {t.timeText}
                        </div>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={isOn}
                          aria-label={`${t.labelUr} الارم`}
                          onClick={() => onTogglePrayerAlarm(pKey)}
                          className={`p-1.5 transition-transform active:scale-90 ${
                            isOn
                              ? isNext
                                ? 'text-[#FDE047]'
                                : 'text-[#1B5548]'
                              : isNext
                                ? 'text-white/50'
                                : 'text-[#8FA39C]'
                          }`}
                        >
                          {isOn ? <Bell className="w-5 h-5" /> : <BellOff className="w-5 h-5" />}
                        </button>
                      </div>
                    );
                  })}
              </div>
            </div>
          )}

          {tab === 'sun_times' && (
            <SunTimesGadget
              sunrise={prayerSchedule.times.find((t) => t.key === 'sunrise')?.timeText || '06:00 AM'}
              sunset={prayerSchedule.times.find((t) => t.key === 'maghrib')?.timeText || '06:00 PM'}
              cityName={city.nameUr}
            />
          )}

          {tab === 'dreams' && <DreamInterpretationHub />}
          {tab === 'zakat_mirath' && <ZakatMirathCalculator />}

          {/* Minimal Auto-Sensor Qibla Compass */}
          {tab === 'qibla' && (
            <div className="rounded-3xl bg-gradient-to-b from-[#174A3E] to-[#10352C] text-white p-6 text-center space-y-4">
              <div className="relative w-52 h-52 mx-auto rounded-full bg-[#08221C] border-2 border-[#6EE7B7]/70 flex items-center justify-center shadow-2xl">
                <span className="absolute top-2.5 text-[11px] font-black text-[#A7F3D0]">شمال</span>
                <span className="absolute right-3 text-[10px] font-bold text-white/60">مشرق</span>
                <span className="absolute bottom-2.5 text-[10px] font-bold text-white/50">جنوب</span>
                <span className="absolute left-3 text-[11px] font-black text-[#FDE047]">قبلہ</span>

                <div
                  className="relative w-3 h-36 transition-transform duration-300"
                  style={{transform: `rotate(${qiblaNeedleRotation}deg)`}}
                >
                  <div className="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[64px] border-b-[#10B981] mx-auto drop-shadow-md" />
                  <div className="w-3.5 h-3.5 rounded-full bg-[#FDE047] mx-auto -my-1.5 border-2 border-[#08221C]" />
                  <div className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[54px] border-t-white/70 mx-auto" />
                </div>
              </div>

              <div className="text-lg font-black text-[#FDE047]" dir="ltr">
                {qiblaBearing}°
              </div>
              <div className="text-xs font-bold text-[#A7F3D0]">{city.nameUr}</div>
            </div>
          )}

          {tab === 'eclipses' && <Eclipses50YearsGadget />}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-3 sm:px-4 pt-3 pb-16 space-y-4 text-right">
      <div className="rounded-3xl bg-gradient-to-l from-[#123D33] to-[#1B5548] text-white p-4 sm:p-5 shadow-md">
        <h2 className="text-lg sm:text-xl font-black flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-[#FDE047]" />
          دینِ اسلام
        </h2>
        <div className="text-[11px] font-bold text-[#CBEFE2] mt-1 tabular-nums">
          {DEEN_TABS.length} شعبے · {QURAN_SURAHS.length} سورتیں · {SIHAH_SITTA_BOOKS.length} کتبِ حدیث
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {DEEN_TABS.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className="rounded-2xl bg-white border border-[#DCE6E1] hover:border-[#1B5548] hover:bg-[#F5FAF8] p-4 flex items-center justify-between gap-3 text-right shadow-xs transition-all"
            >
              <div className="min-w-0 flex-1">
                <div className="text-base font-black text-[#123D33]">{t.labelUr}</div>
                {t.countUr && (
                  <div className="text-[11px] font-bold text-[#5E736B] mt-0.5 tabular-nums">
                    {t.countUr}
                  </div>
                )}
              </div>
              <span className="w-11 h-11 rounded-xl bg-[#EAF6F1] text-[#1B5548] flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
