import assert from 'node:assert/strict';
import test from 'node:test';
import {
  ENCYCLOPEDIA_ALLOPATHY,
  ENCYCLOPEDIA_DISEASES,
  ENCYCLOPEDIA_HERBS,
  ENCYCLOPEDIA_HOMEO,
  ENCYCLOPEDIA_NATUROPATHY,
  ENCYCLOPEDIA_STATS,
} from '../data/encyclopediaData';

test('Encyclopedia exposes 5 separate tabs with 500+ diseases, 250+ homeo, 160+ herbs, 160+ allopathy, and 50+ naturopathy', () => {
  assert.ok(ENCYCLOPEDIA_DISEASES.length >= 500, `Expected >= 500 diseases, got ${ENCYCLOPEDIA_DISEASES.length}`);
  assert.equal(ENCYCLOPEDIA_STATS.diseasesCount, ENCYCLOPEDIA_DISEASES.length);
  assert.ok(ENCYCLOPEDIA_HOMEO.length >= 250, `Expected >= 250 homeo, got ${ENCYCLOPEDIA_HOMEO.length}`);
  assert.ok(ENCYCLOPEDIA_HERBS.length >= 160, `Expected >= 160 herbs, got ${ENCYCLOPEDIA_HERBS.length}`);
  assert.equal(ENCYCLOPEDIA_HOMEO.length, ENCYCLOPEDIA_STATS.homeoCount);
  assert.equal(ENCYCLOPEDIA_HERBS.length, ENCYCLOPEDIA_STATS.herbsCount);
  assert.ok(ENCYCLOPEDIA_ALLOPATHY.length >= 160, `Expected >= 160 allopathy drugs, got ${ENCYCLOPEDIA_ALLOPATHY.length}`);
  assert.ok(ENCYCLOPEDIA_NATUROPATHY.length >= 50, `Expected >= 50 naturopathy items, got ${ENCYCLOPEDIA_NATUROPATHY.length}`);
});

test('Zero encyclopedia section headings contain forbidden words مالیکولر or جسمانی', () => {
  const allSections = [
    ...ENCYCLOPEDIA_DISEASES.flatMap((d) => d.sections),
    ...ENCYCLOPEDIA_HOMEO.flatMap((h) => h.sections),
    ...ENCYCLOPEDIA_HERBS.flatMap((h) => h.sections),
    ...ENCYCLOPEDIA_ALLOPATHY.flatMap((a) => a.sections),
    ...ENCYCLOPEDIA_NATUROPATHY.flatMap((n) => n.sections),
  ];
  for (const s of allSections) {
    assert.ok(!s.heading.includes('مالیکولر'), `Forbidden word in heading: ${s.heading}`);
    assert.ok(!s.heading.includes('جسمانی'), `Forbidden word in heading: ${s.heading}`);
  }
});

test('All encyclopedia medicine/herb/naturopathy entries carry Top 5 book references with excerpts', () => {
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
  assert.ok(ENCYCLOPEDIA_HERBS.length >= 160);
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
