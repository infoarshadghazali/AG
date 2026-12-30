import {ChevronDown, ChevronUp, Filter, RotateCcw, Search, X} from 'lucide-react';
import {useEffect, useMemo, useState} from 'react';
import {DISEASE_CATEGORIES} from '../data/diseaseCategories';
import {ALL_DISEASES, TOTAL_COMBINED_ENTRIES_COUNT} from '../data/diseases';
import {Disease, DiseaseCategoryId, SubDisease} from '../data/types';
import {getVisibleDiseasesForPage3} from '../utils/diseaseFilter';
import {LoadMoreBar} from './LoadMoreBar';

interface Page3DiseaseSearchProps {
  selectedDiseaseId: string;
  selectedSubDiseaseIds: string[];
  coOccurringDiseaseIds: string[];
  onToggleMainDisease: (disease: Disease) => void;
  onToggleSubDisease: (disease: Disease, sub: SubDisease) => void;
  onToggleCoOccurring: (diseaseId: string) => void;
  onClear?: () => void;
  onBack?: () => void;
  onNext?: () => void;
}

const QUICK_SEARCH_CHIPS = [
  'سر درد',
  'دانت درد',
  'مردوں کی بیماریاں',
  'عورتوں کی بیماریاں',
  'پیپ',
  'بخار',
  'کھانسی',
  'معدہ',
  'جوڑ',
  'پتھری',
  'خارش',
  'بواسیر',
  'شوگر',
  'نیند',
];

