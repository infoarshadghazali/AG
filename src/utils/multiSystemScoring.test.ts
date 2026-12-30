import assert from 'node:assert/strict';
import test from 'node:test';
import {ALLOPATHY_CATALOG} from '../data/allopathyCatalog';
import {ALL_DISEASES} from '../data/diseases';
import {BOOKS} from '../data/books';
import {HIKMAT_BOOKS} from '../data/hikmatBooks';
import {SYSTEM_BOOKS} from '../data/systems/systemBooks';
import {MEDICAL_SYSTEMS, NEW_SYSTEM_IDS, TOTAL_ALL_BOOKS_COUNT} from '../data/systems/systemDefs';
import {SYSTEM_REMEDIES} from '../data/systems/systemRemedies';
import {NATUROPATHY_CATALOG} from '../data/systems/naturopathyCatalog';
import {PatientInfo} from '../data/types';
import {calculateAllNewSystems} from './multiSystemScoring';

const EMPTY_PATIENT: PatientInfo = {
  name: '',
  age: '',
  gender: '',
  duration: '',
  thermal: '',
  thirst: '',
  sensitivity: '',
  severity: '',
  mentalTraits: [],
  existingConditions: '',
  currentMedicines: '',
  notes: '',
};

test('strictly 4 medicine systems are registered in order with 1000 total background books (250 each)', () => {
  assert.equal(MEDICAL_SYSTEMS.length, 4);
  assert.deepEqual(
    MEDICAL_SYSTEMS.map((s) => s.id),
    ['homeopathy', 'hikmat', 'allopathy', 'naturopathy'],
  );
  assert.deepEqual(NEW_SYSTEM_IDS, ['allopathy', 'naturopathy']);
  assert.equal(BOOKS.length, 250);
  assert.equal(HIKMAT_BOOKS.length, 250);
  assert.equal(SYSTEM_BOOKS.allopathy.length, 250);
  assert.equal(SYSTEM_BOOKS.naturopathy.length, 250);
  assert.equal(TOTAL_ALL_BOOKS_COUNT, 1000);
  assert.equal(new Set(BOOKS.map((b) => b.id)).size, 250);
  assert.equal(new Set(HIKMAT_BOOKS.map((b) => b.id)).size, 250);
  assert.equal(new Set(SYSTEM_BOOKS.allopathy.map((b) => b.id)).size, 250);
  assert.equal(new Set(SYSTEM_BOOKS.naturopathy.map((b) => b.id)).size, 250);
});

test('allopathy catalog contains 500+ local market drugs and naturopathy has 100+ items with deep articles', () => {
  assert.ok(ALLOPATHY_CATALOG.length >= 500, `Expected >= 500 drugs, got ${ALLOPATHY_CATALOG.length}`);
  assert.equal(SYSTEM_REMEDIES.allopathy.length, ALLOPATHY_CATALOG.length);
  assert.ok(NATUROPATHY_CATALOG.length >= 100, `Expected >= 100 naturopathy items, got ${NATUROPATHY_CATALOG.length}`);

  for (const rem of ALLOPATHY_CATALOG) {
    assert.ok(rem.genericEn && rem.genericEn.trim().length > 2, `${rem.id} missing genericEn`);
    assert.ok(rem.genericUr && rem.genericUr.trim().length > 2, `${rem.id} missing genericUr`);
    assert.ok(rem.brandsEn && rem.brandsEn.length >= 1, `${rem.id} missing brandsEn`);
    assert.ok(rem.brandsUr && rem.brandsUr.length >= 1, `${rem.id} missing brandsUr`);
    assert.ok(rem.discoveredBy && rem.discoveredBy.length > 5, `${rem.id} missing discoveredBy`);
    assert.ok(rem.activeIngredients.trim().length > 5, `${rem.id} missing activeIngredients`);
    assert.ok(rem.mechanism.trim().length > 15, `${rem.id} missing mechanism`);
    assert.ok((rem.fullArticleUrdu || '').length > 1000, `${rem.id} article too short`);
  }
});

test('empty state returns 0% and empty remedies/refs for allopathy and naturopathy', () => {
  const results = calculateAllNewSystems({
    patient: EMPTY_PATIENT,
    primaryDisease: undefined,
    selectedSubDiseases: [],
    coOccurringDiseases: [],
    selectedQuestionOptions: {},
    selectedSymptomIds: [],
  });
  assert.equal(results.length, 2);
  for (const r of results) {
    assert.equal(r.pureMatch, 0);
    assert.equal(r.topRemedies.length, 0);
    assert.equal(r.topFiveBooks.length, 0);
  }
});

test('toothache with pus returns valid scoring for both allopathy (no formula) and naturopathy (with DIY formula)', () => {
  const toothache = ALL_DISEASES.find((d) => d.id === 'toothache');
  assert.ok(toothache);
  const pusSub = toothache.subDiseases.find((s) => s.id === 'ta_pus');
  assert.ok(pusSub);

  const results = calculateAllNewSystems({
    patient: {...EMPTY_PATIENT, age: '32'},
    primaryDisease: toothache,
    selectedSubDiseases: [pusSub],
    coOccurringDiseases: [],
    selectedQuestionOptions: {},
    selectedSymptomIds: ['ta_s0', 'ta_s1'],
  });

  assert.equal(results.length, 2);
  const allo = results.find((r) => r.meta.id === 'allopathy');
  const nat = results.find((r) => r.meta.id === 'naturopathy');
  assert.ok(allo && nat);

  assert.ok(allo.pureMatch > 60 && allo.pureMatch < 100, `allo out of bounds: ${allo.pureMatch}%`);
  assert.equal(allo.topFiveBooks.length, 5);
  assert.equal(allo.verifiedBooksCount, 250);
  assert.equal(allo.matchingFormula, undefined, 'Allopathy must NEVER have a combination formula');
  assert.ok(allo.topRemedies.length >= 1 && allo.topRemedies.length <= 2);
  assert.ok(!allo.modeExplanation.includes('%'));

  assert.ok(nat.pureMatch > 60 && nat.pureMatch < 100, `nat out of bounds: ${nat.pureMatch}%`);
  assert.equal(nat.topFiveBooks.length, 5);
  assert.equal(nat.verifiedBooksCount, 250);
  assert.ok(nat.matchingFormula, 'Naturopathy MUST attach a DIY homemade formula');
  assert.ok(nat.topRemedies.length >= 1 && nat.topRemedies.length <= 2);
  assert.ok(!nat.modeExplanation.includes('%'));
});
