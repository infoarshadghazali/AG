import {Disease, DiseaseCategoryId} from '../data/types';

export interface Page3FilterParams {
  diseases: Disease[];
  query: string;
  activeCategory: DiseaseCategoryId | 'all';
  selectedDiseaseId: string;
  coOccurringDiseaseIds: string[];
  browseAllOverride: boolean;
}

export interface Page3FilterResult {
  visibleDiseases: Disease[];
  isStrictRelatedMode: boolean;
  primaryDisease?: Disease;
}

/**
 * Computes which diseases should be shown on Page 3.
 * Once a primary disease or sub-disease is selected (and user has not
 * clicked "تمام بیماریاں دیکھیں" nor typed a separate search query), ONLY
 * the selected disease, co-occurring diseases, and closely related diseases
 * in the same clinical category are rendered — hiding unrelated entries.
 */
export function getVisibleDiseasesForPage3({
  diseases,
  query,
  activeCategory,
  selectedDiseaseId,
  coOccurringDiseaseIds,
  browseAllOverride,
}: Page3FilterParams): Page3FilterResult {
  const normalizedQuery = query.trim().toLowerCase();
  const primaryDisease = diseases.find((d) => d.id === selectedDiseaseId);

  const isStrictRelatedMode =
    Boolean(primaryDisease) &&
    !browseAllOverride &&
    !normalizedQuery &&
    activeCategory === 'all';

  if (isStrictRelatedMode && primaryDisease) {
    const allowedCo = new Set(coOccurringDiseaseIds);
    const visibleDiseases = diseases.filter(
      (d) =>
        d.id === primaryDisease.id ||
        allowedCo.has(d.id) ||
        d.categoryId === primaryDisease.categoryId,
    );
    // Keep selected primary disease pinned right at the top
    visibleDiseases.sort((a, b) => {
      if (a.id === primaryDisease.id) return -1;
      if (b.id === primaryDisease.id) return 1;
      return 0;
    });
    return {visibleDiseases, isStrictRelatedMode: true, primaryDisease};
  }

  const visibleDiseases = diseases.filter((d) => {
    if (activeCategory !== 'all' && d.categoryId !== activeCategory) {
      return false;
    }
    if (!normalizedQuery) return true;

    const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
    const searchable = [
      d.name,
      d.englishName,
      d.summary,
      ...d.keywords,
      ...d.subDiseases.map((s) => `${s.name} ${s.englishName} ${s.summary}`),
    ]
      .join(' ')
      .toLowerCase();

    return tokens.every((tok) => searchable.includes(tok));
  });

  return {visibleDiseases, isStrictRelatedMode: false, primaryDisease};
}
