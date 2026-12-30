import React from 'react';
import {ArrowLeft, ArrowRight, Leaf} from 'lucide-react';

export type AppMode =
  | 'home'
  | 'weather'
  | 'deen'
  | 'mta'
  | 'food'
  | 'diagnose'
  | 'encyclopedia'
  | 'travel'
  | 'uloom'
  | 'tech';

interface HeaderProps {
  mode: AppMode;
  canGoBack?: boolean;
  canGoForward?: boolean;
  onGoBack?: () => void;
  onGoForward?: () => void;
  onGoHome: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  canGoBack = false,
  canGoForward = false,
  onGoBack,
  onGoForward,
  onGoHome,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#1B5548] text-white shadow-md no-print">
      <div className="max-w-4xl mx-auto px-3 py-2.5 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onGoBack}
          disabled={!canGoBack}
          aria-label="پیچھے جائیں"
          title="ایک صفحہ پیچھے"
          className="w-9 h-9 rounded-xl bg-white/14 hover:bg-white/24 disabled:opacity-30 disabled:hover:bg-white/14 border border-white/20 flex items-center justify-center shrink-0 transition-colors"
        >
          <ArrowRight className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={onGoHome}
          className="flex items-center justify-center gap-2 text-white hover:opacity-95 transition-opacity focus:outline-none min-w-0 flex-1"
        >
          <span className="w-7 h-7 rounded-lg bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
            <Leaf className="w-3.5 h-3.5 text-[#D8F3E5]" />
          </span>
          <h1 className="text-[clamp(1rem,2.8vw,1.3rem)] font-extrabold tracking-tight leading-snug text-center break-words">
            ارشد غزالی انسائیکلوپیڈیا
          </h1>
        </button>

        <button
          type="button"
          onClick={onGoForward}
          disabled={!canGoForward}
          aria-label="آگے جائیں"
          title="ایک صفحہ آگے"
          className="w-9 h-9 rounded-xl bg-white/14 hover:bg-white/24 disabled:opacity-30 disabled:hover:bg-white/14 border border-white/20 flex items-center justify-center shrink-0 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
