import React, {createContext, useCallback, useContext, useEffect, useMemo, useRef, useState} from 'react';
import {
  fetchSurahWithTranslations,
  getAlafasySurahAudioUrl,
  getAlafasySurahFallbackUrl,
  OFFLINE_SURAHS,
  QURAN_PARAS,
  QURAN_SURAHS,
  QuranAyahItem,
  SurahMeta,
} from '../data/quranData';

export type PlayScope = 'surah' | 'para';
export type AudioLanguageMode = 'arabic' | 'with_urdu';

interface QuranAudioState {
  scope: PlayScope | null;
  activeParaNumber: number | null;
  playingSurahNumber: number | null;
  playingSurahMeta: SurahMeta | null;
  languageMode: AudioLanguageMode;
  isPlaying: boolean;
  isExpanded: boolean;
  isVisible: boolean;
  progress: number;
  duration: number;
  errorMsg: string;
  currentAyahs: QuranAyahItem[];
  playSurah: (surahNumber: number) => void;
  playPara: (paraNumber: number) => void;
  togglePlayPause: () => void;
  stopAndClose: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  seek: (sec: number) => void;
  setExpanded: (v: boolean) => void;
  setLanguageMode: (m: AudioLanguageMode) => void;
}

const QuranAudioContext = createContext<QuranAudioState | null>(null);

function getUrduTranslationSurahUrl(surahNumber: number): string {
  // Authentic Urdu translation full-surah audio (Islamic Network / Fateh Muhammad Jalandhry / Shamshad Ali Khan)
  return `https://cdn.islamic.network/quran/audio-surah/128/ur.khan/${surahNumber}.mp3`;
}

