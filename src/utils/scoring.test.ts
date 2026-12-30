import assert from 'node:assert/strict';
import test from 'node:test';
import {BOOKS, TOTAL_BOOKS_COUNT} from '../data/books';
import {getDiseaseById} from '../data/diseases';
import {REMEDIES} from '../data/remedies';
import {getRemedyComposition} from '../data/remedyComposition';
import {PatientInfo} from '../data/types';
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

test('Homeo background library preserves #1 reference silently and contains 250 curated books', () => {
  assert.equal(BOOKS.length, 250);
  assert.equal(TOTAL_BOOKS_COUNT, 250);
  assert.ok(
    BOOKS[0].title.includes('علاج بالمثل'),
    'Primary Urdu reference book must remain #1 in BOOKS',
  );
  for (const b of BOOKS) {
    assert.ok(!b.title.includes('مرزا طاہر') && !b.author.includes('مرزا طاہر'));
    assert.ok(!b.title.includes('طاہر احمد') && !b.author.includes('طاہر احمد'));
  }
});

test('expanded Homeo catalog has 250+ remedies with non-empty composition', () => {
  assert.ok(REMEDIES.length >= 250, `Expected >= 250 remedies, got ${REMEDIES.length}`);
  for (const rem of REMEDIES) {
    const comp = getRemedyComposition(rem);
    assert.ok(comp.madeFrom.trim().length > 10, `${rem.id} missing madeFrom`);
    assert.ok(comp.activeIngredients.trim().length > 10, `${rem.id} missing activeIngredients`);
    assert.ok(comp.mechanism.trim().length > 10, `${rem.id} missing mechanism`);
  }
});

test('empty state returns 0 score and no default remedies', () => {
  const result = calculateHomeoScoring({
    patient: EMPTY_PATIENT,
    primaryDisease: undefined,
    selectedSubDiseaseIds: [],
    coOccurringDiseaseIds: [],
    selectedQuestionOptions: {},
    selectedSymptomIds: [],
  });

  assert.equal(result.pureMatch, 0);
  assert.equal(result.diagnosticAccuracy, 0);
  assert.equal(result.totalSelectedItems, 0);
  assert.equal(result.topRemedies.length, 0);
  assert.equal(result.allRanked.length, 0);
  assert.equal(result.referenceCards.length, 0);
  assert.equal(
    result.scoreBreakdown.reduce((sum, r) => sum + r.points, 0),
    0,
  );
});

test('selecting toothache uses toothache remedies, max 2 items, 61-96%, free of percentages in prose', () => {
  const toothache = getDiseaseById('toothache');
  assert.ok(toothache);

  const result = calculateHomeoScoring({
    patient: EMPTY_PATIENT,
    primaryDisease: toothache,
    selectedSubDiseaseIds: ['ta_pus'],
    coOccurringDiseaseIds: [],
    selectedQuestionOptions: {dq_main: ['pain', 'pus']},
    selectedSymptomIds: ['ta_s1', 'ta_s1b'],
  });

  assert.ok(result.topRemedies.length >= 1 && result.topRemedies.length <= 2);
  assert.ok(result.allRanked.length >= 5, `Expected >= 5 live candidates, got ${result.allRanked.length}`);
  const topId = result.topRemedies[0].remedy.id;
  assert.ok(
    ['hepar_sulph', 'silicea', 'hekla_lava', 'mercurius', 'myristica'].includes(topId),
    `Expected dental abscess remedy, got ${topId}`,
  );
  assert.ok(result.pureMatch > 60 && result.pureMatch < 100);
  assert.equal(
    result.scoreBreakdown.reduce((sum, r) => sum + r.points, 0),
    result.pureMatch,
  );
  for (const rem of result.topRemedies) {
    assert.ok(rem.percentage > 60 && rem.percentage < 100, `Got ${rem.percentage}%`);
    assert.ok(!rem.whySelected.includes('%'));
    assert.ok(!rem.whySelected.includes('اسکور'));
  }
  assert.ok(!result.modeExplanation.includes('%'));
  assert.equal(result.referenceCards.length, 25);
});

test('strong textbook toothache case scores strictly 78-96% with accurate breakdown sum', () => {
  const toothache = getDiseaseById('toothache');
  assert.ok(toothache);

  const textbook = calculateHomeoScoring({
    patient: {
      ...EMPTY_PATIENT,
      age: '35',
      gender: 'male',
      duration: 'acute',
      durations: ['acute'],
      thermal: 'chilly',
      thermals: ['chilly'],
      thirst: 'thirsty',
      thirsts: ['thirsty'],
      sensitivity: 'normal',
      sensitivities: ['normal'],
      severity: 'severe',
      severities: ['severe'],
    },
    primaryDisease: toothache,
    selectedSubDiseaseIds: ['ta_pus', 'ta_wisdom'],
    coOccurringDiseaseIds: [],
    selectedQuestionOptions: {
      dq_main: ['pus'],
      dq_temp: ['worse_cold_water', 'worse_cold_air'],
      dq_associated: ['chewing_pain'],
      dq_mood: ['irritable'],
      global_onset_clarifier: ['cold_wind'],
    },
    selectedSymptomIds: [
      'ta_s1',
      'ta_s1b',
      'ta_s2b',
      'um_pus',
      'um_warm_better',
      'um_stitching_pain',
    ],
  });

  assert.equal(textbook.topRemedies[0].remedy.id, 'hepar_sulph');
  assert.ok(textbook.pureMatch >= 78 && textbook.pureMatch <= 96, `Got ${textbook.pureMatch}%`);
  assert.equal(
    textbook.scoreBreakdown.reduce((sum, r) => sum + r.points, 0),
    textbook.pureMatch,
  );
  assert.ok(textbook.topRemedies.length >= 1 && textbook.topRemedies.length <= 2);
  assert.equal(textbook.referenceCards.length, 25);
});

test('migraine hierarchy prioritizes Disease -> Sub-disease BEFORE symptoms', () => {
  const headache = getDiseaseById('headache');
  assert.ok(headache);

  const subOnly = calculateHomeoScoring({
    patient: EMPTY_PATIENT,
    primaryDisease: headache,
    selectedSubDiseaseIds: ['ha_migraine_right'],
    coOccurringDiseaseIds: [],
    selectedQuestionOptions: {},
    selectedSymptomIds: [],
  });
  assert.equal(subOnly.allRanked[0].remedy.id, 'sanguinaria');
  assert.ok(subOnly.pureMatch > 60 && subOnly.pureMatch < 70);
  assert.ok(subOnly.topRemedies.length >= 1 && subOnly.topRemedies.length <= 2);

  const withHammering = calculateHomeoScoring({
    patient: EMPTY_PATIENT,
    primaryDisease: headache,
    selectedSubDiseaseIds: ['ha_migraine_right'],
    coOccurringDiseaseIds: [],
    selectedQuestionOptions: {
      hq_side: ['right'],
      hq_nature: ['hammering'],
    },
    selectedSymptomIds: ['ha_s1'],
  });
  assert.equal(withHammering.allRanked[0].remedy.id, 'belladonna');
  assert.equal(withHammering.allRanked[1].remedy.id, 'sanguinaria');
});
