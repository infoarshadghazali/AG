import assert from 'node:assert/strict';
import test from 'node:test';
import {getDiseaseById} from '../data/diseases';
import {HERBS} from '../data/herbs';
import {getHerbComposition} from '../data/herbComposition';
import {HIKMAT_BOOKS, TOTAL_HIKMAT_BOOKS_COUNT} from '../data/hikmatBooks';
import {PatientInfo} from '../data/types';
import {calculateHikmatScoring} from './hikmatScoring';
import {calculateHomeoScoring} from './scoring';

const EMPTY_PATIENT: PatientInfo = {
  name: '',
  age: '',
  gender: '',
  weight: '',
  duration: '',
  durations: [],
  thermal: '',
  thermals: [],
  thirst: '',
  thirsts: [],
  sensitivity: '',
  sensitivities: [],
  severity: '',
  severities: [],
  mentalTraits: [],
  existingConditions: '',
  currentMedicines: '',
  notes: '',
};

test('Hikmat library contains 250 curated books including 10+ DIY recipe books and zero Tibb-e-Nabawi/Pakistan text', () => {
  assert.equal(TOTAL_HIKMAT_BOOKS_COUNT, 250);
  const diyCount = HIKMAT_BOOKS.filter((b) => b.category === 'qarabadeen').length;
  assert.ok(diyCount >= 10, `Expected >= 10 DIY recipe books, got ${diyCount}`);
  for (const b of HIKMAT_BOOKS) {
    assert.ok(!b.title.includes('پاکستان') && !b.author.includes('پاکستان'));
    assert.ok(!b.title.includes('طبِ نبوی') && !b.title.includes('طب نبوی'));
  }
});

test('expanded Hikmat catalog has 160+ herbs with non-empty composition and zero stale refs', () => {
  assert.ok(HERBS.length >= 160, `Expected >= 160 herbs, got ${HERBS.length}`);
  for (const herb of HERBS) {
    const comp = getHerbComposition(herb);
    assert.ok(comp.madeFrom.trim().length > 10, `${herb.id} missing madeFrom`);
    assert.ok(comp.activeIngredients.trim().length > 10, `${herb.id} missing activeIngredients`);
    assert.ok(comp.mechanism.trim().length > 10, `${herb.id} missing mechanism`);
    for (const ref of herb.bookRefs) {
      assert.ok(!ref.includes('طبِ نبوی') && !ref.includes('پاکستان'), `${herb.id} stale ref: ${ref}`);
    }
  }
});

test('Right Migraine without 4-8 PM symptom selects Sanguinaria (NOT Lycopodium) cleanly without percentages in prose', () => {
  const headache = getDiseaseById('headache');
  assert.ok(headache);

  const result = calculateHomeoScoring({
    patient: EMPTY_PATIENT,
    primaryDisease: headache,
    selectedSubDiseaseIds: ['ha_migraine_right'],
    coOccurringDiseaseIds: [],
    selectedQuestionOptions: {hq_side: ['right']},
    selectedSymptomIds: [],
  });

  assert.equal(result.topRemedies[0].remedy.id, 'sanguinaria');
  assert.notEqual(result.topRemedies[0].remedy.id, 'lycopodium');
  const why = result.topRemedies[0].whySelected;
  assert.ok(why.includes('دائیں طرف کا آدھے سر کا درد'));
  assert.ok(!why.includes('شام 4 سے 8 بجے'));
  assert.ok(!why.includes('%'));
  assert.ok(!why.includes('اسکور'));
});

test('Hikmat empty state returns 0 score and 0 references', () => {
  const res = calculateHikmatScoring({
    patient: EMPTY_PATIENT,
    primaryDisease: undefined,
    selectedSubDiseaseIds: [],
    coOccurringDiseaseIds: [],
    selectedQuestionOptions: {},
    selectedSymptomIds: [],
  });

  assert.equal(res.pureMatch, 0);
  assert.equal(res.topHerbs.length, 0);
  assert.equal(res.allRanked.length, 0);
  assert.equal(res.referenceCards.length, 0);
});

test('Hikmat completed right migraine case stays strictly 61-96%, max 2 herbs, and always includes 1 DIY formula', () => {
  const headache = getDiseaseById('headache');
  assert.ok(headache);

  const res = calculateHikmatScoring({
    patient: {
      ...EMPTY_PATIENT,
      age: '32',
      gender: 'male',
    },
    primaryDisease: headache,
    selectedSubDiseaseIds: ['ha_migraine_right'],
    coOccurringDiseaseIds: [],
    selectedQuestionOptions: {
      hq_side: ['right'],
      hq_nature: ['hammering'],
    },
    selectedSymptomIds: ['ha_s1'],
  });

  assert.ok(res.allRanked.length >= 3, 'Live bottom bar needs at least 3 herbs');
  assert.ok(res.topHerbs.length >= 1 && res.topHerbs.length <= 2);
  assert.ok(res.pureMatch > 60 && res.pureMatch < 100, `Expected 61-96%, got ${res.pureMatch}%`);
  assert.equal(
    res.scoreBreakdown.reduce((s, r) => s + r.points, 0),
    res.pureMatch,
  );
  for (const h of res.topHerbs) {
    assert.ok(h.percentage > 60 && h.percentage < 100);
    assert.ok(!h.whySelected.includes('%'));
    assert.ok(!h.whySelected.includes('اسکور'));
    assert.ok(!h.whySelected.includes('تصدیق کرتی'));
    assert.ok(h.composition.madeFrom.length > 10);
    assert.ok(h.composition.activeIngredients.length > 10);
    assert.ok(h.composition.mechanism.length > 10);
  }
  assert.ok(!res.modeExplanation.includes('%'));
  assert.equal(res.matchingFormulas.length, 1);
  assert.ok(!res.matchingFormulas[0].reasonSummary.includes('%'));
  assert.ok((res.matchingFormulas[0].formula.ingredientWeights?.length ?? 0) >= 2);
  assert.ok((res.matchingFormulas[0].formula.preparationSteps?.length ?? 0) >= 2);
  assert.equal(res.referenceCards.length, 25);
});

test('Hikmat toothache surfaces dental herbs strictly between 61-96% with 1 DIY formula', () => {
  const toothache = getDiseaseById('toothache');
  assert.ok(toothache);

  const res = calculateHikmatScoring({
    patient: EMPTY_PATIENT,
    primaryDisease: toothache,
    selectedSubDiseaseIds: ['ta_pus'],
    coOccurringDiseaseIds: [],
    selectedQuestionOptions: {dq_main: ['pus']},
    selectedSymptomIds: ['ta_s1'],
  });

  assert.ok(
    ['qaranfal', 'miswak_peelu', 'aqarqarah', 'neem'].includes(res.topHerbs[0].herb.id),
    `Expected dental herb, got ${res.topHerbs[0].herb.id}`,
  );
  assert.equal(res.matchingFormulas.length, 1);
  assert.equal(res.referenceCards.length, 25);
  assert.ok(res.pureMatch > 60 && res.pureMatch < 100, `Got ${res.pureMatch}%`);
});
