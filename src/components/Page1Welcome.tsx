import React from 'react';
import {
  BookOpen,
  Car,
  ChefHat,
  CloudSun,
  Compass,
  FolderHeart,
  MoonStar,
  Sparkles,
  Stethoscope,
  Tv,
} from 'lucide-react';
import {ALL_CARS_CATALOG} from '../data/carsCatalog';
import {MTA_CHANNELS} from '../data/mtaData';
import {ENCYCLOPEDIA_STATS} from '../data/encyclopediaData';
import {SIHAH_SITTA_BOOKS} from '../data/hadithData';
import {ALL_MOBILES_CATALOG} from '../data/mobilesCatalog';
import {QURAN_SURAHS} from '../data/quranData';
import {RECIPES_CATALOG} from '../data/recipesCatalog';
import {ASIAN_TRAVEL_DESTINATIONS} from '../data/travelAsiaData';
import {PAKISTAN_TRAVEL_DESTINATIONS} from '../data/travelData';
import {ULOOM_SCIENCES} from '../data/uloomData';
import {CustomAlarm} from './gadgets/UtilityToolsGadgets';
import {HomeDashboardWidgets, PrayerAlarmKey} from './HomeDashboardWidgets';

interface Page1WelcomeProps {
  cityId: string;
  areaName: string;
  coordsOverride: {lat: number; lon: number} | null;
  onCityChange: (id: string) => void;
  onAreaChange: (area: string) => void;
  sunriseText: string;
  sunsetText: string;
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
  onDetectLocation: () => void;
  prayerAlarms: Record<PrayerAlarmKey, boolean>;
  onTogglePrayerAlarm: (key: PrayerAlarmKey) => void;
  onTestPrayerAlarm: () => void;
  onOpenWeather: () => void;
  onOpenDeen: () => void;
  onOpenFood: () => void;
  onStartDiagnose: () => void;
  onOpenEncyclopedia: () => void;
  onOpenTravel: () => void;
  onOpenUloom: () => void;
  onOpenTech: () => void;
  onOpenMta: () => void;
  savedCasesCount?: number;
  onOpenSavedCases?: () => void;
}

