import React, {useEffect, useMemo, useState} from 'react';
import {
  ArrowRight,
  Bell,
  BookOpen,
  Coins,
  Compass,
  Moon,
  MoonStar,
  ScrollText,
  Sunrise,
  Volume2,
} from 'lucide-react';
import {PakistanCity} from '../data/pakistanLocations';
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
  onTestPrayerAlarm: () => void;
}

const DEEN_TABS: Array<{
  id: DeenTab;
  labelUr: string;
  subtitleUr: string;
  icon: React.ComponentType<{className?: string}>;
}> = [
  {
    id: 'quran',
    labelUr: 'القرآن الکریم',
    subtitleUr: '114 سورتیں، 30 پارے، لفظی و محاوراتی ترجمہ، 10 تفاسیر اور تلاوت',
    icon: BookOpen,
  },
  {
    id: 'hadith',
    labelUr: 'احادیثِ مبارکہ (صحاحِ ستہ)',
    subtitleUr: 'تمام 6 مستند کتب، مکمل سلسلہ وار ابواب (1 تا 97)، عربی و اردو متن',
    icon: ScrollText,
  },
  {
    id: 'prayer_times',
    labelUr: 'نماز کے اوقات و الارم',
    subtitleUr: 'فجر، ظہر، عصر، مغرب، عشاء کے درست اوقات اور انفرادی آن / آف الارم',
    icon: Bell,
  },
  {
    id: 'sun_times',
    labelUr: 'طلوع و غروبِ آفتاب',
    subtitleUr: 'موجودہ شہر میں سورج نکلنے اور ڈوبنے کے شرعی و فلکیاتی اوقات',
    icon: Sunrise,
  },
  {
    id: 'dreams',
    labelUr: 'خوابوں کی تعبیر',
    subtitleUr: '1,000+ اسلامی خواب اور امام ابنِ سیرینؒ و علامہ نابلسیؒ کی مفصل تعبیریں',
    icon: MoonStar,
  },
  {
    id: 'zakat_mirath',
    labelUr: 'زکوٰۃ و وراثت',
    subtitleUr: 'شرعی نصابِ زکوٰۃ اور اسلامی قانونِ وراثت (عول و رد سمیت) کیلکولیٹر',
    icon: Coins,
  },
  {
    id: 'qibla',
    labelUr: 'سمتِ قبلہ',
    subtitleUr: 'خانہ کعبہ کی درست سمت برائے موجودہ شہر (لائیو سینسر مستقل آن)',
    icon: Compass,
  },
  {
    id: 'eclipses',
    labelUr: 'سورج و چاند گرہن (50 سال)',
    subtitleUr: '2026 تا 2075 تک تمام چاند و سورج گرہن اور نمازِ کسوف و خسوف رہنمائی',
    icon: Moon,
  },
];