export function Page3DiseaseSearch({
  selectedDiseaseId,
  selectedSubDiseaseIds,
  coOccurringDiseaseIds,
  onToggleMainDisease,
  onToggleSubDisease,
  onToggleCoOccurring,
  onClear,
}: Page3DiseaseSearchProps) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<DiseaseCategoryId | 'all'>('all');
  const [browseAllOverride, setBrowseAllOverride] = useState(false);
  const [expandedIds, setExpandedIds] = useState<string[]>(
    selectedDiseaseId ? [selectedDiseaseId] : [],
  );
  const [visibleSubsCount, setVisibleSubsCount] = useState(50);
  const [visibleDiseasesCount, setVisibleDiseasesCount] = useState(50);

  useEffect(() => {
    setVisibleSubsCount(50);
    setVisibleDiseasesCount(50);
  }, [query, activeCategory, browseAllOverride, selectedDiseaseId]);

  useEffect(() => {
    if (selectedDiseaseId) {
      setExpandedIds((prev) =>
        prev.includes(selectedDiseaseId) ? prev : [...prev, selectedDiseaseId],
      );
    }
  }, [selectedDiseaseId]);

  const normalizedQuery = query.trim().toLowerCase();

  const {
    visibleDiseases: filteredDiseases,
    isStrictRelatedMode,
    primaryDisease: selectedPrimary,
  } = useMemo(
    () =>
      getVisibleDiseasesForPage3({
        diseases: ALL_DISEASES,
        query,
        activeCategory,
        selectedDiseaseId,
        coOccurringDiseaseIds,
        browseAllOverride,
      }),
    [query, activeCategory, selectedDiseaseId, coOccurringDiseaseIds, browseAllOverride],
  );

  const directMatchingSubs = useMemo(() => {
    if (!normalizedQuery) return [];
    const results: {disease: Disease; sub: SubDisease}[] = [];
    const seenSub = new Set<string>();
    const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
    ALL_DISEASES.forEach((d) => {
      const catText = `${d.name} ${d.englishName} ${d.keywords.join(' ')}`.toLowerCase();
      const catMatches = tokens.every((tok) => catText.includes(tok));
      d.subDiseases.forEach((sub) => {
        if (seenSub.has(sub.id)) return;
        const subText = `${sub.name} ${sub.englishName} ${sub.summary} ${d.name}`.toLowerCase();
        const subMatches = tokens.every((tok) => subText.includes(tok));
        if (catMatches || subMatches) {
          seenSub.add(sub.id);
          results.push({disease: d, sub});
        }
      });
    });
    return results;
  }, [normalizedQuery]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const handleSelectMainDisease = (disease: Disease) => {
    const isAlreadyPrimary = selectedDiseaseId === disease.id;
    onToggleMainDisease(disease);
    if (!isAlreadyPrimary) {
      setBrowseAllOverride(false);
      setQuery('');
      setActiveCategory('all');
      setExpandedIds((prev) =>
        prev.includes(disease.id) ? prev : [...prev, disease.id],
      );
    }
  };

  const handleSelectSubDisease = (disease: Disease, sub: SubDisease) => {
    onToggleSubDisease(disease, sub);
    setBrowseAllOverride(false);
    setExpandedIds((prev) =>
      prev.includes(disease.id) ? prev : [...prev, disease.id],
    );
  };

  const handleClearAll = () => {
    setQuery('');
    setActiveCategory('all');
    setBrowseAllOverride(false);
    setExpandedIds([]);
    if (onClear) onClear();
  };

  return (
    <section className="animate-enter mx-auto max-w-4xl px-3 py-4 pb-8 sm:px-5 sm:py-5">
      <div className="mb-3 flex items-start justify-between gap-2">
        <div>
          <p className="text-[11px] font-bold text-[#1B5548]">مرحلہ 2 از 4</p>
          <h2 className="text-xl font-black text-[#172824] sm:text-2xl">
            بیماری اور ذیلی قسم منتخب کریں
          </h2>
          {selectedSubDiseaseIds.length > 0 ? (
            <p className="tabular-nums mt-0.5 text-[11px] font-bold text-[#1B5548]">
              منتخب ذیلی بیماریاں: {selectedSubDiseaseIds.length}
            </p>
          ) : !selectedDiseaseId ? (
            <p className="mt-0.5 text-[11px] font-semibold text-[#865115]">
              کم از کم ایک بیماری یا ذیلی قسم منتخب کریں۔
            </p>
          ) : null}
        </div>
        <button
          type="button"
          onClick={handleClearAll}
          className="min-h-[30px] px-2 py-1 rounded-lg border border-[#D4E0DB] bg-white hover:bg-[#E7EFEA] text-[#355348] text-[11px] font-bold flex items-center gap-1 shrink-0 transition-colors"
        >
          <RotateCcw className="w-3 h-3" />
          <span>سلیکشن کلئیر کریں</span>
        </button>
      </div>

      {/* Search Card */}
      <div className="rounded-2xl border border-[#DCE4DF] bg-white p-3 shadow-xs sm:p-4">
        <div className="relative">
          <Search className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1B5548]" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setBrowseAllOverride(false);
            }}
            placeholder="بیماری یا علامت لکھیں — مثلاً: سر درد، دانت درد، بخار، شوگر..."
            className="min-h-[46px] w-full rounded-xl border border-[#DCE4DF] bg-[#F3F6F4]/70 py-2 pl-10 pr-10 text-sm text-[#172824] outline-none transition-colors placeholder:text-[#52635D]/75 focus:border-[#1B5548] focus:bg-white"
            aria-label="بیماری یا علامت تلاش کریں"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute left-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-[#52635D] hover:bg-[#DCE4DF]/50"
              aria-label="تلاش صاف کریں"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-bold text-[#52635D]">فوری:</span>
          {QUICK_SEARCH_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => {
                setQuery(chip);
                setActiveCategory('all');
                setBrowseAllOverride(false);
              }}
              className={`min-h-[28px] rounded-lg border px-2 py-0.5 text-[11px] font-bold transition-colors ${
                query === chip
                  ? 'border-[#1B5548] bg-[#1B5548] text-white'
                  : 'border-[#DCE4DF] bg-[#F3F6F4] text-[#172824] hover:border-[#1B5548]/40 hover:bg-[#EBF3F0]'
              }`}
            >
              {chip}
            </button>
          ))}
        </div>
      </div>

      {/* Category Filter Row */}
      <div className="mt-3 flex items-center gap-1.5 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => {
            setActiveCategory('all');
            if (selectedDiseaseId) setBrowseAllOverride(true);
          }}
          className={`min-h-[34px] shrink-0 whitespace-nowrap rounded-xl border px-3 py-1 text-[11px] font-bold transition-colors ${
            activeCategory === 'all'
              ? 'border-[#1B5548] bg-[#1B5548] text-white'
              : 'border-[#DCE4DF] bg-white text-[#52635D] hover:text-[#172824]'
          }`}
        >
          تمام ({TOTAL_COMBINED_ENTRIES_COUNT}+)
        </button>
        {DISEASE_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => {
              setActiveCategory(cat.id);
              setBrowseAllOverride(false);
            }}
            className={`min-h-[34px] shrink-0 whitespace-nowrap rounded-xl border px-3 py-1 text-[11px] font-bold transition-colors ${
              activeCategory === cat.id
                ? 'border-[#1B5548] bg-[#1B5548] text-white'
                : 'border-[#DCE4DF] bg-white text-[#52635D] hover:text-[#172824]'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Related filter notice */}
      {selectedPrimary && (isStrictRelatedMode || browseAllOverride) && !normalizedQuery && (
        <div
          className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#1B5548]/35 bg-[#EBF3F0]/75 px-3 py-2 text-[11px] sm:text-xs"
          data-testid="related-filter-banner"
        >
          <div className="flex items-center gap-1.5 text-[#172824]">
            <Filter className="h-3.5 w-3.5 shrink-0 text-[#1B5548]" />
            {isStrictRelatedMode ? (
              <span>
                منتخب مرض <strong className="text-[#1B5548]">«{selectedPrimary.name}»</strong> کی متعلقہ فہرست ({filteredDiseases.length})
              </span>
            ) : (
              <span>تمام بیماریوں کی فہرست کھلی ہے</span>
            )}
          </div>
          <button
            type="button"
            onClick={() => setBrowseAllOverride((v) => !v)}
            className="min-h-[30px] shrink-0 rounded-lg border border-[#1B5548] bg-white px-2.5 py-1 text-[11px] font-bold text-[#1B5548] transition-colors hover:bg-[#1B5548] hover:text-white"
            data-testid="toggle-all-diseases-btn"
          >
            {isStrictRelatedMode ? 'تمام بیماریاں دیکھیں' : 'صرف متعلقہ'}
          </button>
        </div>
      )}

      {/* Direct matching sub-diseases horizontal compact grid */}
      {normalizedQuery && directMatchingSubs.length > 0 && (
        <div className="mt-3 rounded-2xl border border-[#1B5548]/25 bg-[#EBF3F0]/55 p-3">
          <h3 className="mb-2 text-xs font-bold text-[#1B5548]">
            «{query}» سے متعلق ذیلی بیماریاں ({directMatchingSubs.length})
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
            {directMatchingSubs.slice(0, visibleSubsCount).map(({disease, sub}) => {
              const isSelected = selectedSubDiseaseIds.includes(sub.id);
              return (
                <label
                  key={`${disease.id}-${sub.id}`}
                  className={`flex min-h-[48px] cursor-pointer items-center justify-between gap-2 rounded-xl border px-2.5 py-1.5 text-right transition-all ${
                    isSelected
                      ? 'border-[#1B5548] bg-[#EAF6F1]'
                      : 'border-[#DCE4DF] bg-white hover:border-[#1B5548]/50'
                  }`}
                >
                  <div className="min-w-0">
                    <span
                      className={`block text-xs font-bold leading-snug ${
                        isSelected ? 'text-[#1B5548]' : 'text-[#172824]'
                      }`}
                    >
                      {sub.name}
                    </span>
                    <span className="block truncate text-[10px] text-[#52635D]">
                      {disease.name}
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => handleSelectSubDisease(disease, sub)}
                    className="h-4 w-4 shrink-0 rounded accent-[#1B5548]"
                  />
                </label>
              );
            })}
          </div>
          <LoadMoreBar
            shown={Math.min(visibleSubsCount, directMatchingSubs.length)}
            total={directMatchingSubs.length}
            step={50}
            unitUr="ذیلی بیماریاں"
            onLoadMore={() => setVisibleSubsCount((prev) => prev + 50)}
          />
        </div>
      )}

      {/* Co-occurring conditions */}
      {coOccurringDiseaseIds.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-1.5 rounded-xl border border-[#DCE4DF] bg-white px-3 py-2 text-[11px] text-[#172824]">
          <span className="font-bold text-[#1B5548]">
            اضافی امراض ({coOccurringDiseaseIds.length}):
          </span>
          {coOccurringDiseaseIds.map((cid) => {
            const d = ALL_DISEASES.find((x) => x.id === cid);
            if (!d) return null;
            return (
              <button
                key={cid}
                type="button"
                onClick={() => onToggleCoOccurring(cid)}
                className="inline-flex items-center gap-1 rounded-lg bg-[#EBF3F0] px-2 py-0.5 font-bold text-[#1B5548]"
              >
                {d.name}
                <X className="h-3 w-3" />
              </button>
            );
          })}
        </div>
      )}

      {/* Main disease list */}
      <div className="mt-3 space-y-2.5" data-testid="page3-disease-list">
        {filteredDiseases.length === 0 ? (
          <div className="rounded-2xl border border-[#DCE4DF] bg-white p-6 text-center">
            <p className="text-sm font-bold text-[#172824]">کوئی بیماری نہیں ملی۔</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveCategory('all');
                setBrowseAllOverride(true);
              }}
              className="mt-3 min-h-[38px] rounded-xl bg-[#EBF3F0] px-4 py-1.5 text-xs font-bold text-[#1B5548]"
            >
              تمام بیماریاں دکھائیں
            </button>
          </div>
        ) : (
          <>
            {filteredDiseases.slice(0, visibleDiseasesCount).map((disease) => {
              const isExpanded =
                expandedIds.includes(disease.id) || Boolean(normalizedQuery);
              const isPrimary = selectedDiseaseId === disease.id;
              const isCoChecked = coOccurringDiseaseIds.includes(disease.id);

              return (
                <div
                  key={disease.id}
                  data-testid={`disease-card-${disease.id}`}
                  className={`overflow-hidden rounded-2xl border bg-white transition-colors ${
                    isPrimary ? 'border-[#1B5548]/60' : 'border-[#DCE4DF]'
                  }`}
                >
                  <div className="flex items-center gap-1.5 px-3 py-2 sm:px-4">
                    <label
                      className="flex min-h-[38px] min-w-[38px] cursor-pointer items-center justify-center rounded-lg hover:bg-[#F3F6F4]"
                      title="اس بیماری کو منتخب کریں"
                    >
                      <input
                        type="checkbox"
                        checked={isPrimary || isCoChecked}
                        onChange={() => handleSelectMainDisease(disease)}
                        className="h-4 w-4 rounded accent-[#1B5548]"
                        aria-label={`${disease.name} شامل کریں`}
                      />
                    </label>

                    <button
                      type="button"
                      onClick={() => toggleExpand(disease.id)}
                      aria-expanded={isExpanded}
                      className="flex min-h-[42px] min-w-0 flex-1 items-center justify-between gap-2 text-right"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-baseline gap-x-2">
                          <span className="text-sm sm:text-base font-bold text-[#172824]">
                            {disease.name}
                          </span>
                          <span className="text-[11px] text-[#52635D]">
                            {disease.englishName}
                          </span>
                        </div>
                        <p className="line-clamp-1 text-[11px] text-[#52635D]">
                          {disease.summary}
                        </p>
                      </div>
                      <span className="flex shrink-0 items-center gap-1 text-[11px] font-bold text-[#1B5548]">
                        <span className="tabular-nums hidden sm:inline">
                          {disease.subDiseases.length} اقسام
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="h-4 w-4" />
                        ) : (
                          <ChevronDown className="h-4 w-4" />
                        )}
                      </span>
                    </button>
                  </div>

                  {isExpanded && (
                    <div className="border-t border-[#DCE4DF]/70 bg-[#F3F6F4]/55 p-2.5 sm:p-3">
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                        {disease.subDiseases.map((sub) => {
                          const selected = selectedSubDiseaseIds.includes(sub.id);
                          return (
                            <label
                              key={sub.id}
                              className={`flex min-h-[48px] cursor-pointer items-center justify-between gap-2 rounded-xl border px-2.5 py-1.5 text-right transition-all ${
                                selected
                                  ? 'border-[#1B5548] bg-[#EBF3F0]'
                                  : 'border-[#DCE4DF] bg-white hover:border-[#1B5548]/50'
                              }`}
                            >
                              <div className="min-w-0">
                                <span
                                  className={`block text-[11px] sm:text-xs font-bold leading-snug ${
                                    selected ? 'text-[#1B5548]' : 'text-[#172824]'
                                  }`}
                                >
                                  {sub.name}
                                </span>
                                <span className="line-clamp-1 text-[10px] text-[#52635D]">
                                  {sub.summary}
                                </span>
                              </div>
                              <input
                                type="checkbox"
                                checked={selected}
                                onChange={() => handleSelectSubDisease(disease, sub)}
                                className="h-4 w-4 shrink-0 rounded accent-[#1B5548]"
                              />
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
            <LoadMoreBar
              shown={Math.min(visibleDiseasesCount, filteredDiseases.length)}
              total={filteredDiseases.length}
              step={50}
              unitUr="بیماریاں"
              onLoadMore={() => setVisibleDiseasesCount((prev) => prev + 50)}
            />
          </>
        )}
      </div>
    </section>
  );
}