export const Page1Welcome: React.FC<Page1WelcomeProps> = ({
  cityId,
  areaName,
  coordsOverride,
  onCityChange,
  onAreaChange,
  sunriseText,
  sunsetText,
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
  onDetectLocation,
  prayerAlarms,
  onTogglePrayerAlarm,
  onTestPrayerAlarm,
  onOpenWeather,
  onOpenDeen,
  onOpenFood,
  onStartDiagnose,
  onOpenEncyclopedia,
  onOpenTravel,
  onOpenUloom,
  onOpenTech,
  onOpenMta,
  savedCasesCount = 0,
  onOpenSavedCases,
}) => {
  const totalEncyclopedia =
    ENCYCLOPEDIA_STATS.diseasesCount +
    ENCYCLOPEDIA_STATS.homeoCount +
    ENCYCLOPEDIA_STATS.herbsCount +
    ENCYCLOPEDIA_STATS.allopathyCount +
    ENCYCLOPEDIA_STATS.naturopathyCount +
    ENCYCLOPEDIA_STATS.foodCount;

  // Exact vertical order requested by the user:
  // 1. موسم | 2. خوراک و پکوان | 3. صحت و علاج | 4. انسائیکلوپیڈیا | 5. ٹریول اینڈ ٹور | 6. علوم | 7. گاڑیاں اور موبائلز | 8. دینِ اسلام
  const sections = [
    {
      id: 'weather',
      title: 'موسم',
      subtitle: 'مکمل موسمی پیرامیٹرز · اگلے 24 گھنٹے اور 7 دن کا احوال · AQI',
      icon: CloudSun,
      iconBg: 'bg-[#E0F2FE] text-[#0369A1]',
      primary: false,
      onClick: onOpenWeather,
    },
    {
      id: 'food',
      title: 'خوراک و پکوان',
      subtitle: `${RECIPES_CATALOG.length.toLocaleString()} تراکیب · پاکستانی و عالمی (جرمنی، یوکے، نیدرلینڈز سمیت)`,
      icon: ChefHat,
      iconBg: 'bg-[#FEF3C7] text-[#B45309]',
      primary: false,
      onClick: onOpenFood,
    },
    {
      id: 'diagnose',
      title: 'صحت و علاج',
      subtitle: `${ENCYCLOPEDIA_STATS.diseasesCount.toLocaleString()} امراض کی تشخیص`,
      icon: Stethoscope,
      iconBg: 'bg-white/15 text-white',
      primary: true,
      onClick: onStartDiagnose,
    },
    {
      id: 'encyclopedia',
      title: 'انسائیکلوپیڈیا',
      subtitle: `${totalEncyclopedia.toLocaleString()} اندراجات · 6 شعبہ جات (بیماریاں، ادویات، جڑی بوٹیاں و خوراک)`,
      icon: BookOpen,
      iconBg: 'bg-[#ECFDF5] text-[#047857]',
      primary: false,
      onClick: onOpenEncyclopedia,
    },
    {
      id: 'travel',
      title: 'ٹریول اینڈ ٹور',
      subtitle: `${PAKISTAN_TRAVEL_DESTINATIONS.length.toLocaleString()} پاکستانی اور ${ASIAN_TRAVEL_DESTINATIONS.length.toLocaleString()} ایشیائی مقامات`,
      icon: Compass,
      iconBg: 'bg-[#ECFDF5] text-[#0F766E]',
      primary: false,
      onClick: onOpenTravel,
    },
    {
      id: 'uloom',
      title: 'علوم',
      subtitle: `${ULOOM_SCIENCES.length} علوم · پراسرار و معلوماتی علوم + ویکٹر خاکے`,
      icon: Sparkles,
      iconBg: 'bg-[#F3E8FF] text-[#6B21A8]',
      primary: false,
      onClick: onOpenUloom,
    },
    {
      id: 'tech',
      title: 'گاڑیاں اور موبائلز',
      subtitle: `ٹاپ 10 کار و موبائل کمپنیاں · ${ALL_CARS_CATALOG.length + ALL_MOBILES_CATALOG.length} ماڈلز تصاویر، تاریخ و تفصیلات سمیت`,
      icon: Car,
      iconBg: 'bg-[#DBEAFE] text-[#1E40AF]',
      primary: false,
      onClick: onOpenTech,
    },
    {
      id: 'mta',
      title: 'ایم ٹی اے',
      subtitle: `لائیو MTA انٹرنیشنل (${MTA_CHANNELS.length} چینلز) · خطباتِ حضورِ انورؒ · 24 گھنٹے شیڈول`,
      icon: Tv,
      iconBg: 'bg-[#FEE2E2] text-[#B91C1C]',
      primary: false,
      onClick: onOpenMta,
    },
    {
      id: 'deen',
      title: 'دینِ اسلام',
      subtitle: `${QURAN_SURAHS.length} سورتیں (ترجمہ حضرت مرزا طاہر احمدؒ و تفسیرِ کبیر) · ${SIHAH_SITTA_BOOKS.length} کتبِ حدیث · لغات`,
      icon: MoonStar,
      iconBg: 'bg-[#EAF6F1] text-[#1B5548]',
      primary: false,
      onClick: onOpenDeen,
    },
  ];

  return (
    <div className="max-w-3xl mx-auto px-3 sm:px-4 pt-3 pb-24 space-y-4">
      <HomeDashboardWidgets
        cityId={cityId}
        areaName={areaName}
        coordsOverride={coordsOverride}
        onCityChange={onCityChange}
        onAreaChange={onAreaChange}
        sunriseText={sunriseText}
        sunsetText={sunsetText}
        battery={battery}
        eyeComfortOn={eyeComfortOn}
        onToggleEyeComfort={onToggleEyeComfort}
        fontId={fontId}
        fontSizePx={fontSizePx}
        isFontBold={isFontBold}
        onChangeFont={onChangeFont}
        onChangeSize={onChangeSize}
        onToggleBold={onToggleBold}
        customAlarms={customAlarms}
        onChangeCustomAlarms={onChangeCustomAlarms}
        onTestCustomAlarm={onTestCustomAlarm}
        onDetectLocation={onDetectLocation}
        prayerAlarms={prayerAlarms}
        onTogglePrayerAlarm={onTogglePrayerAlarm}
        onTestPrayerAlarm={onTestPrayerAlarm}
      />

      <section aria-label="مرکزی شعبہ جات" className="grid grid-cols-1 gap-2.5">
        {sections.map((sec) => {
          const Icon = sec.icon;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={sec.onClick}
              className={`w-full min-h-[68px] px-4 py-3 rounded-2xl border flex items-center justify-between gap-3 text-right transition-all shadow-xs ${
                sec.primary
                  ? 'bg-[#1B5548] hover:bg-[#154439] border-[#1B5548] text-white shadow-md'
                  : 'bg-white hover:bg-[#F2F9F6] border-[#DCE6E1] hover:border-[#1B5548]/60 text-[#123D33]'
              }`}
            >
              <div className="min-w-0 flex-1">
                <div className="text-base sm:text-lg font-black leading-snug">{sec.title}</div>
                <div
                  className={`text-[11px] font-bold mt-0.5 tabular-nums ${
                    sec.primary ? 'text-[#CBEFE2]' : 'text-[#5E736B]'
                  }`}
                >
                  {sec.subtitle}
                </div>
              </div>
              <span
                className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${sec.iconBg}`}
              >
                <Icon className="w-5 h-5" />
              </span>
            </button>
          );
        })}
      </section>

      {savedCasesCount > 0 && onOpenSavedCases && (
        <div className="flex justify-center">
          <button
            type="button"
            onClick={onOpenSavedCases}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#DCE6E1] hover:bg-[#F2F9F6] text-xs font-extrabold text-[#1B5548] shadow-xs"
          >
            <FolderHeart className="w-4 h-4" />
            <span>محفوظ شدہ مریض کیسز ({savedCasesCount})</span>
          </button>
        </div>
      )}
    </div>
  );
};
