import React from 'react';
import {ChevronDown} from 'lucide-react';

interface LoadMoreBarProps {
  shown: number;
  total: number;
  step?: number;
  unitUr?: string;
  onLoadMore: () => void;
  tone?: 'light' | 'dark';
}

export const LoadMoreBar: React.FC<LoadMoreBarProps> = ({
  shown,
  total,
  step = 50,
  unitUr = 'نتائج',
  onLoadMore,
  tone = 'light',
}) => {
  if (total <= 0) return null;
  const remaining = Math.max(0, total - shown);
  const nextBatch = Math.min(step, remaining);

  if (remaining <= 0) {
    return (
      <div
        className={`text-center text-[11px] font-bold py-2 tabular-nums ${
          tone === 'dark' ? 'text-white/70' : 'text-[#52635D]'
        }`}
      >
        تمام {total.toLocaleString()} {unitUr} دکھائے جا رہے ہیں۔
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-1.5 pt-2 pb-1">
      <div
        className={`text-[11px] font-bold tabular-nums ${
          tone === 'dark' ? 'text-emerald-200/90' : 'text-[#52635D]'
        }`}
      >
        دکھائے جا رہے ہیں: {shown.toLocaleString()} از {total.toLocaleString()} {unitUr}
      </div>
      <button
        type="button"
        onClick={onLoadMore}
        className={`min-h-[42px] px-5 py-2 rounded-2xl text-xs sm:text-sm font-black inline-flex items-center justify-center gap-2 transition-colors shadow-xs border ${
          tone === 'dark'
            ? 'bg-emerald-500/20 hover:bg-emerald-500/30 border-emerald-300/40 text-white'
            : 'bg-[#EAF6F1] hover:bg-[#D5ECE2] border-[#9CD5BE] text-[#123D33]'
        }`}
      >
        <ChevronDown className="w-4 h-4 shrink-0" />
        <span className="tabular-nums">
          مزید {nextBatch.toLocaleString()} دکھائیں (باقی: {remaining.toLocaleString()})
        </span>
      </button>
    </div>
  );
};
