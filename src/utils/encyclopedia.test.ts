import assert from 'node:assert/strict';
import test from 'node:test';
import {
  ENCYCLOPEDIA_ALLOPATHY,
  ENCYCLOPEDIA_DISEASES,
  ENCYCLOPEDIA_FOOD,
  ENCYCLOPEDIA_HERBS,
  ENCYCLOPEDIA_HOMEO,
  ENCYCLOPEDIA_NATUROPATHY,
  ENCYCLOPEDIA_STATS,
} from '../data/encyclopediaData';

test('Encyclopedia exposes 6 separate expanded tabs: Diseases 1000+, Homeo 1000+ (Schwabe & Nosodes), Herbs 1000+, Allopathy 1500+ (3rd gen), Naturopathy 600+, Food 1000+', () => {
  assert.ok(ENCYCLOPEDIA_DISEASES.length >= 1000, `Expected >= 1000 diseases, got ${ENCYCLOPEDIA_DISEASES.length}`);
  assert.equal(ENCYCLOPEDIA_STATS.diseasesCount, ENCYCLOPEDIA_DISEASES.length);
  assert.ok(ENCYCLOPEDIA_HOMEO.length >= 1000, `Expected >= 1000 homeo, got ${ENCYCLOPEDIA_HOMEO.length}`);
  assert.ok(ENCYCLOPEDIA_HERBS.length >= 1000, `Expected >= 1000 herbs, got ${ENCYCLOPEDIA_HERBS.length}`);
  assert.equal(ENCYCLOPEDIA_HOMEO.length, ENCYCLOPEDIA_STATS.homeoCount);
  assert.equal(ENCYCLOPEDIA_HERBS.length, ENCYCLOPEDIA_STATS.herbsCount);
  assert.ok(ENCYCLOPEDIA_ALLOPATHY.length >= 1500, `Expected >= 1500 allopathy drugs, got ${ENCYCLOPEDIA_ALLOPATHY.length}`);
  assert.ok(ENCYCLOPEDIA_NATUROPATHY.length >= 600, `Expected >= 600 naturopathy items, got ${ENCYCLOPEDIA_NATUROPATHY.length}`);
  assert.ok(ENCYCLOPEDIA_FOOD.length >= 1000, `Expected >= 1000 food items, got ${ENCYCLOPEDIA_FOOD.length}`);
  assert.equal(ENCYCLOPEDIA_FOOD.length, ENCYCLOPEDIA_STATS.foodCount);
});

test('Homeopathy includes Schwabe range & Nosodes A-Z; Allopathy includes 3rd generation drugs', () => {
  assert.ok(ENCYCLOPEDIA_HOMEO.some((h) => h.searchIndex.includes('schwabe')));
  assert.ok(ENCYCLOPEDIA_HOMEO.some((h) => h.searchIndex.includes('biocombination')));
  assert.ok(ENCYCLOPEDIA_HOMEO.some((h) => h.searchIndex.includes('tuberculinum')));
  assert.ok(ENCYCLOPEDIA_HOMEO.some((h) => h.searchIndex.includes('carcinosinum')));
  assert.ok(ENCYCLOPEDIA_ALLOPATHY.some((a) => a.searchIndex.includes('cefixime')));
  assert.ok(ENCYCLOPEDIA_ALLOPATHY.some((a) => a.searchIndex.includes('ceftriaxone')));
  assert.ok(ENCYCLOPEDIA_ALLOPATHY.some((a) => a.searchIndex.includes('3rd gen')));
});

test('Zero encyclopedia section headings contain forbidden words مالیکولر or جسمانی', () => {
  const allSections = [
    ...ENCYCLOPEDIA_DISEASES.flatMap((d) => d.sections),
    ...ENCYCLOPEDIA_HOMEO.flatMap((h) => h.sections),
    ...ENCYCLOPEDIA_HERBS.flatMap((h) => h.sections),
    ...ENCYCLOPEDIA_ALLOPATHY.flatMap((a) => a.sections),
    ...ENCYCLOPEDIA_NATUROPATHY.flatMap((n) => n.sections),
    ...ENCYCLOPEDIA_FOOD.flatMap((f) => f.sections),
  ];
  for (const s of allSections) {
    assert.ok(!s.heading.includes('مالیکولر'), `Forbidden word in heading: ${s.heading}`);
    assert.ok(!s.heading.includes('جسمانی'), `Forbidden word in heading: ${s.heading}`);
  }
});

test('All encyclopedia medicine/herb/naturopathy/food entries carry Top 5 book references with excerpts', () => {
  for (const h of [...ENCYCLOPEDIA_HOMEO, ...ENCYCLOPEDIA_HERBS]) {
    assert.equal(h.bookRefs.length, 5, `${h.id} expected 5 bookRefs`);
    assert.ok(h.usageGuide.length > 40, `${h.id} usageGuide too short`);
  }
  for (const a of ENCYCLOPEDIA_ALLOPATHY) {
    assert.equal(a.bookRefs.length, 5, `${a.id} expected 5 bookRefs`);
    assert.ok(a.usageGuide.length > 40, `${a.id} usageGuide too short`);
  }
  for (const n of ENCYCLOPEDIA_NATUROPATHY) {
    assert.equal(n.bookRefs.length, 5, `${n.id} expected 5 bookRefs`);
    assert.ok(n.usageGuide.length > 40, `${n.id} usageGuide too short`);
  }
  for (const f of ENCYCLOPEDIA_FOOD) {
    assert.equal(f.bookRefs.length, 5, `${f.id} expected 5 bookRefs`);
    assert.ok(f.usageGuide.length > 40, `${f.id} usageGuide too short`);
  }
});

test('Allopathy search resolves Panadol / Paracetamol / پیناڈول with EN+UR names and discovery metadata', () => {
  const byBrandUr = ENCYCLOPEDIA_ALLOPATHY.filter((e) => e.searchIndex.includes('پیناڈول'));
  const byBrandEn = ENCYCLOPEDIA_ALLOPATHY.filter((e) => e.searchIndex.includes('panadol'));
  const byGeneric = ENCYCLOPEDIA_ALLOPATHY.filter((e) => e.searchIndex.includes('paracetamol'));
  assert.ok(byBrandUr.length >= 1, 'پیناڈول not found');
  assert.ok(byBrandEn.length >= 1, 'Panadol not found');
  assert.ok(byGeneric.length >= 1, 'Paracetamol not found');
  assert.equal(byBrandUr[0].id, byGeneric[0].id);
  assert.ok(byBrandUr[0].discoveredBy.length > 5);
  assert.ok(byBrandUr[0].brandsEn.length >= 1 && byBrandUr[0].brandsUr.length >= 1);
  assert.ok(byBrandUr[0].genericEn.length > 2 && byBrandUr[0].genericUr.length > 2);
});

test('Herbs include common everyday Urdu names and deep multi-section prose', () => {
  assert.ok(ENCYCLOPEDIA_HERBS.length >= 1000);
  const kalonji = ENCYCLOPEDIA_HERBS.find((h) => h.searchIndex.includes('کلونجی'));
  const haldi = ENCYCLOPEDIA_HERBS.find((h) => h.searchIndex.includes('ہلدی'));
  assert.ok(kalonji, 'کلونجی missing from herbs');
  assert.ok(haldi, 'ہلدی missing from herbs');
  for (const h of ENCYCLOPEDIA_HERBS) {
    assert.equal(h.subtype, 'herb');
    assert.ok(h.nameUr.trim().length >= 2, `${h.id} missing Urdu name`);
    assert.ok(h.sections.length >= 5, `${h.id} too few sections`);
  }
});
