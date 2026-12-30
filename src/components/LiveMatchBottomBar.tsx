import React from 'react';
import {ArrowLeft, ArrowRight} from 'lucide-react';

interface LiveMatchBottomBarProps {
  currentStep: number; // 1..3 inside diagnose flow
  homeoNames: string[];
  hikmatNames: string[];
  allopathyNames: string[];
  naturopathyNames: string[];
  homeoPct?: number;
  hikmatPct?: number;
  allopathyPct?: number;
  naturopathyPct?: number;
  hasDisease: boolean;
  onPrev: () => void;
  onNext: () => void;
  nextLabel: string;
  nextDisabled?: boolean;
}

const shortName = (names: string[]): string => {
  if (!names || names.length === 0) return 'انتخاب جاری';
  return names
    .map((n) => (n || '').split('(')[0].trim())
    .filter(Boolean)
    .slice(0, 2)
    .join('، ');
};

export const LiveMatchBottomBar: React.FC<LiveMatchBottomBarProps> = ({
  currentStep,
  homeoNames,
  hikmatNames,
  allopathyNames,
  naturopathyNames,
  homeoPct = 0,
  hikmatPct = 0,
  allopathyPct = 0,
  naturopathyPct = 0,
  hasDisease,
  onPrev,
  onNext,
  nextLabel,
  nextDisabled = false,
}) => {
  return (
    <div className="fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur border-t border-[#DCE6E1] shadow-[0_-6px_20px_rgba(18,61,51,0.08)] no-print">
      <div className="max-w-3xl mx-auto px-2.5 py-2 space-y-1.5">
        {/* Live Matched Remedy / Herb / Drug / Naturopathy NAMES + Match % */}
        {hasDisease && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-right">
            <div className="rounded-lg bg-[#EEF8F4] border border-[#C6E5D8] py-1 px-2 min-w-0">
              <div className="flex items-center justify-between gap-1 text-[9px] font-bold text-[#1B5548] leading-none">
                <span>ہومیو</span>
                <span dir="ltr" className="font-mono font-black tabular-nums">{homeoPct}%</span>
              </div>
              <div className="text-[11px] font-black text-[#123D33] truncate mt-0.5">
                {shortName(homeoNames)}
              </div>
            </div>

            <div className="rounded-lg bg-[#FEF7EA] border border-[#F5D89B] py-1 px-2 min-w-0">
              <div className="flex items-center justify-between gap-1 text-[9px] font-bold text-[#9A5B13] leading-none">
                <span>حکمت</span>
                <span dir="ltr" className="font-mono font-black tabular-nums">{hikmatPct}%</span>
              </div>
              <div className="text-[11px] font-black text-[#78350F] truncate mt-0.5">
                {shortName(hikmatNames)}
              </div>
            </div>

            <div className="rounded-lg bg-[#EEF4FF] border border-[#C3D8FA] py-1 px-2 min-w-0">
              <div className="flex items-center justify-between gap-1 text-[9px] font-bold text-[#1E40AF] leading-none">
                <span>ایلوپیتھی</span>
                <span dir="ltr" className="font-mono font-black tabular-nums">{allopathyPct}%</span>
              </div>
              <div className="text-[11px] font-black text-[#1E3A8A] truncate mt-0.5">
                {shortName(allopathyNames)}
              </div>
            </div>

            <div className="rounded-lg bg-[#F0FDF4] border border-[#BBF7D0] py-1 px-2 min-w-0">
              <div className="flex items-center justify-between gap-1 text-[9px] font-bold text-[#15803D] leading-none">
                <span>نیچر تھراپی</span>
                <span dir="ltr" className="font-mono font-black tabular-nums">{naturopathyPct}%</span>
              </div>
              <div className="text-[11px] font-black text-[#14532D] truncate mt-0.5">
                {shortName(naturopathyNames)}
              </div>
            </div>
          </div>
        )}

        {/* Navigation Row */}
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onPrev}
            aria-label="واپس"
            className="min-h-[42px] min-w-[44px] px-2.5 rounded-xl bg-[#F2F6F4] hover:bg-[#E4ECE8] border border-[#D4E0DB] text-[#1D4E42] flex items-center justify-center transition-colors"
          >
            <ArrowRight className="w-5 h-5" />
          </button>

          <span className="text-xs sm:text-sm font-extrabold text-[#3D524B] truncate">
            {currentStep === 1
              ? '1. مریض کے کوائف'
              : currentStep === 2
                ? '2. مرض کا انتخاب'
                : '3. علامات و کیفیات'}
          </span>

          <button
            type="button"
            disabled={nextDisabled}
            onClick={onNext}
            className={`min-h-[42px] px-4 rounded-xl text-sm font-extrabold flex items-center gap-1.5 transition-colors whitespace-nowrap ${
              nextDisabled
                ? 'bg-[#BFCFC9] text-white cursor-not-allowed'
                : 'bg-[#1B5548] hover:bg-[#144338] text-white shadow-sm'
            }`}
          >
            <span>{nextLabel}</span>
            <ArrowLeft className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
};