export const QuranAudioProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [scope, setScope] = useState<PlayScope | null>(null);
  const [activeParaNumber, setActiveParaNumber] = useState<number | null>(null);
  const [playingSurahNumber, setPlayingSurahNumber] = useState<number | null>(null);
  const [languageMode, setLanguageMode] = useState<AudioLanguageMode>('with_urdu');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isExpanded, setExpanded] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');
  const [usingFallback, setUsingFallback] = useState(false);
  const [phase, setPhase] = useState<'arabic' | 'urdu'>('arabic');
  const [currentAyahs, setCurrentAyahs] = useState<QuranAyahItem[]>([]);

  const playingSurahMeta = useMemo(
    () => (playingSurahNumber ? QURAN_SURAHS.find((s) => s.number === playingSurahNumber) || null : null),
    [playingSurahNumber],
  );

  // Load idiomatic Urdu translation text whenever active surah changes
  useEffect(() => {
    if (!playingSurahNumber) {
      setCurrentAyahs([]);
      return;
    }
    let alive = true;
    const offline = OFFLINE_SURAHS[playingSurahNumber];
    if (offline) setCurrentAyahs(offline);
    fetchSurahWithTranslations(playingSurahNumber)
      .then((res) => {
        if (alive && res.length > 0) setCurrentAyahs(res);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [playingSurahNumber]);

  const loadAndPlayUrl = useCallback((url: string) => {
    window.setTimeout(() => {
      const el = audioRef.current;
      if (!el) return;
      el.src = url;
      el.load();
      el.play()
        .then(() => {
          setIsPlaying(true);
          setErrorMsg('');
        })
        .catch(() => {
          setIsPlaying(false);
          setErrorMsg('تلاوت چلانے کے لیے دوبارہ پلے دبائیں یا انٹرنیٹ چیک کریں۔');
        });
    }, 30);
  }, []);

  const startSurahInternal = useCallback(
    (surahNum: number, nextScope: PlayScope, paraNum: number | null) => {
      const safeNum = Math.max(1, Math.min(114, surahNum));
      setScope(nextScope);
      setActiveParaNumber(paraNum);
      setPlayingSurahNumber(safeNum);
      setIsVisible(true);
      setProgress(0);
      setDuration(0);
      setErrorMsg('');
      setUsingFallback(false);
      setPhase('arabic');
      loadAndPlayUrl(getAlafasySurahAudioUrl(safeNum));
    },
    [loadAndPlayUrl],
  );

  const playSurah = useCallback(
    (surahNumber: number) => {
      startSurahInternal(surahNumber, 'surah', null);
    },
    [startSurahInternal],
  );

  const playPara = useCallback(
    (paraNumber: number) => {
      const para = QURAN_PARAS.find((p) => p.number === paraNumber);
      if (!para) return;
      startSurahInternal(para.startSurah, 'para', para.number);
    },
    [startSurahInternal],
  );

  const nextTrack = useCallback(() => {
    if (!playingSurahNumber) return;
    if (scope === 'para' && activeParaNumber) {
      const para = QURAN_PARAS.find((p) => p.number === activeParaNumber);
      if (para) {
        const idx = para.surahNumbers.indexOf(playingSurahNumber);
        if (idx >= 0 && idx < para.surahNumbers.length - 1) {
          startSurahInternal(para.surahNumbers[idx + 1], 'para', activeParaNumber);
          return;
        }
        // Para completed -> auto-advance to next Para!
        if (activeParaNumber < 30) {
          const nextPara = QURAN_PARAS.find((p) => p.number === activeParaNumber + 1);
          if (nextPara) {
            startSurahInternal(nextPara.startSurah, 'para', nextPara.number);
            return;
          }
        }
      }
    }
    if (playingSurahNumber < 114) {
      startSurahInternal(playingSurahNumber + 1, 'surah', null);
    } else {
      startSurahInternal(1, 'surah', null);
    }
  }, [activeParaNumber, playingSurahNumber, scope, startSurahInternal]);

  const prevTrack = useCallback(() => {
    if (!playingSurahNumber) return;
    if (scope === 'para' && activeParaNumber) {
      const para = QURAN_PARAS.find((p) => p.number === activeParaNumber);
      if (para) {
        const idx = para.surahNumbers.indexOf(playingSurahNumber);
        if (idx > 0) {
          startSurahInternal(para.surahNumbers[idx - 1], 'para', activeParaNumber);
          return;
        }
        if (activeParaNumber > 1) {
          const prevPara = QURAN_PARAS.find((p) => p.number === activeParaNumber - 1);
          if (prevPara) {
            startSurahInternal(prevPara.startSurah, 'para', prevPara.number);
            return;
          }
        }
      }
    }
    if (playingSurahNumber > 1) {
      startSurahInternal(playingSurahNumber - 1, 'surah', null);
    }
  }, [activeParaNumber, playingSurahNumber, scope, startSurahInternal]);

  const togglePlayPause = useCallback(() => {
    const el = audioRef.current;
    if (!el || !playingSurahNumber) return;
    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
    } else {
      setErrorMsg('');
      el.play()
        .then(() => setIsPlaying(true))
        .catch(() => setErrorMsg('تلاوت چلانے کے لیے انٹرنیٹ کنکشن درکار ہے۔'));
    }
  }, [isPlaying, playingSurahNumber]);

  const stopAndClose = useCallback(() => {
    const el = audioRef.current;
    if (el) {
      el.pause();
      el.removeAttribute('src');
      el.load();
    }
    setIsPlaying(false);
    setIsVisible(false);
    setExpanded(false);
    setPlayingSurahNumber(null);
    setScope(null);
    setActiveParaNumber(null);
    setProgress(0);
    setDuration(0);
    setErrorMsg('');
  }, []);

  const seek = useCallback((sec: number) => {
    setProgress(sec);
    if (audioRef.current) audioRef.current.currentTime = sec;
  }, []);

  const handleEnded = useCallback(() => {
    // If "with_urdu" mode is selected and Arabic recitation just finished, try playing Urdu translation audio; otherwise advance immediately!
    if (languageMode === 'with_urdu' && phase === 'arabic' && playingSurahNumber) {
      setPhase('urdu');
      setUsingFallback(false);
      loadAndPlayUrl(getUrduTranslationSurahUrl(playingSurahNumber));
      return;
    }
    // Auto-play next Surah / Para when finished
    nextTrack();
  }, [languageMode, loadAndPlayUrl, nextTrack, phase, playingSurahNumber]);

  const handleError = useCallback(() => {
    const el = audioRef.current;
    if (!el || !playingSurahNumber) return;
    if (phase === 'urdu') {
      // If Urdu translation audio endpoint fails, move straight to next track cleanly
      nextTrack();
      return;
    }
    if (!usingFallback) {
      setUsingFallback(true);
      loadAndPlayUrl(getAlafasySurahFallbackUrl(playingSurahNumber));
    } else {
      setIsPlaying(false);
      setErrorMsg('اس وقت تلاوت کا آڈیو سرور دستیاب نہیں۔');
    }
  }, [loadAndPlayUrl, nextTrack, phase, playingSurahNumber, usingFallback]);

  const value = useMemo<QuranAudioState>(
    () => ({
      scope,
      activeParaNumber,
      playingSurahNumber,
      playingSurahMeta,
      languageMode,
      isPlaying,
      isExpanded,
      isVisible,
      progress,
      duration,
      errorMsg,
      currentAyahs,
      playSurah,
      playPara,
      togglePlayPause,
      stopAndClose,
      nextTrack,
      prevTrack,
      seek,
      setExpanded,
      setLanguageMode,
    }),
    [
      scope,
      activeParaNumber,
      playingSurahNumber,
      playingSurahMeta,
      languageMode,
      isPlaying,
      isExpanded,
      isVisible,
      progress,
      duration,
      errorMsg,
      currentAyahs,
      playSurah,
      playPara,
      togglePlayPause,
      stopAndClose,
      nextTrack,
      prevTrack,
      seek,
    ],
  );

  return (
    <QuranAudioContext.Provider value={value}>
      {/* Single global persistent audio element — never unmounts on route/page navigation */}
      <audio
        ref={audioRef}
        preload="none"
        onTimeUpdate={(e) => setProgress(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onEnded={handleEnded}
        onError={handleError}
      />
      {children}
    </QuranAudioContext.Provider>
  );
};

export function useQuranAudio(): QuranAudioState {
  const ctx = useContext(QuranAudioContext);
  if (!ctx) throw new Error('useQuranAudio must be used inside QuranAudioProvider');
  return ctx;
}
