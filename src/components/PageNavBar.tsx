import React from 'react';
import {ChevronLeft, ChevronRight} from 'lucide-react';

interface PageNavBarProps {
  canGoBack: boolean;
  canGoForward: boolean;
  onGoBack: () => void;
  onGoForward: () => void;
  prevLabelUr?: string;
  nextLabelUr?: string;
}

/**
 * In-page Previous / Next Page navigation buttons rendered alongside top header arrows on every page.
 */
export const PageNavBar: React.FC<PageNavBarProps> = ({
  canGoBack,
  canGoForward,
  onGoBack,
  onGoForward,
  prevLabelUr = 'پچھلا صفحہ',
  nextLabelUr = 'اگلا صفحہ',
}) => (
  <nav
    aria-label="صفحہ نیویگیشن"
    className="max-w-3xl mx-auto px-3 sm:px-4 pt-3 pb-1 flex items-center justify-between gap-2 no-print"
  >
    <button
      type="button"
      onClick={onGoBack}
      disabled={!canGoBack}
      className="min-h-[38px] px-3.5 rounded-xl bg-white hover:bg-[#ECF7F3] disabled:opacity-35 disabled:hover:bg-white border border-[#DCE6E1] text-xs font-black text-[#123D33] inline-flex items-center gap-1.5 shadow-2xs transition-colors"
    >
      <ChevronRight className="w-4 h-4 text-[#1B5548]" />
      <span>{prevLabelUr}</span>
    </button>

    <button
      type="button"
      onClick={onGoForward}
      disabled={!canGoForward}
      className="min-h-[38px] px-3.5 rounded-xl bg-white hover:bg-[#ECF7F3] disabled:opacity-35 disabled:hover:bg-white border border-[#DCE6E1] text-xs font-black text-[#123D33] inline-flex items-center gap-1.5 shadow-2xs transition-colors"
    >
      <span>{nextLabelUr}</span>
      <ChevronLeft className="w-4 h-4 text-[#1B5548]" />
    </button>
  </nav>
);
