import React from 'react';
import {FolderHeart} from 'lucide-react';

interface StepProgressBarProps {
  currentStep: number; // 1..4 inside diagnose mode
  onGoToStep: (step: number) => void;
  canAccessStep: (step: number) => boolean;
  savedCount?: number;
  onOpenSaved?: () => void;
}

const STEPS = [
  {id: 1, label: '1. مریض'},
  {id: 2, label: '2. بیماری'},
  {id: 3, label: '3. علامات'},
  {id: 4, label: '4. نتیجہ'},
];

export const StepProgressBar: React.FC<StepProgressBarProps> = ({
  currentStep,
  onGoToStep,
  canAccessStep,
  savedCount = 0,
  onOpenSaved,
}) => {
  return (
    <div className="sticky top-[56px] z-30 bg-white/95 backdrop-blur border-b border-[#DCE6E1] shadow-xs no-print">
      <div className="max-w-3xl mx-auto px-2 py-1.5 flex items-center gap-1.5">
        <div className="grid grid-cols-4 gap-1 flex-1">
          {STEPS.map((s) => {
            const active = currentStep === s.id;
            const enabled = canAccessStep(s.id);
            return (
              <button
                key={s.id}
                type="button"
                disabled={!enabled}
                onClick={() => enabled && onGoToStep(s.id)}
                className={`min-h-[38px] px-1.5 rounded-xl text-xs sm:text-sm font-extrabold transition-colors whitespace-nowrap truncate ${
                  active
                    ? 'bg-[#1B5548] text-white shadow-xs'
                    : enabled
                      ? 'text-[#1D4E42] hover:bg-[#ECF7F3]'
                      : 'text-[#9BAEA7] cursor-not-allowed'
                }`}
              >
                {s.label}
              </button>
            );
          })}
        </div>
        {onOpenSaved && (
          <button
            type="button"
            onClick={onOpenSaved}
            title="محفوظ کیسز"
            className="min-h-[38px] px-2.5 rounded-xl bg-[#EAF6F1] hover:bg-[#D7EEE5] text-[#1B5548] text-xs font-extrabold flex items-center gap-1 shrink-0"
          >
            <FolderHeart className="w-3.5 h-3.5" />
            <span className="tabular-nums">{savedCount}</span>
          </button>
        )}
      </div>
    </div>
  );
};