export const DeenHub: React.FC<DeenHubProps> = ({
  city,
  activeLat,
  activeLon,
  initialTab = null,
  prayerAlarms,
  onTogglePrayerAlarm,
  onToggleAllPrayerAlarms,
  onTestPrayerAlarm,
}) => {
  const [tab, setTab] = useState<DeenTab | null>(initialTab);
  const [qiblaSensorOn, setQiblaSensorOn] = useState(false);
  const [deviceHeading, setDeviceHeading] = useState<number | null>(null);
  const [manualAngleOffset, setManualAngleOffset] = useState<number>(0);
  const [now, setNow] = useState<Date>(() => new Date());
  const [notificationPermission, setNotificationPermission] = useState<string>(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      return Notification.permission;
    }
    return 'default';
  });

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!qiblaSensorOn) return;
    const onOrientation = (e: DeviceOrientationEvent) => {
      const ev = e as DeviceOrientationEvent & {webkitCompassHeading?: number};
      if (typeof ev.webkitCompassHeading === 'number') {
        setDeviceHeading(ev.webkitCompassHeading);
      } else if (typeof e.alpha === 'number') {
        setDeviceHeading((360 - e.alpha) % 360);
      }
    };
    window.addEventListener('deviceorientationabsolute', onOrientation as EventListener);
    window.addEventListener('deviceorientation', onOrientation);
    return () => {
      window.removeEventListener('deviceorientationabsolute', onOrientation as EventListener);
      window.removeEventListener('deviceorientation', onOrientation);
    };
  }, [qiblaSensorOn]);

  const requestCompassCalibrate = async () => {
    try {
      const doe = DeviceOrientationEvent as unknown as {
        requestPermission?: () => Promise<'granted' | 'denied'>;
      };
      if (typeof doe?.requestPermission === 'function') {
        const res = await doe.requestPermission();
        if (res !== 'granted') return;
      }
    } catch {
      // desktop fallback
    }
    setQiblaSensorOn(true);
  };

  const handleRequestNotification = async () => {
    try {
      if (typeof window !== 'undefined' && 'Notification' in window) {
        const res = await Notification.requestPermission();
        setNotificationPermission(res);
        if (res === 'granted') {
          new Notification('ارشد غزالی انسائیکلوپیڈیا', {
            body: 'پس منظر نماز الارم نوٹیفکیشن کامیابی سے فعال ہو گیا ہے!',
            icon: '/favicon.ico',
          });
        }
      }
    } catch {
      // ignore
    }
  };

  // Accurate Qibla bearing calculation (e.g. 268° West for Pakistan)
  const qiblaBearing = Math.round(calculateQiblaBearing(activeLat, activeLon));

  // Needle rotation: Defaults directly to qiblaBearing on desktop/when sensor is off!
  const qiblaNeedleRotation = useMemo(() => {
    if (deviceHeading !== null) {
      return ((qiblaBearing - deviceHeading + manualAngleOffset) % 360 + 360) % 360;
    }
    return ((qiblaBearing + manualAngleOffset) % 360 + 360) % 360;
  }, [qiblaBearing, deviceHeading, manualAngleOffset]);

  const prayerSchedule = useMemo(
    () => calculatePrayerSchedule({...city, lat: activeLat, lon: activeLon}, now),
    [city, activeLat, activeLon, now],
  );

  const prayerKeys: PrayerAlarmKey[] = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
  const allPrayersOn = prayerKeys.every((k) => prayerAlarms[k]);

  const handleMasterToggle = () => {
    const nextState = !allPrayersOn;
    if (onToggleAllPrayerAlarms) {
      onToggleAllPrayerAlarms(nextState);
    } else {
      prayerKeys.forEach((k) => {
        if (Boolean(prayerAlarms[k]) !== nextState) {
          onTogglePrayerAlarm(k);
        }
      });
    }
  };

  const activeMeta = DEEN_TABS.find((t) => t.id === tab) || null;

  // Focus-isolated mode: When a sub-item inside Deen is clicked, hide banner & all other buttons!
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
            <span>واپس دینِ اسلام مینو</span>
          </button>

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#EAF6F1] text-[#123D33] text-xs font-black">
            <ActiveIcon className="w-4 h-4 text-[#1B5548]" />
            <span>{activeMeta.labelUr}</span>
          </div>
        </div>

        <div className="rounded-3xl bg-white border border-[#DCE6E1] p-3.5 sm:p-4 shadow-xs">
          {tab === 'quran' && <QuranHadithHub mode="quran" />}
          {tab === 'hadith' && <QuranHadithHub mode="hadith" />}

          {tab === 'prayer_times' && (
            <div className="space-y-3.5 text-right">
              {/* Header card with next prayer & test chime */}
              <div className="rounded-2xl bg-[#174A3E] text-white p-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-bold text-[#A7F3D0]">
                    {city.nameUr} — اگلی نماز: {prayerSchedule.nextPrayer.labelUr}
                  </div>
                  <div className="text-lg font-black mt-0.5">
                    {prayerSchedule.nextPrayer.timeText} · {prayerSchedule.remainingText}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onTestPrayerAlarm}
                  className="min-h-[38px] px-3.5 rounded-xl bg-[#FDE047] text-[#172824] text-xs font-black flex items-center gap-1.5 hover:bg-[#FACC15] transition-colors"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>ٹیسٹ اذان الارم</span>
                </button>
              </div>

              {/* Master 1-Click Toggle for All 5 Prayers */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 p-3.5 rounded-2xl bg-[#EAF6F1] border border-[#BDE3D5]">
                <div>
                  <div className="text-xs font-black text-[#123D33]">
                    تمام نمازوں کا ماسٹر سوئچ
                  </div>
                  <div className="text-[11px] text-[#355348] font-bold">
                    ایک کلک سے تمام ۵ نمازوں کے الارم یک مشت آن یا آف کریں
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleMasterToggle}
                  className={`min-h-[38px] px-4 rounded-xl text-xs font-black transition-colors ${
                    allPrayersOn
                      ? 'bg-[#B91C1C] hover:bg-[#991B1B] text-white shadow-xs'
                      : 'bg-[#1B5548] hover:bg-[#123D33] text-white shadow-xs'
                  }`}
                >
                  {allPrayersOn ? 'تمام الارم بند کریں' : 'ایک کلک سے تمام الارم آن کریں'}
                </button>
              </div>

              {/* Background / App Closed Notification Card */}
              <div className="rounded-2xl bg-[#F8FBFA] border border-[#DCE6E1] p-3.5 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-black text-[#123D33] flex items-center gap-1.5">
                    <Bell className="w-4 h-4 text-[#1B5548]" />
                    <span>پس منظر (Background) اور موبائل لاک اسکرین الارم</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => void handleRequestNotification()}
                    className={`px-3 py-1.5 rounded-xl text-[11px] font-black transition-colors ${
                      notificationPermission === 'granted'
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                        : 'bg-[#FDE047] hover:bg-[#FACC15] text-[#172824]'
                    }`}
                  >
                    {notificationPermission === 'granted'
                      ? 'نوٹیفکیشن اجازت فعال ہے ✓'
                      : 'نوٹیفکیشن اجازت فعال کریں'}
                  </button>
                </div>
                <p className="text-[11px] text-[#4A6058] leading-relaxed">
                  اگر ایپ بند ہو، موبائل لاک ہو یا ٹیب پس منظر میں چلی جائے تو وقت مقررہ پر براؤزر نوٹیفکیشن اور وائبریشن کے ذریعے الارم بجے گا۔
                </p>
              </div>

              {/* Prayer Times List (Sunrise excluded) */}
              <div className="space-y-2">
                {prayerSchedule.times
                  .filter((t) => t.key !== 'sunrise')
                  .map((t) => {
                    const pKey = t.key as PrayerAlarmKey;
                    const isOn = Boolean(prayerAlarms[pKey]);
                    const isNext = prayerSchedule.nextPrayer.key === t.key;
                    return (
                      <div
                        key={t.key}
                        className={`rounded-2xl px-4 py-3 border flex items-center justify-between gap-3 ${
                          isNext
                            ? 'bg-[#EAF6F1] border-[#1B5548]'
                            : 'bg-[#F8FBFA] border-[#DCE6E1]'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-black text-[#123D33]">{t.labelUr}</span>
                          {isNext && (
                            <span className="px-2 py-0.5 rounded-md bg-[#1B5548] text-white text-[10px] font-bold">
                              اگلی نماز
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-3">
                          <span dir="ltr" className="font-mono text-sm font-black text-[#123D33] tabular-nums">
                            {t.timeText}
                          </span>
                          <button
                            type="button"
                            role="switch"
                            aria-checked={isOn}
                            aria-label={`${t.labelUr} الارم`}
                            onClick={() => onTogglePrayerAlarm(pKey)}
                            className={`min-w-[58px] min-h-[32px] px-3 rounded-xl text-xs font-black transition-colors ${
                              isOn
                                ? 'bg-[#1B5548] text-white'
                                : 'bg-[#E2EBE7] text-[#355348] hover:bg-[#D1DFD8]'
                            }`}
                          >
                            {isOn ? 'آن' : 'آف'}
                          </button>
                        </div>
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

          {tab === 'qibla' && (
            <div className="rounded-3xl bg-gradient-to-b from-[#174A3E] to-[#10352C] text-white p-5 sm:p-6 text-center space-y-4">
              <div className="flex items-center justify-center gap-2 text-sm font-black">
                <Compass className="w-5 h-5 text-[#6EE7B7]" />
                <span>قبلہ نما — خانہ کعبہ کا رخ</span>
              </div>

              {/* Compass Card Dial with Cardinal Points & Qibla Marker */}
              <div className="relative w-48 h-48 mx-auto rounded-full bg-[#08221C] border-2 border-[#6EE7B7]/70 flex items-center justify-center shadow-2xl">
                {/* North 0° */}
                <span className="absolute top-2 text-[11px] font-black text-[#A7F3D0]">
                  شمال (0°)
                </span>
                {/* East 90° */}
                <span className="absolute right-2 text-[10px] font-bold text-white/60">
                  مشرق
                </span>
                {/* South 180° */}
                <span className="absolute bottom-2 text-[10px] font-bold text-white/50">
                  جنوب
                </span>
                {/* West 270° */}
                <span className="absolute left-2 text-[11px] font-black text-[#FDE047]">
                  مغرب (قبلہ)
                </span>

                {/* Rotating Needle */}
                <div
                  className="relative w-3 h-32 transition-transform duration-300"
                  style={{transform: `rotate(${qiblaNeedleRotation}deg)`}}
                >
                  {/* Pointing arrowhead toward Qibla (Emerald) */}
                  <div className="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[58px] border-b-[#10B981] mx-auto drop-shadow-md" />
                  {/* Gold Center Pivot */}
                  <div className="w-3.5 h-3.5 rounded-full bg-[#FDE047] mx-auto -my-1.5 border-2 border-[#08221C] shadow-xs" />
                  {/* Opposite tail (White/Silver) */}
                  <div className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[50px] border-t-white/70 mx-auto" />
                </div>
              </div>

              {/* Prominent Angle Display */}
              <div className="space-y-1">
                <div className="text-base sm:text-lg font-black text-[#FDE047]">
                  قبلہ رُخ زاویہ: {qiblaBearing}° (مغرب کی سمت)
                </div>
                <p className="text-xs font-bold text-[#A7F3D0]">
                  سبز نوک خانہ کعبہ کی سمت اشارہ کر رہی ہے ({city.nameUr})
                </p>
                {manualAngleOffset !== 0 && (
                  <div className="text-[11px] text-amber-300 font-mono" dir="ltr">
                    دستی تبدیل شدہ اینگل: {((qiblaBearing + manualAngleOffset) % 360 + 360) % 360}°
                  </div>
                )}
              </div>

              {/* Angle Control & Default Reset Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                {/* User Requested: "بائے ڈیفالٹ اینگل کا بٹن بنا دو یا سیٹ کرو اسے" */}
                <button
                  type="button"
                  onClick={() => {
                    setManualAngleOffset(0);
                    setDeviceHeading(null);
                  }}
                  className="min-h-[40px] px-4 rounded-xl text-xs font-black bg-[#FDE047] text-[#172824] hover:bg-[#FACC15] shadow-xs transition-colors"
                >
                  بائے ڈیفالٹ قبلہ رخ سیٹ کریں ({qiblaBearing}°)
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (qiblaSensorOn) {
                      setQiblaSensorOn(false);
                      setDeviceHeading(null);
                    } else {
                      void requestCompassCalibrate();
                    }
                  }}
                  className={`min-h-[40px] px-4 rounded-xl text-xs font-black border transition-colors ${
                    qiblaSensorOn
                      ? 'bg-emerald-600 border-emerald-400 text-white'
                      : 'bg-white/10 hover:bg-white/20 border-white/20 text-white'
                  }`}
                >
                  {qiblaSensorOn ? 'موبائل سینسر آن ہے ✓' : 'موبائل سینسر چلائیں'}
                </button>
              </div>

              {/* Fine Calibration Steps */}
              <div className="flex items-center justify-center gap-1.5 text-xs font-bold pt-1">
                <span className="text-[11px] text-[#CBEFE2]">دستی اینگل ایڈجسٹ:</span>
                <button
                  type="button"
                  onClick={() => setManualAngleOffset((prev) => prev - 5)}
                  className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white font-mono text-[11px]"
                >
                  -5°
                </button>
                <button
                  type="button"
                  onClick={() => setManualAngleOffset((prev) => prev + 5)}
                  className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white font-mono text-[11px]"
                >
                  +5°
                </button>
                <button
                  type="button"
                  onClick={() => setManualAngleOffset(270 - qiblaBearing)}
                  className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[11px]"
                >
                  مغرب (270°)
                </button>
              </div>
            </div>
          )}

          {tab === 'eclipses' && <Eclipses50YearsGadget />}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-3 sm:px-4 pt-3 pb-16 space-y-4 text-right">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-l from-[#123D33] to-[#1B5548] text-white p-4 sm:p-5 shadow-md">
        <h2 className="text-lg sm:text-xl font-black flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-[#FDE047]" />
          دینِ اسلام
        </h2>
        <p className="text-xs text-[#CBEFE2] mt-0.5">
          کسی بھی شعبے کا انتخاب کریں — صرف متعلقہ کتاب یا سہولت سامنے کھلے گی
        </p>
      </div>

      {/* 7 Standalone Section Cards */}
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
              <div className="min-w-0 flex-1 space-y-1">
                <div className="text-base font-black text-[#123D33]">{t.labelUr}</div>
                <div className="text-xs text-[#4A6058] leading-5 font-semibold">{t.subtitleUr}</div>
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
