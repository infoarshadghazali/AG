import React, {useEffect, useMemo, useState} from 'react';
import {
  BookOpen,
  BookText,
  Check,
  ChevronRight,
  Copy,
  Headphones,
  Loader2,
  Pause,
  Play,
  ScrollText,
  Search,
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
  CLASSICAL_TAFSIRS,
  fetchLiveAyahTafsir,
  MODERN_TAFSIRS,
} from '../../data/tafsirData';

type MainTab = 'quran' | 'hadith';
type QuranListMode = 'surah' | 'para';
type TranslationView = 'both' | 'literal' | 'idiomatic';

interface QuranHadithHubProps {
  /** When controlled by DeenHub, restricts view strictly to Quran OR Hadith */
  mode?: MainTab;
}

export const QuranHadithHub: React.FC<QuranHadithHubProps> = ({mode}) => {
  const audio = useQuranAudio();
  const [internalTab, setInternalTab] = useState<MainTab>(mode || 'quran');
  const mainTab: MainTab = mode || internalTab;

  /* ---------------- Quran State ---------------- */
  const [listMode, setListMode] = useState<QuranListMode>('surah');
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

  /* ---------------- Hadith State (Books -> Sequential Chapters -> Search -> Hadiths) ---------------- */
  const [selectedBook, setSelectedBook] = useState<HadithBookMeta | null>(null);
  const [selectedChapter, setSelectedChapter] = useState<HadithChapterMeta | null>(null);
  const [chapterQuery, setChapterQuery] = useState('');
  const [hadiths, setHadiths] = useState<HadithEntry[]>([]);
  const [loadingHadith, setLoadingHadith] = useState(false);
  const [hadithQuery, setHadithQuery] = useState('');
  const [visibleHadithCount, setVisibleHadithCount] = useState(40);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeSurahMeta = useMemo(
    () => (selectedSurahNum ? QURAN_SURAHS.find((s) => s.number === selectedSurahNum) || null : null),
    [selectedSurahNum],
  );

  // Load Surah ayahs with word-by-word Al-Munjid + idiomatic Urdu
  useEffect(() => {
    if (!selectedSurahNum) return;
    let alive = true;
    setOpenTafsirByAyah({});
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
    setVisibleHadithCount(40);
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

  const visibleHadiths = useMemo(
    () => filteredHadiths.slice(0, visibleHadithCount),
    [filteredHadiths, visibleHadithCount],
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
            <span>القرآن الکریم (10 تفاسیر)</span>
          </button>
          <button
            type="button"
            onClick={() => setInternalTab('hadith')}
            className={`min-h-[42px] rounded-xl text-xs sm:text-sm font-black flex items-center justify-center gap-1.5 transition-colors ${
              mainTab === 'hadith' ? 'bg-[#1B5548] text-white shadow-xs' : 'text-[#2C473E]'
            }`}
          >
            <ScrollText className="w-4 h-4" />
            <span>صحاحِ ستہ (احادیث)</span>
          </button>
        </div>
      )}

      {/* ======================== QURAN VIEW ======================== */}
      {mainTab === 'quran' && (
        <div className="space-y-3">
          {!activeSurahMeta ? (
            <>
              {/* Audio Mode Bar (only inside Quran directory) */}
              <div className="rounded-xl bg-[#EEF8F4] border border-[#C6E5D8] px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-[#144B3F]">
                <span className="flex items-center gap-1.5">
                  <Headphones className="w-3.5 h-3.5 shrink-0" />
                  تلاوت مشاری راشد العفاسی — صفحہ بدلنے پر بند نہیں ہوتی
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => audio.setLanguageMode('with_urdu')}
                    className={`px-2 py-0.5 rounded-lg border ${
                      audio.languageMode === 'with_urdu'
                        ? 'bg-[#1B5548] border-[#1B5548] text-white'
                        : 'bg-white border-[#B6DDD0] text-[#144B3F]'
                    }`}
                  >
                    مع محاوراتی ترجمہ
                  </button>
                  <button
                    type="button"
                    onClick={() => audio.setLanguageMode('arabic')}
                    className={`px-2 py-0.5 rounded-lg border ${
                      audio.languageMode === 'arabic'
                        ? 'bg-[#1B5548] border-[#1B5548] text-white'
                        : 'bg-white border-[#B6DDD0] text-[#144B3F]'
                    }`}
                  >
                    صرف تلاوت
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setListMode('surah');
                      setSelectedParaNum(null);
                    }}
                    className={`min-h-[34px] px-3 rounded-xl text-xs font-extrabold border ${
                      listMode === 'surah'
                        ? 'bg-[#1B5548] border-[#1B5548] text-white'
                        : 'bg-white border-[#DCE6E1] text-[#2C473E]'
                    }`}
                  >
                    سورتیں (114)
                  </button>
                  <button
                    type="button"
                    onClick={() => setListMode('para')}
                    className={`min-h-[34px] px-3 rounded-xl text-xs font-extrabold border ${
                      listMode === 'para'
                        ? 'bg-[#1B5548] border-[#1B5548] text-white'
                        : 'bg-white border-[#DCE6E1] text-[#2C473E]'
                    }`}
                  >
                    پارے (30)
                  </button>
                  {selectedParaNum && (
                    <button
                      type="button"
                      onClick={() => setSelectedParaNum(null)}
                      className="min-h-[34px] px-2.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-[11px] font-bold"
                    >
                      پارہ {selectedParaNum} ×
                    </button>
                  )}
                </div>

                <div className="relative flex-1 min-w-[160px] max-w-xs">
                  <Search className="w-3.5 h-3.5 text-[#5E736B] absolute right-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={quranQuery}
                    onChange={(e) => setQuranQuery(e.target.value)}
                    placeholder="سورت یا پارہ تلاش کریں..."
                    className="w-full min-h-[36px] pr-8 pl-3 rounded-xl border border-[#CBD9D2] bg-white text-xs text-[#172824] outline-none focus:border-[#1B5548]"
                  />
                </div>
              </div>

              {listMode === 'para' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {filteredParas.map((p) => {
                    const isActivePara =
                      audio.scope === 'para' && audio.activeParaNumber === p.number && audio.isPlaying;
                    return (
                      <div
                        key={p.number}
                        className="rounded-2xl border border-[#DCE6E1] bg-white p-3 flex items-center justify-between gap-2 hover:border-[#1B5548]/50 transition-colors"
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
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[560px] overflow-y-auto pl-0.5">
                  {filteredSurahs.map((s) => {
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
              )}
            </>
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
                  <div>
                    <div className="text-sm font-black text-[#123D33]">
                      سورۃ {activeSurahMeta.nameUr} ({activeSurahMeta.nameAr})
                    </div>
                    <div className="text-[11px] text-[#52635D]">
                      {activeSurahMeta.revelationUr} · {activeSurahMeta.ayahs} آیات · 10 مستند تفاسیر (5 قدیم، 5 جدید)
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    audio.playingSurahNumber === activeSurahMeta.number
                      ? audio.togglePlayPause()
                      : audio.playSurah(activeSurahMeta.number)
                  }
                  className="min-h-[36px] px-3 rounded-xl bg-[#1B5548] hover:bg-[#144439] text-white text-xs font-black flex items-center gap-1.5"
                >
                  {audio.playingSurahNumber === activeSurahMeta.number && audio.isPlaying ? (
                    <Pause className="w-3.5 h-3.5" />
                  ) : (
                    <Play className="w-3.5 h-3.5" />
                  )}
                  <span>تلاوت (العفاسی)</span>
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
                  {ayahs.map((a) => {
                    const copyKey = `q_${activeSurahMeta.number}_${a.numberInSurah}`;
                    const fullCopyText = `${a.arabic}\nلفظی: ${a.literalUr}\nمحاوراتی: ${a.idiomaticUr}\n(سورۃ ${activeSurahMeta.nameUr}، آیت ${a.numberInSurah})`;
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
                            <div className="text-[10px] font-black text-[#60736C]">
                              محاوراتی اردو ترجمہ:
                            </div>
                            <p className="text-sm text-[#172824] leading-7 font-semibold">
                              {a.idiomaticUr}
                            </p>
                          </div>
                        )}

                        {/* Top 5 Classical + Top 5 Modern Tafsirs (with Book + Author Name) directly under EVERY Ayah */}
                        <div className="pt-2 border-t border-[#E6EEEA] space-y-2">
                          <div className="flex items-center gap-1.5 text-[11px] font-black text-[#1B5548]">
                            <BookText className="w-3.5 h-3.5 shrink-0" />
                            <span>اس آیت کی 10 مستند اردو تفاسیر (کتاب اور مصنف کے نام کے ساتھ):</span>
                          </div>

                          <div className="space-y-2">
                            <div className="text-[10px] font-extrabold text-[#52635D]">
                              5 قدیم (کلاسیکی) تفاسیر:
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                              {CLASSICAL_TAFSIRS.map((t, idx) => {
                                const active = selectedTafsirId === t.id;
                                return (
                                  <button
                                    key={t.id}
                                    type="button"
                                    onClick={() => toggleAyahTafsir(a.numberInSurah, t.id)}
                                    className={`px-2.5 py-2 rounded-xl border text-right transition-colors ${
                                      active
                                        ? 'bg-[#1B5548] border-[#1B5548] text-white'
                                        : 'bg-[#F4F8F6] hover:bg-[#E4EFEA] border-[#D3E1DA] text-[#173D34]'
                                    }`}
                                  >
                                    <div className="text-[11px] font-black leading-snug">
                                      {idx + 1}. {t.bookUr}
                                    </div>
                                    <div className={`text-[10px] font-bold mt-0.5 ${active ? 'text-[#CBEFE2]' : 'text-[#52635D]'}`}>
                                      مصنف: {t.scholarUr}
                                    </div>
                                  </button>
                                );
                              })}
                            </div>

                            <div className="text-[10px] font-extrabold text-[#52635D] pt-0.5">
                              5 جدید (معاصر) تفاسیر:
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                              {MODERN_TAFSIRS.map((t, idx) => {
                                const active = selectedTafsirId === t.id;
                                return (
                                  <button
                                    key={t.id}
                                    type="button"
                                    onClick={() => toggleAyahTafsir(a.numberInSurah, t.id)}
                                    className={`px-2.5 py-2 rounded-xl border text-right transition-colors ${
                                      active
                                        ? 'bg-[#123D33] border-[#123D33] text-white'
                                        : 'bg-[#F8FAF9] hover:bg-[#E8F1ED] border-[#D3E1DA] text-[#173D34]'
                                    }`}
                                  >
                                    <div className="text-[11px] font-black leading-snug">
                                      {idx + 6}. {t.bookUr}
                                    </div>
                                    <div className={`text-[10px] font-bold mt-0.5 ${active ? 'text-[#CBEFE2]' : 'text-[#52635D]'}`}>
                                      مصنف: {t.scholarUr}
                                    </div>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {tafsirContent && selectedScholar && (
                            <div className="rounded-xl bg-[#F2FBF7] border border-[#9CD5BE] p-3.5 space-y-2.5">
                              <div className="flex items-start justify-between gap-2 border-b border-[#CDEAE0] pb-2">
                                <div>
                                  <div className="text-xs sm:text-sm font-black text-[#123D33]">
                                    {tafsirContent.headingUr}
                                  </div>
                                  <div className="text-[10px] font-bold text-[#1B5548] mt-0.5">
                                    {selectedScholar.methodologyUr}
                                  </div>
                                </div>
                                <button
                                  type="button"
                                  aria-label="تفسیر بند کریں"
                                  onClick={() => toggleAyahTafsir(a.numberInSurah, selectedScholar.id)}
                                  className="w-6 h-6 rounded-lg bg-white border border-[#C6E5D8] flex items-center justify-center text-[#1B5548] shrink-0"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              </div>

                              {isTafsirLoading && (
                                <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#1B5548]">
                                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                  <span>اردو کتابی متن حاصل کر کے محفوظ کیا جا رہا ہے...</span>
                                </div>
                              )}

                              <div className="rounded-lg bg-white border border-[#CDEAE0] p-2.5 space-y-1">
                                <div className="text-[10px] font-black text-[#1B5548]">
                                  لفظ بہ لفظ اردو تفسیری بنیاد:
                                </div>
                                <div className="text-xs font-semibold text-[#172824] leading-7">
                                  {tafsirContent.wordByWordUr}
                                </div>
                              </div>

                              <div
                                dir="rtl"
                                className="whitespace-pre-line text-xs sm:text-sm text-[#1E332C] leading-7 text-right"
                              >
                                {tafsirContent.bookPassageUr}
                              </div>

                              {tafsirContent.scholarlyAnalysisUr && (
                                <div className="rounded-lg bg-white/80 border border-[#CBE8DD] p-2.5 space-y-1">
                                  <div className="text-[10px] font-black text-[#1B5548]">
                                    مفصل اردو تفسیری تشریح:
                                  </div>
                                  <p className="whitespace-pre-line text-xs text-[#243E35] leading-6">
                                    {tafsirContent.scholarlyAnalysisUr}
                                  </p>
                                </div>
                              )}

                              <div className="text-[11px] font-bold text-[#1B5548]">
                                {tafsirContent.takeawayUr}
                              </div>
                              <div className="text-[10px] text-[#52635D]">
                                {tafsirContent.sourceNoteUr}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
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
                  className="rounded-2xl bg-white border border-[#DCE6E1] hover:border-[#1B5548]/60 p-4 text-right space-y-1.5 shadow-xs transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-base font-black text-[#123D33]">{book.titleUr}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#EAF6F1] text-[#1B5548]">
                      {book.totalHadithsUr}
                    </span>
                  </div>
                  <div className="text-xs font-bold text-[#1B5548]">{book.authorUr}</div>
                  <p className="text-xs text-[#4A6058] leading-6">{book.descriptionUr}</p>
                  <div className="text-[11px] font-bold text-[#1B5548] pt-1">
                    تمام {book.chapters.length} سلسلہ وار ابواب دیکھیں ←
                  </div>
                </button>
              ))}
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
                  <span>صحاحِ ستہ</span>
                </button>
                <div>
                  <div className="text-sm font-black text-[#123D33]">
                    {selectedBook.titleUr} — مکمل {selectedBook.chapters.length} ابواب
                  </div>
                  <div className="text-[11px] text-[#52635D]">
                    {selectedBook.authorUr} · باب 1 تا {selectedBook.chapters.length} (بغیر کسی وقفے کے)
                  </div>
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[540px] overflow-y-auto pl-0.5">
                {filteredChapters.map((ch) => (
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
                  onChange={(e) => {
                    setHadithQuery(e.target.value);
                    setVisibleHadithCount(40);
                  }}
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
                {visibleHadiths.map((h) => {
                  const cid = `hd_${selectedBook.id}_${selectedChapter.number}_${h.hadithNumber}`;
                  const copyPayload = `${h.arabic ? h.arabic + '\n' : ''}${h.urdu}\n(${h.referenceUr})`;
                  return (
                    <div
                      key={cid}
                      className="rounded-2xl bg-white border border-[#DCE6E1] p-3.5 space-y-2 shadow-xs"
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

              {filteredHadiths.length > visibleHadithCount && (
                <div className="flex justify-center pt-1">
                  <button
                    type="button"
                    onClick={() => setVisibleHadithCount((c) => c + 40)}
                    className="min-h-[40px] px-5 rounded-xl bg-[#1B5548] hover:bg-[#144439] text-white text-xs font-black shadow-xs"
                  >
                    مزید احادیث دکھائیں (باقی {filteredHadiths.length - visibleHadithCount})
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
