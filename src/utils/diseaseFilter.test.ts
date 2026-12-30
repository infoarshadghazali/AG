import assert from 'node:assert/strict';
import test from 'node:test';
import {ALL_DISEASES} from '../data/diseases';
import {getVisibleDiseasesForPage3} from './diseaseFilter';

test('selecting toothache shows ONLY dental/tooth related diseases and hides unrelated conditions like headache or asthma', () => {
  const res = getVisibleDiseasesForPage3({
    diseases: ALL_DISEASES,
    query: '',
    activeCategory: 'all',
    selectedDiseaseId: 'toothache',
    coOccurringDiseaseIds: [],
    browseAllOverride: false,
  });

  assert.equal(res.isStrictRelatedMode, true);
  assert.ok(res.visibleDiseases.length >= 1);
  assert.equal(res.visibleDiseases[0].id, 'toothache');
  assert.ok(
    res.visibleDiseases.every((d) => d.categoryId === 'dental_mouth'),
    'All visible diseases must belong to dental_mouth category',
  );
  assert.ok(!res.visibleDiseases.some((d) => d.id === 'headache'));
  assert.ok(!res.visibleDiseases.some((d) => d.id === 'male_prostate'));
});

test('selecting headache shows ONLY head_brain related diseases plus explicitly chosen co-occurring diseases', () => {
  const res = getVisibleDiseasesForPage3({
    diseases: ALL_DISEASES,
    query: '',
    activeCategory: 'all',
    selectedDiseaseId: 'headache',
    coOccurringDiseaseIds: ['toothache'],
    browseAllOverride: false,
  });

  assert.equal(res.isStrictRelatedMode, true);
  assert.equal(res.visibleDiseases[0].id, 'headache');
  assert.ok(res.visibleDiseases.some((d) => d.id === 'toothache'));
  assert.ok(
    res.visibleDiseases.every(
      (d) => d.categoryId === 'head_brain' || d.id === 'toothache',
    ),
  );
  assert.ok(!res.visibleDiseases.some((d) => d.id === 'womens_health'));
});

test('browseAllOverride restores full list when user wants to add an unrelated condition', () => {
  const res = getVisibleDiseasesForPage3({
    diseases: ALL_DISEASES,
    query: '',
    activeCategory: 'all',
    selectedDiseaseId: 'toothache',
    coOccurringDiseaseIds: [],
    browseAllOverride: true,
  });

  assert.equal(res.isStrictRelatedMode, false);
  assert.equal(res.visibleDiseases.length, ALL_DISEASES.length);
});

test('searching Men and Women diseases reveals male_prostate and womens_health with all private sub-diseases', () => {
  const menSearch = getVisibleDiseasesForPage3({
    diseases: ALL_DISEASES,
    query: 'مردوں کی بیماریاں',
    activeCategory: 'all',
    selectedDiseaseId: '',
    coOccurringDiseaseIds: [],
    browseAllOverride: false,
  });
  assert.ok(menSearch.visibleDiseases.some((d) => d.id === 'male_prostate'));
  const menCard = menSearch.visibleDiseases.find((d) => d.id === 'male_prostate');
  assert.ok(menCard && menCard.subDiseases.some((s) => s.id === 'mp_jiryan'));
  assert.ok(menCard && menCard.subDiseases.some((s) => s.id === 'mp_nightfall'));

  const womenSearch = getVisibleDiseasesForPage3({
    diseases: ALL_DISEASES,
    query: 'عورتوں کی بیماریاں',
    activeCategory: 'all',
    selectedDiseaseId: '',
    coOccurringDiseaseIds: [],
    browseAllOverride: false,
  });
  assert.ok(womenSearch.visibleDiseases.some((d) => d.id === 'womens_health'));
  const womenCard = womenSearch.visibleDiseases.find((d) => d.id === 'womens_health');
  assert.ok(womenCard && womenCard.subDiseases.some((s) => s.id === 'wh_leuco'));
  assert.ok(womenCard && womenCard.subDiseases.some((s) => s.id === 'wh_pcos'));
});
