import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {
  BookOpen,
  BookText,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Copy,
  Loader2,
  Pause,
  Play,
  ScrollText,
  Search,
  Sparkles,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import {useQuranAudio} from '../../contexts/QuranAudioContext';
import {
  fetchHadithSection,
  HadithBookMeta,
  HadithChapterMeta,
  HadithEntry,
  SIHAH_SITTA_BOOKS,
} from '../../data/hadithData';
import {
  fetchSurahWithTranslations,
  OFFLINE_SURAHS,
  QURAN_PARAS,
  QURAN_SURAHS,
  QuranAyahItem,
} from '../../data/quranData';
import {
  ALL_TAFSIRS,
  buildScholarTafsirUr,
  fetchLiveAyahTafsir,
} from '../../data/tafsirData';
import {
  QURANIC_ROOTS,
  TAJWEED_RULES,
  URDU_USED_QURANIC_ROOTS,
} from '../../data/tajweedRootsData';
import {
  buildDetailedPrefixGuide,
  buildMorphologyPatternTable,
  MORPHOLOGY_AFFIX_RULES,
  stripArabicDiacritics,
} from '../../data/quranMorphology';
import {
  QURAN_SCIENCE_ARTICLES,
  QURAN_SCIENCE_CATEGORIES,
} from '../../data/quranScienceData';
import {ARABIC_LEXICON_BOOKS} from '../../data/arabicLexiconData';
import {
  playTajweedExample,
  playTajweedRuleGuide,
  stopTajweedAudio,
} from '../../utils/tajweedAudio';
import {LoadMoreBar} from '../LoadMoreBar';
import {ArabicLexiconPanel} from '../ArabicLexiconPanel';

type MainTab = 'quran' | 'hadith';
type QuranListMode = 'surah' | 'para' | 'tajweed' | 'science' | 'lexicon';
type TajweedSubTab = 'rules' | 'roots';
type RootsSubTab = 'quranic' | 'urdu';
type TranslationView = 'both' | 'literal' | 'idiomatic';

interface QuranHadithHubProps {
  /** When controlled by DeenHub, restricts view strictly to Quran OR Hadith */
  mode?: MainTab;
  onRegisterBack?: (handler: (() => boolean) | null, active: boolean) => void;
}

export const QuranHadithHub: React.FC<QuranHadithHubProps> = ({mode, onRegisterBack}) => {
  const audio = useQuranAudio();
  const [internalTab, setInternalTab] = useState<MainTab>(mode || 'quran');
  const mainTab: MainTab = mode || internalTab;

  /* ---------------- Quran State ---------------- */
  const [listMode, setListMode] = useState<QuranListMode | null>(null);
  const [tajweedSubTab, setTajweedSubTab] = useState<TajweedSubTab>('rules');
  const [rootsSubTab, setRootsSubTab] = useState<RootsSubTab>('quranic');
  const [quranQuery, setQuranQuery] = useState('');
  const [selectedSurahNum, setSelectedSurahNum] = useState<number | null>(null);
  const [selectedParaNum, setSelectedParaNum] = useState<number | null>(null);
  const [translationView, setTranslationView] = useState<TranslationView>('both');
  const [ayahs, setAyahs] = useState<QuranAyahItem[]>([]);
  const [loadingSurah, setLoadingSurah] = useState(false);

  // Per-ayah Tafsir selection state + live book passage cache
  const [openTafsirByAyah, setOpenTafsirByAyah] = useState<Record<number, string>>({});
  const [liveTafsirCache, setLiveTafsirCache] = useState<Record<string, string | null>>({});
  const [loadingTafsirKey, setLoadingTafsirKey] = useState<string | null>(null);

  // Tajweed audio + Morphology guide state
  const [playingTajweedKey, setPlayingTajweedKey] = useState<string | null>(null);
  const [showMorphGuide, setShowMorphGuide] = useState(false);
  const [expandedPrefixRootId, setExpandedPrefixRootId] = useState<string | null>(null);
  const [morphRoot, setMorphRoot] = useState<{rootAr: string; meaningUr: string}>({
    rootAr: 'ع ل م',
    meaningUr: 'جاننا، علم',
  });

  // Quran & Science filter state
  const [scienceCategory, setScienceCategory] = useState<string>('سب');
  const [openScienceId, setOpenScienceId] = useState<string | null>(
    QURAN_SCIENCE_ARTICLES[0]?.id ?? null,
  );

  // Universal +50 pagination counts
  const [surahVisible, setSurahVisible] = useState(50);
  const [ayahVisible, setAyahVisible] = useState(50);
  const [rootsVisible, setRootsVisible] = useState(50);
  const [scienceVisible, setScienceVisible] = useState(50);
  const [chapterVisible, setChapterVisible] = useState(50);
  const [hadithVisible, setHadithVisible] = useState(50);

  /* ---------------- Hadith State (Books -> Sequential Chapters -> Search -> Hadiths) ---------------- */
  const [selectedBook, setSelectedBook] = useState<HadithBookMeta | null>(null);
  const [selectedChapter, setSelectedChapter] = useState<HadithChapterMeta | null>(null);
  const [chapterQuery, setChapterQuery] = useState('');
  const [hadiths, setHadiths] = useState<HadithEntry[]>([]);
  const [loadingHadith, setLoadingHadith] = useState(false);
  const [hadithQuery, setHadithQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      stopTajweedAudio();
    };
  }, []);

  useEffect(() => {
    setSurahVisible(50);
    setRootsVisible(50);
    setScienceVisible(50);
  }, [quranQuery, listMode, tajweedSubTab, rootsSubTab, selectedParaNum, scienceCategory]);

  useEffect(() => {
    setChapterVisible(50);
  }, [selectedBook, chapterQuery]);

  useEffect(() => {
    setHadithVisible(50);
  }, [selectedBook, selectedChapter, hadithQuery]);

  const activeSurahMeta = useMemo(
    () => (selectedSurahNum ? QURAN_SURAHS.find((s) => s.number === selectedSurahNum) || null : null),
    [selectedSurahNum],
  );

  const morphTableRows = useMemo(
    () => buildMorphologyPatternTable(morphRoot.rootAr, morphRoot.meaningUr),
    [morphRoot],
  );

  // Single-step internal back handler
  const canStepBackRef = useRef(false);
  const hasInternalBack = useMemo(() => {
    if (mainTab === 'quran') {
      return Boolean(selectedSurahNum || selectedParaNum || listMode !== null);
    }
    return Boolean(selectedChapter || selectedBook);
  }, [mainTab, selectedSurahNum, selectedParaNum, listMode, selectedChapter, selectedBook]);
  canStepBackRef.current = hasInternalBack;

  const stepBack = useCallback((): boolean => {
    if (mainTab === 'quran') {
      if (selectedSurahNum !== null) {
        setSelectedSurahNum(null);
        return true;
      }
      if (listMode === 'tajweed') {
        if (tajweedSubTab === 'roots') {
          if (rootsSubTab === 'urdu') {
            setRootsSubTab('quranic');
            return true;
          }
          setTajweedSubTab('rules');
          return true;
        }
        setListMode(null);
        setQuranQuery('');
        return true;
      }
      if (selectedParaNum !== null && listMode === 'surah') {
        setSelectedParaNum(null);
        setListMode('para');
        return true;
      }
      if (listMode !== null) {
        setListMode(null);
        setQuranQuery('');
        setSelectedParaNum(null);
        return true;
      }
      return false;
    }

    if (selectedChapter !== null) {
      setSelectedChapter(null);
      return true;
    }
    if (selectedBook !== null) {
      setSelectedBook(null);
      return true;
    }
    return false;
  }, [mainTab, selectedSurahNum, listMode, tajweedSubTab, rootsSubTab, selectedParaNum, selectedChapter, selectedBook]);

  useEffect(() => {
    if (!onRegisterBack) return;
    onRegisterBack(stepBack, hasInternalBack);
    return () => onRegisterBack(null, false);
  }, [onRegisterBack, stepBack, hasInternalBack]);

  // Load Surah ayahs with word-by-word literal + Hazrat Mirza Tahir Ahmad (RA) Urdu translation
  useEffect(() => {
    if (!selectedSurahNum) return;
    let alive = true;
    setOpenTafsirByAyah({});
    setAyahVisible(50);
    const offline = OFFLINE_SURAHS[selectedSurahNum];
    if (offline) setAyahs(offline);
    else setAyahs([]);
    setLoadingSurah(true);
    fetchSurahWithTranslations(selectedSurahNum)
      .then((res) => {
        if (alive && res.length > 0) setAyahs(res);
      })
      .finally(() => {
        if (alive) setLoadingSurah(false);
      });
    return () => {
      alive = false;
    };
  }, [selectedSurahNum]);

  // Load Hadith book chapter (full sequential section with offline fallback)
  useEffect(() => {
    if (!selectedBook || !selectedChapter) return;
    let alive = true;
    setHadiths(selectedBook.sampleHadiths);
    setLoadingHadith(true);
    fetchHadithSection(selectedBook.id, selectedChapter.number)
      .then((list) => {
        if (alive && list.length > 0) setHadiths(list);
      })
      .finally(() => {
        if (alive) setLoadingHadith(false);
      });
    return () => {
      alive = false;
    };
  }, [selectedBook, selectedChapter]);

  const filteredSurahs = useMemo(() => {
    const q = quranQuery.trim().toLowerCase();
    return QURAN_SURAHS.filter((s) => {
      if (selectedParaNum) {
        const para = QURAN_PARAS.find((p) => p.number === selectedParaNum);
        if (para && !para.surahNumbers.includes(s.number)) return false;
      }
      if (!q) return true;
      return (
        s.nameUr.toLowerCase().includes(q) ||
        s.nameAr.includes(q) ||
        s.nameEn.toLowerCase().includes(q) ||
        String(s.number) === q
      );
    });
  }, [quranQuery, selectedParaNum]);

  const filteredParas = useMemo(() => {
    const q = quranQuery.trim().toLowerCase();
    if (!q) return QURAN_PARAS;
    return QURAN_PARAS.filter(
      (p) => p.nameUr.toLowerCase().includes(q) || p.nameAr.includes(q) || String(p.number) === q,
    );
  }, [quranQuery]);

  const filteredTajweedRules = useMemo(() => {
    const q = quranQuery.trim().toLowerCase();
    if (!q) return TAJWEED_RULES;
    return TAJWEED_RULES.filter(
      (r) =>
        r.titleUr.toLowerCase().includes(q) ||
        r.categoryUr.toLowerCase().includes(q) ||
        r.summaryUr.toLowerCase().includes(q) ||
        r.detailsUr.toLowerCase().includes(q) ||
        r.examplesAr.some((ex) => ex.includes(q)),
    );
  }, [quranQuery]);

  const filteredRoots = useMemo(() => {
    const base = rootsSubTab === 'urdu' ? URDU_USED_QURANIC_ROOTS : QURANIC_ROOTS;
    const q = quranQuery.trim().toLowerCase();
    if (!q) return base;
    const cleanQ = stripArabicDiacritics(q).toLowerCase();
    const normalizedQ = cleanQ.replace(/[\s\-_]/g, '');
    return base.filter((r) => {
      const rootClean = stripArabicDiacritics(r.rootAr).replace(/[\s\-_]/g, '');
      const labelCompact = r.rootLabelUr.replace(/[\s\-_]/g, '');
      const matchesBase =
        r.rootAr.includes(q) ||
        r.rootLabelUr.toLowerCase().includes(q) ||
        rootClean.includes(normalizedQ) ||
        labelCompact.includes(normalizedQ) ||
        r.meaningUr.toLowerCase().includes(q) ||
        r.categoryUr.toLowerCase().includes(q) ||
        r.noteUr.toLowerCase().includes(q) ||
        r.quranExamples.some((ex) => stripArabicDiacritics(ex).includes(cleanQ) || ex.includes(q));
      if (matchesBase) return true;
      if (rootsSubTab === 'urdu') {
        return r.urduWords.some((uw) => uw.toLowerCase().includes(q));
      }
      return false;
    });
  }, [quranQuery, rootsSubTab]);

  const filteredScienceArticles = useMemo(() => {
    const q = quranQuery.trim().toLowerCase();
    return QURAN_SCIENCE_ARTICLES.filter((a) => {
      if (scienceCategory !== 'سب' && a.categoryUr !== scienceCategory) return false;
      if (!q) return true;
      return (
        a.titleUr.toLowerCase().includes(q) ||
        a.summaryUr.toLowerCase().includes(q) ||
        a.detailUr.toLowerCase().includes(q) ||
        a.surahRefUr.toLowerCase().includes(q) ||
        a.scienceFieldUr.toLowerCase().includes(q) ||
        a.categoryUr.toLowerCase().includes(q)
      );
    });
  }, [quranQuery, scienceCategory]);

  const displayedSurahs = useMemo(
    () => filteredSurahs.slice(0, surahVisible),
    [filteredSurahs, surahVisible],
  );
  const displayedRoots = useMemo(
    () => filteredRoots.slice(0, rootsVisible),
    [filteredRoots, rootsVisible],
  );
  const displayedScience = useMemo(
    () => filteredScienceArticles.slice(0, scienceVisible),
    [filteredScienceArticles, scienceVisible],
  );

  const filteredChapters = useMemo(() => {
    if (!selectedBook) return [];
    const q = chapterQuery.trim().toLowerCase();
    if (!q) return selectedBook.chapters;
    return selectedBook.chapters.filter(
      (c) => c.titleUr.toLowerCase().includes(q) || String(c.number) === q,
    );
  }, [selectedBook, chapterQuery]);

  const filteredHadiths = useMemo(() => {
    const q = hadithQuery.trim().toLowerCase();
    if (!q) return hadiths;
    return hadiths.filter(
      (h) =>
        h.urdu.toLowerCase().includes(q) ||
        (h.arabic && h.arabic.includes(q)) ||
        h.chapterUr.toLowerCase().includes(q) ||
        h.referenceUr.toLowerCase().includes(q) ||
        String(h.hadithNumber) === q,
    );
  }, [hadiths, hadithQuery]);

  const displayedChapters = useMemo(
    () => filteredChapters.slice(0, chapterVisible),
    [filteredChapters, chapterVisible],
  );
  const displayedHadiths = useMemo(
    () => filteredHadiths.slice(0, hadithVisible),
    [filteredHadiths, hadithVisible],
  );

  const totalHadithChapters = useMemo(
    () => SIHAH_SITTA_BOOKS.reduce((sum, b) => sum + b.chapters.length, 0),
    [],
  );

  const copyText = (id: string, text: string) => {
    void navigator.clipboard?.writeText(text);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
  };

  const toggleAyahTafsir = (ayahNum: number, scholarId: string) => {
    setOpenTafsirByAyah((prev) => {
      if (prev[ayahNum] === scholarId) {
        const next = {...prev};
        delete next[ayahNum];
        return next;
      }
      return {...prev, [ayahNum]: scholarId};
    });

    if (!activeSurahMeta) return;
    const scholar = ALL_TAFSIRS.find((t) => t.id === scholarId);
    if (!scholar) return;
    const cacheKey = `${scholarId}_${activeSurahMeta.number}_${ayahNum}`;
    if (cacheKey in liveTafsirCache) return;

    setLoadingTafsirKey(cacheKey);
    void fetchLiveAyahTafsir(scholar, activeSurahMeta.number, ayahNum)
      .then((text) => {
        setLiveTafsirCache((prev) => ({...prev, [cacheKey]: text}));
      })
      .finally(() => {
        setLoadingTafsirKey((prev) => (prev === cacheKey ? null : prev));
      });
  };

  return (
    <div className="space-y-3.5 text-right">
      {/* Top switch ONLY when rendered standalone without explicit mode */}
      {!mode && (
        <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-[#EEF4F1] border border-[#DCE6E1]">
          <button
            type="button"
            onClick={() => setInternalTab('quran')}
            className={`min-h-[42px] rounded-xl text-xs sm:text-sm font-black flex items-center justify-center gap-1.5 transition-colors ${
              mainTab === 'quran' ? 'bg-[#1B5548] text-white shadow-xs' : 'text-[#2C473E]'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>القرآن الکریم</span>
          </button>
          <button
            type="button"
            onClick={() => setInternalTab('hadith')}
            className={`min-h-[42px] rounded-xl text-xs sm:text-sm font-black flex items-center justify-center gap-1.5 transition-colors ${
              mainTab === 'hadith' ? 'bg-[#1B5548] text-white shadow-xs' : 'text-[#2C473E]'
            }`}
          >
            <ScrollText className="w-4 h-4" />
            <span>احادیثِ مبارکہ</span>
          </button>
        </div>
      )}

      {/* ======================== QURAN VIEW ======================== */}
      {mainTab === 'quran' && (
        <div className="space-y-3">
          {!activeSurahMeta ? (
            listMode === null ? (
              /* Vertical single-column landing list matching Home Page — clicking one hides all others */
              <div className="grid grid-cols-1 gap-2.5">
                {(
                  [
                    {
                      id: 'surah' as const,
                      title: 'سورتیں',
                      subtitle: `${QURAN_SURAHS.length} سورتیں · ترجمہ حضرت مرزا طاہر احمدؒ · تفسیرِ کبیر و ابنِ کثیر`,
                    },
                    {
                      id: 'para' as const,
                      title: 'پارے',
                      subtitle: `${QURAN_PARAS.length} پارے · مکمل تلاوت کے ساتھ`,
                    },
                    {
                      id: 'tajweed' as const,
                      title: 'تجوید',
                      subtitle: `${TAJWEED_RULES.length} قواعد (صرف مستند قاری ادائیگی) · ${QURANIC_ROOTS.length.toLocaleString('en-US')} مادے`,
                    },
                    {
                      id: 'science' as const,
                      title: 'قرآن و سائنس',
                      subtitle: `${QURAN_SCIENCE_ARTICLES.length} تحقیقی مضامین و قرآنی دلائل`,
                    },
                    {
                      id: 'lexicon' as const,
                      title: 'لغات',
                      subtitle: `${ARABIC_LEXICON_BOOKS.length} کلاسیکی کتب (لسان العرب، تاج العروس، القاموس، مقاییس، مفردات، المنجد)`,
                    },
                  ]
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setListMode(item.id);
                      setQuranQuery('');
                      if (item.id === 'surah') setSelectedParaNum(null);
                    }}
                    className="w-full min-h-[64px] px-4 py-3 rounded-2xl border border-[#DCE6E1] hover:border-[#1B5548]/60 bg-white hover:bg-[#F2F9F6] flex items-center justify-between gap-3 text-right transition-all shadow-xs"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-base font-black text-[#123D33]">{item.title}</div>
                      <div className="text-[11px] font-bold text-[#5E736B] mt-0.5 tabular-nums">
                        {item.subtitle}
                      </div>
                    </div>
                    <BookOpen className="w-5 h-5 text-[#1B5548] shrink-0" />
                  </button>
                ))}
              </div>
            ) : (
            <>
              {/* Active Quran Section Header (strict single-focus isolation — other 4 items hidden) */}
              <div className="rounded-2xl bg-white border border-[#DCE6E1] p-3 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setListMode(null);
                    setQuranQuery('');
                    setSelectedParaNum(null);
                  }}
                  className="min-h-[34px] px-3 rounded-xl bg-[#EAF6F1] hover:bg-[#D7EEE5] text-[#123D33] text-xs font-black flex items-center gap-1"
                >
                  <ChevronRight className="w-4 h-4" />
                  <span>قرآن کی فہرست</span>
                </button>
                <div className="text-sm font-black text-[#123D33]">
                  {listMode === 'surah'
                    ? 'سورتیں'
                    : listMode === 'para'
                      ? 'پارے'
                      : listMode === 'tajweed'
                        ? 'تجوید و مادے'
                        : listMode === 'science'
                          ? 'قرآن و سائنس'
                          : 'لغاتِ عربیہ (6 کتب)'}
                </div>
              </div>

              {/* Search Bar */}
              <div className="relative">
                <Search className="w-4 h-4 text-[#5E736B] absolute right-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={quranQuery}
                  onChange={(e) => setQuranQuery(e.target.value)}
                  placeholder={
                    listMode === 'para'
                      ? 'پارہ کا نام یا نمبر تلاش کریں...'
                      : listMode === 'science'
                        ? 'قرآن و سائنس کا موضوع یا سورت تلاش کریں...'
                        : listMode === 'lexicon'
                          ? 'عربی لفظ بغیر اعراب لکھیں (مثلاً: علم، العليم، رحم، مكتوب)...'
                          : listMode === 'tajweed'
                            ? tajweedSubTab === 'rules'
                              ? 'تجوید کا قاعدہ یا مثال تلاش کریں...'
                              : rootsSubTab === 'urdu'
                                ? 'اردو مستعمل لفظ یا قرآنی مادہ تلاش کریں...'
                                : 'قرآنی مادہ (مثلاً ع ل م)، معنی یا قرآنی لفظ تلاش کریں...'
                            : 'سورت کا نام یا نمبر تلاش کریں...'
                  }
                  className="w-full min-h-[40px] pr-9 pl-9 rounded-xl border border-[#CBD9D2] bg-white text-xs sm:text-sm text-[#172824] outline-none focus:border-[#1B5548]"
                />
                {quranQuery && (
                  <button
                    type="button"
                    aria-label="تلاش صاف کریں"
                    onClick={() => setQuranQuery('')}
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#5E736B] hover:bg-[#EAF6F1]"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {selectedParaNum && listMode === 'surah' && (
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedParaNum(null)}
                    className="min-h-[32px] px-3 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-[11px] font-bold"
                  >
                    پارہ {selectedParaNum} کی سورتیں ×
                  </button>
                  <span className="text-[11px] font-bold text-[#52635D] tabular-nums">
                    کل {filteredSurahs.length} سورتیں
                  </span>
                </div>
              )}

              {listMode === 'lexicon' ? (
                <ArabicLexiconPanel tone="light" externalQuery={quranQuery} />
              ) : listMode === 'science' ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                    {QURAN_SCIENCE_CATEGORIES.map((cat) => {
                      const active = scienceCategory === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setScienceCategory(cat)}
                          className={`shrink-0 px-3 py-1.5 rounded-xl border text-xs font-bold transition-colors ${
                            active
                              ? 'bg-[#1B5548] border-[#1B5548] text-white'
                              : 'bg-white border-[#DCE6E1] text-[#123D33] hover:bg-[#F4F8F6]'
                          }`}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>
                  <div className="text-[11px] font-bold text-[#52635D] tabular-nums">
                    کل مضامین: {filteredScienceArticles.length}
                  </div>
                  <div className="space-y-2.5">
                    {displayedScience.map((art) => {
                      const open = openScienceId === art.id;
                      return (
                        <div
                          key={art.id}
                          className="rounded-2xl border border-[#DCE6E1] bg-white overflow-hidden shadow-xs"
                        >
                          <button
                            type="button"
                            onClick={() => setOpenScienceId(open ? null : art.id)}
                            className="w-full p-3.5 text-right flex items-start justify-between gap-2"
                          >
                            <div className="min-w-0 flex-1 space-y-1">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="inline-flex items-center gap-1 text-[10px] font-black px-2 py-0.5 rounded-lg bg-[#EAF6F1] text-[#1B5548]">
                                  <Sparkles className="w-3 h-3" />
                                  {art.categoryUr}
                                </span>
                                <span className="text-[10px] font-bold text-[#52635D]">
                                  {art.surahRefUr}
                                </span>
                              </div>
                              <div className="text-sm font-black text-[#123D33] leading-snug">
                                {art.titleUr}
                              </div>
                              <p className="text-xs text-[#3C564D] leading-relaxed">
                                {art.summaryUr}
                              </p>
                            </div>
                            {open ? (
                              <ChevronUp className="w-4 h-4 shrink-0 text-[#1B5548] mt-1" />
                            ) : (
                              <ChevronDown className="w-4 h-4 shrink-0 text-[#1B5548] mt-1" />
                            )}
                          </button>

                          {open && (
                            <div className="px-3.5 pb-3.5 pt-2 border-t border-[#E6F1EC] space-y-2.5">
                              <div className="rounded-xl bg-[#F4FAF7] border border-[#CFE4DA] p-3 space-y-1.5">
                                <p
                                  dir="rtl"
                                  className="text-lg sm:text-xl font-serif font-bold text-[#0F2F28] leading-[2]"
                                >
                                  {art.arabicVerse}
                                </p>
                                <p className="text-xs font-bold text-[#1B5548] leading-6">
                                  ترجمہ: {art.translationUr}
                                </p>
                              </div>
                              <div className="text-[11px] font-black text-[#123D33]">
                                متعلقہ سائنسی شعبہ: <span className="text-[#1B5548]">{art.scienceFieldUr}</span>
                              </div>
                              <p className="text-xs sm:text-sm text-[#1E332C] leading-7">
                                {art.detailUr}
                              </p>
                              <div className="rounded-xl bg-amber-50 border border-amber-200 p-2.5 text-[11px] text-amber-950 leading-6">
                                <span className="font-black">تاریخی و سائنسی پس منظر: </span>
                                {art.historicalNoteUr}
                              </div>
                              <div className="rounded-xl bg-[#EAF6F1] border border-[#BFE2D2] p-2.5 text-[11px] font-bold text-[#123D33]">
                                حاصلِ کلام: {art.keyTakeawayUr}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                  <LoadMoreBar
                    shown={displayedScience.length}
                    total={filteredScienceArticles.length}
                    step={50}
                    unitUr="مضامین"
                    onLoadMore={() => setScienceVisible((p) => p + 50)}
                  />
                </div>
              ) : listMode === 'tajweed' ? (
                <div className="space-y-3">
                  {/* 2 Sub-tabs inside Tajweed */}
                  <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-[#EEF4F1] border border-[#DCE6E1]">
                    <button
                      type="button"
                      onClick={() => setTajweedSubTab('rules')}
                      className={`min-h-[42px] px-2 py-1.5 rounded-xl text-center transition-colors ${
                        tajweedSubTab === 'rules'
                          ? 'bg-[#1B5548] text-white shadow-xs'
                          : 'text-[#123D33] hover:bg-white/70'
                      }`}
                    >
                      <div className="text-xs font-black">تجوید قواعد و دیگر</div>
                      <div className={`text-[10px] font-bold tabular-nums ${tajweedSubTab === 'rules' ? 'text-[#CBEFE2]' : 'text-[#5E736B]'}`}>
                        {TAJWEED_RULES.length} قواعد · آواز کے ساتھ
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setTajweedSubTab('roots')}
                      className={`min-h-[42px] px-2 py-1.5 rounded-xl text-center transition-colors ${
                        tajweedSubTab === 'roots'
                          ? 'bg-[#1B5548] text-white shadow-xs'
                          : 'text-[#123D33] hover:bg-white/70'
                      }`}
                    >
                      <div className="text-xs font-black">مادے / روٹس قرآنی</div>
                      <div className={`text-[10px] font-bold tabular-nums ${tajweedSubTab === 'roots' ? 'text-[#CBEFE2]' : 'text-[#5E736B]'}`}>
                        {QURANIC_ROOTS.length.toLocaleString('en-US')} مادے
                      </div>
                    </button>
                  </div>

                  {tajweedSubTab === 'rules' ? (
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-[#52635D] tabular-nums">
                        <span>کل قواعد: {filteredTajweedRules.length}</span>
                        <span>صرف مستند قاری / عربی ادائیگی</span>
                      </div>
                      {filteredTajweedRules.map((rule) => {
                        const ruleAudioKey = `rule_${rule.id}`;
                        const isRulePlaying = playingTajweedKey === ruleAudioKey;
                        return (
                          <div
                            key={rule.id}
                            className="rounded-2xl border border-[#DCE6E1] bg-white p-3.5 space-y-2.5 shadow-xs [content-visibility:auto] [contain-intrinsic-size:150px]"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EEF3F0] pb-2">
                              <div className="text-sm sm:text-base font-black text-[#123D33]">{rule.titleUr}</div>
                              <button
                                type="button"
                                onClick={() =>
                                  playTajweedRuleGuide(
                                    ruleAudioKey,
                                    rule.id,
                                    rule.examplesAr,
                                    setPlayingTajweedKey,
                                  )
                                }
                                className={`min-h-[30px] px-3 rounded-lg text-[11px] font-black inline-flex items-center gap-1 transition-colors border shrink-0 ${
                                  isRulePlaying
                                    ? 'bg-amber-400 border-amber-500 text-[#172824]'
                                    : 'bg-[#1B5548] border-[#1B5548] text-white hover:bg-[#144439]'
                                }`}
                              >
                                {isRulePlaying ? (
                                  <>
                                    <Square className="w-3 h-3" />
                                    <span>روکیں</span>
                                  </>
                                ) : (
                                  <>
                                    <Volume2 className="w-3.5 h-3.5" />
                                    <span>ادائیگی سنیں</span>
                                  </>
                                )}
                              </button>
                            </div>

                            {rule.examplesAr.length > 0 && (
                              <div className="flex flex-wrap gap-1.5">
                                {rule.examplesAr.map((ex, i) => {
                                  const exKey = `ex_${rule.id}_${i}`;
                                  const isExPlaying = playingTajweedKey === exKey;
                                  return (
                                    <button
                                      key={i}
                                      type="button"
                                      onClick={() =>
                                        playTajweedExample(exKey, ex, setPlayingTajweedKey)
                                      }
                                      title="صرف عربی ادائیگی سنیں"
                                      className={`px-3 py-1.5 rounded-xl border font-serif text-base sm:text-lg font-bold inline-flex items-center gap-1.5 transition-colors ${
                                        isExPlaying
                                          ? 'bg-amber-100 border-amber-400 text-[#0F2F28]'
                                          : 'bg-[#F5FAF8] border-[#CFE3DA] text-[#0F2F28] hover:bg-[#E4F2EC]'
                                      }`}
                                    >
                                      <span>{ex}</span>
                                      {isExPlaying ? (
                                        <Square className="w-3 h-3 text-amber-700 shrink-0" />
                                      ) : (
                                        <Volume2 className="w-3.5 h-3.5 text-[#1B5548] shrink-0" />
                                      )}
                                    </button>
                                  );
                                })}
                              </div>
                            )}

                            <p className="text-xs font-bold text-[#1B5548] leading-6">{rule.summaryUr}</p>
                            <p className="text-xs sm:text-sm text-[#1E332C] leading-7">{rule.detailsUr}</p>
                            <div className="text-[11px] font-semibold text-[#52635D] pt-1 border-t border-[#F0F5F2]">
                              آسان مشق: {rule.tipUr}
                            </div>
                          </div>
                        );
                      })}
                      {filteredTajweedRules.length === 0 && (
                        <div className="rounded-2xl bg-[#F6FAF8] border border-[#DCE6E1] p-6 text-center text-xs font-bold text-[#52635D]">
                          کوئی تجوید قاعدہ نہیں ملا۔
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {/* 2 Sub-tabs inside مادے / روٹس قرآنی */}
                      <div className="grid grid-cols-2 gap-1.5">
                        <button
                          type="button"
                          onClick={() => setRootsSubTab('quranic')}
                          className={`min-h-[40px] px-2 py-1.5 rounded-xl border text-center transition-colors ${
                            rootsSubTab === 'quranic'
                              ? 'bg-[#123D33] border-[#123D33] text-white'
                              : 'bg-white border-[#DCE6E1] text-[#123D33] hover:bg-[#F4F8F6]'
                          }`}
                        >
                          <div className="text-xs font-black">قرآنی مادے</div>
                          <div className={`text-[10px] font-bold tabular-nums ${rootsSubTab === 'quranic' ? 'text-[#A7F3D0]' : 'text-[#5E736B]'}`}>
                            {QURANIC_ROOTS.length.toLocaleString('en-US')} تمام مادے
                          </div>
                        </button>
                        <button
                          type="button"
                          onClick={() => setRootsSubTab('urdu')}
                          className={`min-h-[40px] px-2 py-1.5 rounded-xl border text-center transition-colors ${
                            rootsSubTab === 'urdu'
                              ? 'bg-[#123D33] border-[#123D33] text-white'
                              : 'bg-white border-[#DCE6E1] text-[#123D33] hover:bg-[#F4F8F6]'
                          }`}
                        >
                          <div className="text-xs font-black">اردو مستعمل</div>
                          <div className={`text-[10px] font-bold tabular-nums ${rootsSubTab === 'urdu' ? 'text-[#A7F3D0]' : 'text-[#5E736B]'}`}>
                            {URDU_USED_QURANIC_ROOTS.length.toLocaleString('en-US')} اردو الفاظ والے
                          </div>
                        </button>
                      </div>

                      {/* Collapsible Morphology / Affix Guide (ا، ی، ن، ت، م، استـ، انـ) */}
                      <div className="rounded-2xl border border-[#BFE2D2] bg-[#F2FBF7] overflow-hidden">
                        <button
                          type="button"
                          onClick={() => setShowMorphGuide((v) => !v)}
                          className="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-right"
                        >
                          <div className="min-w-0">
                            <div className="text-xs sm:text-sm font-black text-[#123D33]">
                              حروفِ زائدہ اور اوزان کا نظام (ا، ی، ن، ت، م، استـ، انـ)
                            </div>
                            <div className="text-[10px] font-bold text-[#1B5548]">
                              مادے سے پہلے یا بعد کون سا حرف لگنے سے کیا معنی بنتا ہے؟ ({MORPHOLOGY_AFFIX_RULES.length} قواعد + عملی جدول)
                            </div>
                          </div>
                          {showMorphGuide ? (
                            <ChevronUp className="w-4 h-4 shrink-0 text-[#123D33]" />
                          ) : (
                            <ChevronDown className="w-4 h-4 shrink-0 text-[#123D33]" />
                          )}
                        </button>

                        {showMorphGuide && (
                          <div className="px-3.5 pb-3.5 pt-2 border-t border-[#CBE7DA] space-y-3 bg-white/80">
                            {/* Interactive Root Pattern Table */}
                            <div className="rounded-xl border border-[#DCE6E1] bg-white p-2.5 space-y-2">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-xs font-black text-[#123D33]">
                                  عملی ساخت برائے مادہ: <span className="font-serif text-base text-[#1B5548]">{morphRoot.rootAr}</span>
                                </span>
                                <span className="text-[10px] font-bold text-[#52635D]">
                                  (بنیادی معنی: {morphRoot.meaningUr})
                                </span>
                              </div>
                              {morphTableRows.length > 0 && (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                                  {morphTableRows.map((row, idx) => (
                                    <div
                                      key={idx}
                                      className="rounded-lg bg-[#F5FAF8] border border-[#DCE6E1] px-2.5 py-1.5 flex items-center justify-between gap-2"
                                    >
                                      <div className="min-w-0">
                                        <span className="font-serif text-sm font-black text-[#0F2F28] ml-1.5">
                                          {row.sampleAr}
                                        </span>
                                        <span className="text-[10px] font-bold text-[#1B5548]">
                                          {row.meaningUr}
                                        </span>
                                      </div>
                                      <span className="text-[9px] font-bold text-[#5E736B] shrink-0 text-left">
                                        {row.labelUr} · {row.patternAr}
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>

                            {/* Affix rules */}
                            <div className="space-y-2">
                              {MORPHOLOGY_AFFIX_RULES.map((aff) => (
                                <div
                                  key={aff.id}
                                  className="rounded-xl border border-[#DCE6E1] bg-white p-2.5 space-y-1.5"
                                >
                                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                                    <span className="text-xs font-black text-[#123D33]">
                                      {aff.markerUr} — <span className="font-serif text-[#1B5548]">{aff.patternAr}</span>
                                    </span>
                                    <span className="text-[9px] font-bold px-2 py-0.5 rounded-lg bg-[#EAF6F1] text-[#1B5548]">
                                      {aff.positionUr}
                                    </span>
                                  </div>
                                  <div className="text-[11px] font-black text-[#1B5548]">
                                    تبدیلی: {aff.meaningShiftUr}
                                  </div>
                                  <p className="text-[11px] text-[#284A3F] leading-6">
                                    {aff.detailUr}
                                  </p>
                                  <div className="flex flex-wrap gap-1 pt-0.5">
                                    {aff.examples.map((ex, i) => (
                                      <span
                                        key={i}
                                        className="px-2 py-0.5 rounded-lg bg-[#F5FAF8] border border-[#DCE6E1] text-[10px] font-bold text-[#123D33]"
                                      >
                                        <span className="font-serif text-xs ml-1">{ex.wordAr}</span>
                                        ({ex.meaningUr})
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="text-[11px] font-bold text-[#52635D] tabular-nums">
                        کل نتائج: {filteredRoots.length.toLocaleString('en-US')} · دکھائے جا رہے ہیں: {displayedRoots.length.toLocaleString('en-US')}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {displayedRoots.map((root) => (
                          <div
                            key={root.id}
                            className="rounded-2xl border border-[#DCE6E1] bg-white p-3.5 space-y-2 shadow-xs [content-visibility:auto] [contain-intrinsic-size:170px]"
                          >
                            <div className="flex items-start justify-between gap-2 border-b border-[#EEF3F0] pb-1.5">
                              <div>
                                <div className="text-lg font-serif font-black text-[#0F2F28] tracking-wide">
                                  {root.rootAr}
                                </div>
                                <div className="text-[11px] font-bold text-[#1B5548]">
                                  {root.categoryUr} · تقریباً {root.occurrencesApprox.toLocaleString('en-US')} بار
                                </div>
                              </div>
                              <div className="flex flex-col items-end gap-1 shrink-0">
                                <span className="text-[10px] font-black px-2 py-0.5 rounded-lg bg-[#EAF6F1] text-[#123D33]">
                                  {root.rootLabelUr}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setMorphRoot({rootAr: root.rootAr, meaningUr: root.meaningUr});
                                    setShowMorphGuide(true);
                                  }}
                                  className="text-[9px] font-black px-1.5 py-0.5 rounded-md border border-[#9CD5BE] bg-[#F2FBF7] text-[#123D33] hover:bg-[#DFF3EA]"
                                >
                                  ساخت دیکھیں
                                </button>
                              </div>
                            </div>

                            <div className="text-xs sm:text-sm font-black text-[#123D33]">
                              بنیادی معنی: {root.meaningUr}
                            </div>

                            {/* Every derived Quranic word with its individual Urdu meaning */}
                            {root.quranForms && root.quranForms.length > 0 && (
                              <div className="space-y-1">
                                <div className="text-[10px] font-black text-[#52635D]">
                                  قرآنی الفاظ اور ان کے معانی:
                                </div>
                                <div className="space-y-1">
                                  {root.quranForms.map((f, i) => (
                                    <div
                                      key={i}
                                      className="rounded-lg bg-[#F5FAF8] border border-[#DCE6E1] px-2.5 py-1 flex items-start justify-between gap-2"
                                    >
                                      <span className="font-serif text-sm font-black text-[#0F2F28] shrink-0">
                                        {f.wordAr}
                                      </span>
                                      <span className="text-[11px] font-bold text-[#1B5548] text-left leading-snug">
                                        {f.meaningUr}
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* STRICTLY show Urdu-used words ONLY inside the 'urdu' tab */}
                            {rootsSubTab === 'urdu' && root.urduWords.length > 0 && (
                              <div className="space-y-1 pt-1 border-t border-[#F0F5F2]">
                                <div className="text-[10px] font-black text-[#1B5548]">
                                  اردو میں مستعمل الفاظ:
                                </div>
                                <div className="flex flex-wrap gap-1">
                                  {root.urduWords.map((uw, i) => (
                                    <span
                                      key={i}
                                      className="px-2 py-0.5 rounded-lg text-[11px] font-bold bg-[#1B5548] text-white"
                                    >
                                      {uw}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}

                            <button
                              type="button"
                              onClick={() =>
                                setExpandedPrefixRootId((prev) => (prev === root.id ? null : root.id))
                              }
                              className="w-full min-h-[34px] px-2.5 rounded-xl bg-[#F2FBF7] hover:bg-[#E2F4EC] border border-[#BFE2D2] text-[11px] font-black text-[#123D33] flex items-center justify-between gap-1.5"
                            >
                              <span>حروفِ زائدہ کی تفصیل (ا، ی، ن، ت، م، استـ، انـ لگنے سے معنی)</span>
                              {expandedPrefixRootId === root.id ? (
                                <ChevronUp className="w-3.5 h-3.5 shrink-0" />
                              ) : (
                                <ChevronDown className="w-3.5 h-3.5 shrink-0" />
                              )}
                            </button>

                            {expandedPrefixRootId === root.id && (
                              <div className="space-y-1.5 pt-1">
                                {buildDetailedPrefixGuide(root.rootAr, root.meaningUr).map((item, idx) => (
                                  <div
                                    key={idx}
                                    className="rounded-xl bg-[#F7FCF9] border border-[#D4E8DF] p-2.5 space-y-1"
                                  >
                                    <div className="flex flex-wrap items-center justify-between gap-1">
                                      <span className="text-[10px] font-black text-[#1B5548]">
                                        {item.affixLabelUr}
                                      </span>
                                      <span className="font-serif text-sm font-black text-[#0F2F28]">
                                        {item.wordAr}
                                      </span>
                                    </div>
                                    <div className="text-[11px] font-extrabold text-[#123D33]">
                                      مطلب: {item.meaningUr}
                                    </div>
                                    <p className="text-[10px] text-[#35554A] leading-5">
                                      {item.explanationUr}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            )}

                            <p className="text-[11px] text-[#52635D] leading-6 pt-1 border-t border-[#F0F5F2]">
                              {root.noteUr}
                            </p>
                          </div>
                        ))}
                      </div>

                      {filteredRoots.length === 0 && (
                        <div className="rounded-2xl bg-[#F6FAF8] border border-[#DCE6E1] p-6 text-center text-xs font-bold text-[#52635D]">
                          کوئی قرآنی مادہ نہیں ملا۔
                        </div>
                      )}

                      <LoadMoreBar
                        shown={displayedRoots.length}
                        total={filteredRoots.length}
                        step={50}
                        unitUr="مادے"
                        onLoadMore={() => setRootsVisible((p) => p + 50)}
                      />
                    </div>
                  )}
                </div>
              ) : listMode === 'para' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {filteredParas.map((p) => {
                    const isActivePara =
                      audio.scope === 'para' && audio.activeParaNumber === p.number && audio.isPlaying;
                    return (
                      <div
                        key={p.number}
                        className="rounded-2xl border border-[#DCE6E1] bg-white p-3 flex items-center justify-between gap-2 hover:border-[#1B5548]/50 transition-colors [content-visibility:auto] [contain-intrinsic-size:68px]"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedParaNum(p.number);
                            setListMode('surah');
                          }}
                          className="flex-1 min-w-0 text-right flex items-center gap-2.5"
                        >
                          <span className="w-9 h-9 rounded-xl bg-[#EAF6F1] text-[#1B5548] font-mono text-xs font-black flex items-center justify-center shrink-0 tabular-nums">
                            {p.number}
                          </span>
                          <div className="min-w-0">
                            <div className="text-sm font-black text-[#123D33] truncate">
                              پارہ {p.number}: {p.nameUr}
                            </div>
                            <div className="text-[11px] text-[#52635D]">
                              {p.nameAr} · {p.surahNumbers.length} سورتیں شامل
                            </div>
                          </div>
                        </button>
                        <button
                          type="button"
                          aria-label={`پارہ ${p.number} کی تلاوت`}
                          title="اس پارے کی مکمل تلاوت چلائیں"
                          onClick={() => (isActivePara ? audio.togglePlayPause() : audio.playPara(p.number))}
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                            isActivePara
                              ? 'bg-[#F59E0B] text-[#172824]'
                              : 'bg-[#1B5548] hover:bg-[#144439] text-white'
                          }`}
                        >
                          {isActivePara ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-2.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {displayedSurahs.map((s) => {
                      const isThisPlaying = audio.playingSurahNumber === s.number && audio.isPlaying;
                      return (
                        <div
                          key={s.number}
                          className="rounded-2xl border border-[#DCE6E1] bg-white p-3 flex items-center justify-between gap-2 hover:border-[#1B5548]/50 transition-colors"
                        >
                          <button
                            type="button"
                            onClick={() => setSelectedSurahNum(s.number)}
                            className="flex-1 min-w-0 text-right flex items-center gap-2.5"
                          >
                            <span className="w-9 h-9 rounded-xl bg-[#EAF6F1] text-[#1B5548] font-mono text-xs font-black flex items-center justify-center shrink-0 tabular-nums">
                              {s.number}
                            </span>
                            <div className="min-w-0">
                              <div className="text-sm font-black text-[#123D33] truncate">
                                {s.nameUr}{' '}
                                <span className="text-xs font-bold text-[#1B5548]">({s.nameAr})</span>
                              </div>
                              <div className="text-[11px] text-[#52635D]">
                                {s.revelationUr} · {s.ayahs} آیات · پارہ {s.paraStart}
                              </div>
                            </div>
                          </button>
                          <button
                            type="button"
                            aria-label={`سورۃ ${s.nameUr} کی تلاوت چلائیں`}
                            title="تلاوت: مشاری راشد العفاسی"
                            onClick={() => (isThisPlaying ? audio.togglePlayPause() : audio.playSurah(s.number))}
                            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                              isThisPlaying
                                ? 'bg-[#F59E0B] text-[#172824]'
                                : 'bg-[#1B5548] hover:bg-[#144439] text-white'
                            }`}
                          >
                            {isThisPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                  <LoadMoreBar
                    shown={displayedSurahs.length}
                    total={filteredSurahs.length}
                    step={50}
                    unitUr="سورتیں"
                    onLoadMore={() => setSurahVisible((p) => p + 50)}
                  />
                </div>
              )}
            </>
            )
          ) : (
            <div className="space-y-3">
              {/* Focused Surah Reader Header */}
              <div className="rounded-2xl bg-white border border-[#DCE6E1] p-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedSurahNum(null)}
                    className="min-h-[34px] px-2.5 rounded-xl bg-[#F3F6F4] hover:bg-[#E2EBE7] text-[#1B5548] text-xs font-black flex items-center gap-1"
                  >
                    <ChevronRight className="w-4 h-4" />
                    <span>سورتیں</span>
                  </button>
                  <div className="text-sm font-black text-[#123D33]">
                    سورۃ {activeSurahMeta.nameUr} ({activeSurahMeta.nameAr})
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    audio.playingSurahNumber === activeSurahMeta.number
                      ? audio.togglePlayPause()
                      : audio.playSurah(activeSurahMeta.number)
                  }
                  aria-label="تلاوت"
                  className="w-9 h-9 rounded-xl bg-[#1B5548] hover:bg-[#144439] text-white flex items-center justify-center shrink-0"
                >
                  {audio.playingSurahNumber === activeSurahMeta.number && audio.isPlaying ? (
                    <Pause className="w-4 h-4" />
                  ) : (
                    <Play className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Translation Mode Toggle */}
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    {id: 'both', label: 'لفظی + محاوراتی دونوں'},
                    {id: 'literal', label: 'صرف لفظی (المُنجِد)'},
                    {id: 'idiomatic', label: 'صرف محاوراتی ترجمہ'},
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setTranslationView(m.id)}
                    className={`min-h-[32px] px-3 rounded-xl border text-xs font-bold ${
                      translationView === m.id
                        ? 'bg-[#1B5548] border-[#1B5548] text-white'
                        : 'bg-white border-[#DCE6E1] text-[#2C473E]'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              {loadingSurah && ayahs.length === 0 ? (
                <div className="rounded-2xl bg-white border border-[#DCE6E1] p-8 flex flex-col items-center gap-2 text-xs font-bold text-[#1B5548]">
                  <Loader2 className="w-6 h-6 animate-spin" />
                  <span>قرآنی آیات اور ترجمہ لوڈ ہو رہا ہے...</span>
                </div>
              ) : ayahs.length === 0 ? (
                <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-xs font-bold text-amber-900 text-center">
                  اس سورت کا مکمل متن ڈاؤن لوڈ کرنے کے لیے انٹرنیٹ کنکشن درکار ہے؛ ڈاؤن لوڈ ہونے کے بعد یہ خودکار آف لائن محفوظ ہو جاتی ہے (سورۃ الفاتحہ، الاخلاص، الفلق اور الناس پہلے سے محفوظ ہیں)۔
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="text-[11px] font-bold text-[#52635D] tabular-nums">
                    کل آیات: {ayahs.length} · ترجمہ: حضرت خلیفۃ المسیح الرابع مرزا طاہر احمدؒ
                  </div>
                  {ayahs.slice(0, ayahVisible).map((a) => {
                    const copyKey = `q_${activeSurahMeta.number}_${a.numberInSurah}`;
                    const fullCopyText = `${a.arabic}\nلفظی: ${a.literalUr}\nترجمہ (حضرت مرزا طاہر احمدؒ): ${a.idiomaticUr}\n(سورۃ ${activeSurahMeta.nameUr}، آیت ${a.numberInSurah})`;
                    const selectedTafsirId = openTafsirByAyah[a.numberInSurah];
                    const selectedScholar = selectedTafsirId
                      ? ALL_TAFSIRS.find((t) => t.id === selectedTafsirId)
                      : undefined;
                    const liveCacheKey = selectedScholar
                      ? `${selectedScholar.id}_${activeSurahMeta.number}_${a.numberInSurah}`
                      : '';
                    const liveBookText = liveCacheKey ? liveTafsirCache[liveCacheKey] : undefined;
                    const isTafsirLoading = Boolean(liveCacheKey && loadingTafsirKey === liveCacheKey);
                    const tafsirContent = selectedScholar
                      ? buildScholarTafsirUr(selectedScholar, activeSurahMeta, a, liveBookText)
                      : null;

                    return (
                      <div
                        key={a.numberInSurah}
                        className="rounded-2xl bg-white border border-[#DCE6E1] p-3.5 space-y-2.5 shadow-xs"
                      >
                        <div className="flex items-center justify-between gap-2 border-b border-[#EEF3F0] pb-1.5">
                          <span className="px-2 py-0.5 rounded-lg bg-[#EAF6F1] text-[#1B5548] text-[11px] font-black tabular-nums">
                            آیت {a.numberInSurah}
                          </span>
                          <button
                            type="button"
                            onClick={() => copyText(copyKey, fullCopyText)}
                            className="min-h-[26px] px-2 rounded-lg bg-[#F3F6F4] hover:bg-[#E2EBE7] text-[#1B5548] text-[10px] font-bold flex items-center gap-1"
                          >
                            {copiedId === copyKey ? (
                              <Check className="w-3 h-3" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                            <span>{copiedId === copyKey ? 'کاپی ہو گیا' : 'کاپی'}</span>
                          </button>
                        </div>

                        <p className="text-xl sm:text-2xl leading-[2.1] font-bold text-[#0F2F28] text-right font-serif">
                          {a.arabic}
                        </p>

                        {(translationView === 'both' || translationView === 'literal') && (
                          <div className="rounded-xl bg-[#F6FAF8] border border-[#DCE6E1] p-2.5 space-y-2">
                            <div className="text-[10px] font-black text-[#1B5548]">
                              لفظی ترجمہ (المُنجِد انداز):
                            </div>
                            {a.words && a.words.length > 0 ? (
                              <div className="flex flex-wrap gap-1.5">
                                {a.words.map((w, idx) => (
                                  <div
                                    key={idx}
                                    className="rounded-lg bg-white border border-[#DCE6E1] px-2 py-1 text-center"
                                  >
                                    <div className="text-sm font-bold text-[#0F2F28] font-serif leading-snug">
                                      {w.ar}
                                    </div>
                                    <div className="text-[10px] font-semibold text-[#1B5548] leading-tight">
                                      {w.literalUr}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <p className="text-xs text-[#2C473E] leading-6">{a.literalUr}</p>
                            )}
                          </div>
                        )}

                        {(translationView === 'both' || translationView === 'idiomatic') && (
                          <div className="space-y-0.5">
                            <div className="text-[10px] font-black text-[#1B5548]">
                              محاوراتی اردو ترجمہ (حضرت خلیفۃ المسیح الرابع مرزا طاہر احمدؒ):
                            </div>
                            <p className="text-sm text-[#172824] leading-7 font-semibold">
                              {a.idiomaticUr}
                            </p>
                          </div>
                        )}

                        {/* Exactly 2 Tafsirs (Ibn Kathir & Tafsir-e-Kabir) — Strict single-focus isolation */}
                        <div className="pt-2 border-t border-[#E6EEEA] space-y-2">
                          {!selectedTafsirId ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                              {ALL_TAFSIRS.map((t) => (
                                <button
                                  key={t.id}
                                  type="button"
                                  onClick={() => toggleAyahTafsir(a.numberInSurah, t.id)}
                                  className="px-3 py-2.5 rounded-xl border text-right transition-colors bg-[#F4F8F6] hover:bg-[#E4EFEA] border-[#D3E1DA] text-[#173D34]"
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="text-xs font-black">{t.bookUr}</span>
                                    <BookText className="w-3.5 h-3.5 shrink-0 opacity-80" />
                                  </div>
                                  <div className="text-[10px] font-bold mt-0.5 text-[#52635D]">
                                    {t.scholarUr}
                                  </div>
                                </button>
                              ))}
                            </div>
                          ) : (
                            selectedScholar && (
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-black text-[#1B5548]">
                                  منتخب تفسیر: {selectedScholar.bookUr}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => toggleAyahTafsir(a.numberInSurah, selectedScholar.id)}
                                  className="min-h-[30px] px-2.5 rounded-lg bg-[#EAF6F1] hover:bg-[#D5ECE3] border border-[#BFE2D2] text-[11px] font-black text-[#123D33]"
                                >
                                  دونوں تفاسیر دیکھیں
                                </button>
                              </div>
                            )
                          )}

                          {tafsirContent && selectedScholar && (
                            <div className="rounded-xl bg-[#F2FBF7] border border-[#9CD5BE] p-3.5 space-y-2.5">
                              <div className="flex items-start justify-between gap-2 border-b border-[#CDEAE0] pb-2">
                                <div>
                                  <div className="text-xs sm:text-sm font-black text-[#123D33]">
                                    {tafsirContent.headingUr}
                                  </div>
                                  <div className="text-[10px] font-bold text-[#1B5548] mt-0.5">
                                    {tafsirContent.takeawayUr}
                                  </div>
                                </div>
                                <button
                                  type="button"
                                  aria-label="بند کریں"
                                  onClick={() => toggleAyahTafsir(a.numberInSurah, selectedScholar.id)}
                                  className="w-6 h-6 rounded-lg bg-white border border-[#C6E5D8] flex items-center justify-center text-[#1B5548] shrink-0"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              </div>

                              {isTafsirLoading && (
                                <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#1B5548]">
                                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                  <span>اردو کتابی متن حاصل ہو رہا ہے...</span>
                                </div>
                              )}

                              <div
                                dir="rtl"
                                className="whitespace-pre-line text-xs sm:text-sm text-[#1E332C] leading-8 text-right"
                              >
                                {tafsirContent.bookPassageUr}
                              </div>

                              {tafsirContent.scholarlyAnalysisUr && (
                                <p className="whitespace-pre-line text-xs sm:text-sm text-[#243E35] leading-8 pt-2 border-t border-[#CDEAE0]">
                                  {tafsirContent.scholarlyAnalysisUr}
                                </p>
                              )}

                              <div className="text-[10px] text-[#52635D]">
                                {tafsirContent.sourceNoteUr}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                  <LoadMoreBar
                    shown={Math.min(ayahVisible, ayahs.length)}
                    total={ayahs.length}
                    step={50}
                    unitUr="آیات"
                    onLoadMore={() => setAyahVisible((p) => p + 50)}
                  />
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ======================== HADITH (SIHAH SITTA): Books -> Sequential Chapters -> Search -> Hadiths ======================== */}
      {mainTab === 'hadith' && (
        <div className="space-y-3">
          {/* LEVEL 1: Books List */}
          {!selectedBook && (
            <div className="space-y-2.5">
              <div className="text-[11px] font-bold text-[#52635D] tabular-nums">
                کل {SIHAH_SITTA_BOOKS.length} کتبِ حدیث · {totalHadithChapters} ابواب
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {SIHAH_SITTA_BOOKS.map((book) => (
                  <button
                    key={book.id}
                    type="button"
                    onClick={() => {
                      setSelectedBook(book);
                      setSelectedChapter(null);
                      setChapterQuery('');
                      setHadithQuery('');
                    }}
                    className="rounded-2xl bg-white border border-[#DCE6E1] hover:border-[#1B5548]/60 p-4 text-right space-y-1 shadow-xs transition-colors"
                  >
                    <div className="text-base font-black text-[#123D33]">{book.titleUr}</div>
                    <div className="text-xs font-bold text-[#1B5548]">{book.authorUr}</div>
                    <div className="text-[10px] font-bold text-[#5E736B] tabular-nums">
                      {book.chapters.length} ابواب
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* LEVEL 2: Sequential Chapters 1..N (ابواب کی مکمل فہرست) + Chapter Search Box */}
          {selectedBook && !selectedChapter && (
            <div className="space-y-3">
              <div className="rounded-2xl bg-white border border-[#DCE6E1] p-3 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedBook(null)}
                  className="min-h-[34px] px-2.5 rounded-xl bg-[#F3F6F4] hover:bg-[#E2EBE7] text-[#1B5548] text-xs font-black flex items-center gap-1"
                >
                  <ChevronRight className="w-4 h-4" />
                  <span>کتبِ حدیث</span>
                </button>
                <div className="text-sm font-black text-[#123D33]">
                  {selectedBook.titleUr}
                </div>
              </div>

              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#5E736B] absolute right-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={chapterQuery}
                  onChange={(e) => setChapterQuery(e.target.value)}
                  placeholder="باب کا نام یا نمبر تلاش کریں (مثلاً: الایمان، نماز، زکوٰۃ، الطب یا 35)..."
                  className="w-full min-h-[38px] pr-8 pl-3 rounded-xl border border-[#CBD9D2] bg-white text-xs text-[#172824] outline-none focus:border-[#1B5548]"
                />
              </div>

              <div className="text-[11px] font-bold text-[#52635D] tabular-nums">
                کل ابواب: {filteredChapters.length}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {displayedChapters.map((ch) => (
                  <button
                    key={ch.number}
                    type="button"
                    onClick={() => {
                      setSelectedChapter(ch);
                      setHadithQuery('');
                    }}
                    className="rounded-2xl bg-white border border-[#DCE6E1] hover:border-[#1B5548]/60 p-3 flex items-center gap-2.5 text-right shadow-xs transition-colors"
                  >
                    <span className="w-8 h-8 rounded-xl bg-[#EAF6F1] text-[#1B5548] font-mono text-xs font-black flex items-center justify-center shrink-0 tabular-nums">
                      {ch.number}
                    </span>
                    <span className="text-xs sm:text-sm font-black text-[#123D33]">{ch.titleUr}</span>
                  </button>
                ))}
              </div>
              <LoadMoreBar
                shown={displayedChapters.length}
                total={filteredChapters.length}
                step={50}
                unitUr="ابواب"
                onLoadMore={() => setChapterVisible((p) => p + 50)}
              />
            </div>
          )}

          {/* LEVEL 3: Search Box + Complete Hadiths inside selected Chapter */}
          {selectedBook && selectedChapter && (
            <div className="space-y-3">
              <div className="rounded-2xl bg-white border border-[#DCE6E1] p-3 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedChapter(null)}
                  className="min-h-[34px] px-2.5 rounded-xl bg-[#F3F6F4] hover:bg-[#E2EBE7] text-[#1B5548] text-xs font-black flex items-center gap-1"
                >
                  <ChevronRight className="w-4 h-4" />
                  <span>ابواب</span>
                </button>
                <div className="min-w-0">
                  <div className="text-sm font-black text-[#123D33] truncate">
                    باب {selectedChapter.number}: {selectedChapter.titleUr}
                  </div>
                  <div className="text-[11px] text-[#52635D]">
                    {selectedBook.titleUr} · کل احادیث: {filteredHadiths.length}
                  </div>
                </div>
              </div>

              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#5E736B] absolute right-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={hadithQuery}
                  onChange={(e) => setHadithQuery(e.target.value)}
                  placeholder="اس باب میں حدیث یا حدیث نمبر تلاش کریں..."
                  className="w-full min-h-[38px] pr-8 pl-3 rounded-xl border border-[#CBD9D2] bg-white text-xs text-[#172824] outline-none focus:border-[#1B5548]"
                />
              </div>

              {loadingHadith && (
                <div className="text-[11px] font-bold text-[#1B5548] flex items-center gap-1.5">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>باب نمبر {selectedChapter.number} کی تمام احادیث لوڈ ہو رہی ہیں...</span>
                </div>
              )}

              <div className="space-y-2.5">
                {displayedHadiths.map((h) => {
                  const cid = `hd_${selectedBook.id}_${selectedChapter.number}_${h.hadithNumber}`;
                  const copyPayload = `${h.arabic ? h.arabic + '\n' : ''}${h.urdu}\n(${h.referenceUr})`;
                  return (
                    <div
                      key={cid}
                      className="rounded-2xl bg-white border border-[#DCE6E1] p-3.5 space-y-2 shadow-xs [content-visibility:auto] [contain-intrinsic-size:140px]"
                    >
                      <div className="flex items-center justify-between gap-2 border-b border-[#EEF3F0] pb-1.5">
                        <span className="text-[11px] font-black text-[#1B5548]">{h.chapterUr}</span>
                        <button
                          type="button"
                          onClick={() => copyText(cid, copyPayload)}
                          className="min-h-[28px] px-2.5 rounded-lg bg-[#EAF6F1] hover:bg-[#D7EEE5] text-[#1B5548] text-[11px] font-bold flex items-center gap-1 shrink-0"
                        >
                          {copiedId === cid ? (
                            <Check className="w-3 h-3" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                          <span>{copiedId === cid ? 'کاپی ہو گیا' : 'کاپی کریں'}</span>
                        </button>
                      </div>
                      {h.arabic && (
                        <p className="text-lg font-serif font-bold text-[#0F2F28] leading-[1.9] text-right">
                          {h.arabic}
                        </p>
                      )}
                      <p className="text-sm text-[#172824] leading-7">{h.urdu}</p>
                      <div className="text-[11px] font-bold text-[#60736C]">{h.referenceUr}</div>
                    </div>
                  );
                })}
              </div>
              <LoadMoreBar
                shown={displayedHadiths.length}
                total={filteredHadiths.length}
                step={50}
                unitUr="احادیث"
                onLoadMore={() => setHadithVisible((p) => p + 50)}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
};
