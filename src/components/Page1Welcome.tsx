import React from 'react';
import {
  BookOpen,
  ChefHat,
  Compass,
  FolderHeart,
  MoonStar,
  Stethoscope,
} from 'lucide-react';
import {ENCYCLOPEDIA_STATS} from '../data/encyclopediaData';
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
  onChangeFont: (id: string) => void;
  onChangeSize: (px: number) => void;
  customAlarms: CustomAlarm[];
  onChangeCustomAlarms: (next: CustomAlarm[]) => void;
  onTestCustomAlarm: (label: string) => void;
  onDetectLocation: () => void;
  prayerAlarms: Record<PrayerAlarmKey, boolean>;
  onTogglePrayerAlarm: (key: PrayerAlarmKey) => void;
  onTestPrayerAlarm: () => void;
  onOpenDeen: () => void;
  onOpenFood: () => void;
  onStartDiagnose: () => void;
  onOpenEncyclopedia: () => void;
  onOpenTravel: () => void;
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
  onChangeFont,
  onChangeSize,
  customAlarms,
  onChangeCustomAlarms,
  onTestCustomAlarm,
  onDetectLocation,
  prayerAlarms,
  onTogglePrayerAlarm,
  onTestPrayerAlarm,
  onOpenDeen,
  onOpenFood,
  onStartDiagnose,
  onOpenEncyclopedia,
  onOpenTravel,
  savedCasesCount = 0,
  onOpenSavedCases,
}) => {
  const sections = [
    {
      id: 'deen',
      title: 'دینِ اسلام',
      subtitle: 'القرآن (10 تفاسیر)، صحاح ستہ، نماز و قبلہ، طلوع و غروب، گرہن، خواب اور زکوٰۃ',
      icon: MoonStar,
      iconBg: 'bg-[#EAF6F1] text-[#1B5548]',
      primary: false,
      onClick: onOpenDeen,
    },
    {
      id: 'food',
      title: 'خوراک و پکوان',
      subtitle: '1000+ عالمی و دیسی تراکیب، ذیلی اقسام، کیلوریز، گلائسیمک انڈیکس اور مینو پلانر',
      icon: ChefHat,
      iconBg: 'bg-[#FEF3C7] text-[#B45309]',
      primary: false,
      onClick: onOpenFood,
    },
    {
      id: 'diagnose',
      title: 'صحت و علاج',
      subtitle: 'مریض کی علامات سے 4 طبی نظاموں (ہومیو، حکمت، ایلوپیتھی، نیچر) میں تشخیص',
      icon: Stethoscope,
      iconBg: 'bg-white/15 text-white',
      primary: true,
      onClick: onStartDiagnose,
    },
    {
      id: 'encyclopedia',
      title: 'انسائیکلوپیڈیا',
      subtitle: `${ENCYCLOPEDIA_STATS.diseasesCount}+ امراض اور ${ENCYCLOPEDIA_STATS.totalMedicinesAndHerbs}+ ادویات و ہربز کی مکمل تفصیل`,
      icon: BookOpen,
      iconBg: 'bg-[#ECFDF5] text-[#047857]',
      primary: false,
      onClick: onOpenEncyclopedia,
    },
    {
      id: 'travel',
      title: 'ٹریول اینڈ ٹور',
      subtitle: 'پاکستان کے تمام علاقے، نقشے، راستے، مسائل و احتیاطی تدابیر اور مقامات',
      icon: Compass,
      iconBg: 'bg-[#ECFDF5] text-[#0F766E]',
      primary: false,
      onClick: onOpenTravel,
    },
  ];

  return (
    <div className="max-w-3xl mx-auto px-3 sm:px-4 pt-3 pb-24 space-y-4">
      {/* Green Dashboard Square Box: Clock, Weather Telemetry, City/Area, Gadgets & Prayer Alarms */}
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
        onChangeFont={onChangeFont}
        onChangeSize={onChangeSize}
        customAlarms={customAlarms}
        onChangeCustomAlarms={onChangeCustomAlarms}
        onTestCustomAlarm={onTestCustomAlarm}
        onDetectLocation={onDetectLocation}
        prayerAlarms={prayerAlarms}
        onTogglePrayerAlarm={onTogglePrayerAlarm}
        onTestPrayerAlarm={onTestPrayerAlarm}
      />

      {/* Exact 5 Standalone Section Buttons */}
      <section aria-label="مرکزی شعبہ جات" className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {sections.map((sec) => {
          const Icon = sec.icon;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={sec.onClick}
              className={`w-full min-h-[76px] px-4 py-3 rounded-2xl border flex items-center justify-between gap-3 text-right transition-all shadow-xs ${
                sec.primary
                  ? 'bg-[#1B5548] hover:bg-[#154439] border-[#1B5548] text-white shadow-md'
                  : 'bg-white hover:bg-[#F2F9F6] border-[#DCE6E1] hover:border-[#1B5548]/60 text-[#123D33]'
              }`}
            >
              <div className="min-w-0 flex-1">
                <div className="text-base sm:text-lg font-black leading-snug">{sec.title}</div>
                <div
                  className={`text-[11px] font-semibold leading-snug mt-0.5 ${
                    sec.primary ? 'text-[#D6F3E8]' : 'text-[#52635D]'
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
