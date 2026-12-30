import React from 'react';
import {
  ChevronDown,
  ChevronUp,
  Headphones,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Square,
  X,
} from 'lucide-react';
import {useQuranAudio} from '../contexts/QuranAudioContext';

function fmt(sec: number): string {
  if (!Number.isFinite(sec) || sec <= 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/**
 * Floating persistent Quran recitation bar rendered at App root.
 * Survives ALL Back/Forward and section navigations; user can expand to read idiomatic Urdu translation or stop anytime.
 */
export const PersistentQuranPlayer: React.FC = () => {
  const q = useQuranAudio();
  if (!q.isVisible || !q.playingSurahMeta) return null;

  return (
    <div
      dir="rtl"
      className="fixed bottom-0 inset-x-0 z-50 px-2 pb-2 pointer-events-none no-print"
    >
      <div className="max-w-3xl mx-auto pointer-events-auto rounded-2xl bg-gradient-to-l from-[#0F362D] to-[#1B5548] text-white border border-[#6EE7B7]/40 shadow-2xl overflow-hidden">
        {/* Expanded panel showing paired idiomatic Urdu translation & mode toggle */}
        {q.isExpanded && (
          <div className="p-3 border-b border-white/15 space-y-2 max-h-60 overflow-y-auto bg-[#0C2B24]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-black text-[#FDE68A]">
                محاوراتی اردو ترجمہ — سورۃ {q.playingSurahMeta.nameUr}
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => q.setLanguageMode('with_urdu')}
                  className={`px-2 py-1 rounded-lg text-[10px] font-bold border ${
                    q.languageMode === 'with_urdu'
                      ? 'bg-[#FDE047] text-[#123D33] border-[#FDE047]'
                      : 'bg-white/10 text-white border-white/20'
                  }`}
                >
                  تلاوت + اردو ترجمہ
                </button>
                <button
                  type="button"
                  onClick={() => q.setLanguageMode('arabic')}
                  className={`px-2 py-1 rounded-lg text-[10px] font-bold border ${
                    q.languageMode === 'arabic'
                      ? 'bg-[#FDE047] text-[#123D33] border-[#FDE047]'
                      : 'bg-white/10 text-white border-white/20'
                  }`}
                >
                  صرف تلاوت
                </button>
              </div>
            </div>

            {q.currentAyahs.length === 0 ? (
              <p className="text-xs text-[#CBEFE2]">
                محاوراتی اردو ترجمہ لوڈ ہو رہا ہے (انٹرنیٹ پر تمام 114 سورتیں دستیاب ہیں)۔
              </p>
            ) : (
              <div className="space-y-1.5">
                {q.currentAyahs.slice(0, 40).map((a) => (
                  <div key={a.numberInSurah} className="rounded-xl bg-white/8 px-2.5 py-2 space-y-0.5">
                    <div className="text-[10px] font-bold text-[#6EE7B7]">آیت {a.numberInSurah}</div>
                    <p className="text-xs leading-6 text-white font-semibold">{a.idiomaticUr}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Compact Control Bar */}
        <div className="p-2.5 space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => q.setExpanded(!q.isExpanded)}
              className="min-w-0 flex-1 flex items-center gap-2 text-right"
            >
              <span className="w-8 h-8 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                <Headphones className="w-4 h-4 text-[#FDE047]" />
              </span>
              <div className="min-w-0">
                <div className="text-xs font-black truncate">
                  {q.scope === 'para' && q.activeParaNumber ? `پارہ ${q.activeParaNumber} · ` : ''}
                  سورۃ {q.playingSurahMeta.nameUr}
                </div>
                <div className="text-[10px] text-[#CBEFE2] truncate">
                  العفاسی · {q.languageMode === 'with_urdu' ? 'تلاوت مع محاوراتی ترجمہ' : 'صرف عربی تلاوت'}
                </div>
              </div>
              {q.isExpanded ? (
                <ChevronDown className="w-4 h-4 text-[#CBEFE2] shrink-0" />
              ) : (
                <ChevronUp className="w-4 h-4 text-[#CBEFE2] shrink-0" />
              )}
            </button>

            <div className="flex items-center gap-1 shrink-0" dir="ltr">
              <button
                type="button"
                aria-label="پچھلا"
                onClick={q.prevTrack}
                className="w-7 h-7 rounded-lg bg-white/12 hover:bg-white/25 flex items-center justify-center"
              >
                <SkipBack className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                aria-label={q.isPlaying ? 'روکیں' : 'چلائیں'}
                onClick={q.togglePlayPause}
                className="w-8 h-8 rounded-xl bg-[#FDE047] text-[#123D33] flex items-center justify-center"
              >
                {q.isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
              <button
                type="button"
                aria-label="اگلا"
                onClick={q.nextTrack}
                className="w-7 h-7 rounded-lg bg-white/12 hover:bg-white/25 flex items-center justify-center"
              >
                <SkipForward className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                aria-label="تلاوت بند کریں"
                title="مکمل بند کریں"
                onClick={q.stopAndClose}
                className="w-7 h-7 rounded-lg bg-rose-500/35 hover:bg-rose-500/55 flex items-center justify-center"
              >
                {q.isPlaying ? <Square className="w-3 h-3" /> : <X className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2" dir="ltr">
            <span className="font-mono text-[9px] text-[#CBEFE2] tabular-nums w-8">{fmt(q.progress)}</span>
            <input
              type="range"
              min={0}
              max={q.duration || 100}
              value={q.progress}
              onChange={(e) => q.seek(Number(e.target.value))}
              className="flex-1 accent-[#FDE047] h-1"
            />
            <span className="font-mono text-[9px] text-[#CBEFE2] tabular-nums w-8 text-right">{fmt(q.duration)}</span>
          </div>
          {q.errorMsg && <div className="text-[10px] font-bold text-[#FDE68A]">{q.errorMsg}</div>}
        </div>
      </div>
    </div>
  );
};
