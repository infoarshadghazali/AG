import assert from 'node:assert/strict';
import test from 'node:test';
import {
  PAKISTAN_CITIES,
  buildWeatherAdvisory,
  calculateBmi,
  calculateBmiFeetInches,
  calculatePrayerSchedule,
  calculateQiblaBearing,
  findNearestPakistanCity,
  formatIslamicDateUr,
  getCardinalLabelUr,
  getWeatherDescriptionUr,
} from './prayerQibla';
import {FOOD_ENCYCLOPEDIA, calculateFoodNutrition, searchFoods} from '../data/foodEncyclopedia';

test('Qibla bearing for Karachi is close to 268 degrees (West)', () => {
  const karachi = PAKISTAN_CITIES.find((c) => c.id === 'karachi');
  assert.ok(karachi);
  const bearing = calculateQiblaBearing(karachi.lat, karachi.lon);
  assert.ok(bearing >= 265 && bearing <= 270, `Expected Karachi Qibla ~268°, got ${bearing}°`);
  assert.equal(getCardinalLabelUr(bearing), 'مغرب (W)');
});

test('Prayer schedule maintains strict ascending order Fajr < Sunrise < Dhuhr < Asr < Maghrib < Isha', () => {
  const karachi = PAKISTAN_CITIES[0];
  const schedule = calculatePrayerSchedule(karachi, new Date('2026-12-27T11:10:00'));
  assert.equal(schedule.times.length, 6);
  for (let i = 1; i < schedule.times.length; i++) {
    assert.ok(
      schedule.times[i].minutesFromMidnight > schedule.times[i - 1].minutesFromMidnight,
      `${schedule.times[i].key} should follow ${schedule.times[i - 1].key}`,
    );
  }
  assert.equal(schedule.nextPrayer.key, 'dhuhr');
  assert.ok(schedule.remainingText.includes('باقی'));
});

test('Weather advisory and description return contextual Urdu advice', () => {
  assert.ok(buildWeatherAdvisory(39, 45, 8).titleUr.includes('گرمی'));
  assert.ok(buildWeatherAdvisory(18, 22, 4).titleUr.includes('خشک'));
  assert.ok(buildWeatherAdvisory(22, 50, 9).titleUr.includes('UV'));
  assert.ok(buildWeatherAdvisory(8, 50, 2).titleUr.includes('سرد'));
  assert.ok(buildWeatherAdvisory(24, 55, 4).titleUr.includes('معتدل'));
  assert.ok(getWeatherDescriptionUr(0).includes('صاف'));
  assert.ok(getWeatherDescriptionUr(61).includes('بارش'));
});

test('Nearest city detection, Islamic Hijri date formatting, and BMI calculation work cleanly', () => {
  assert.equal(findNearestPakistanCity(31.52, 74.35).id, 'lahore');
  assert.equal(findNearestPakistanCity(24.86, 67.0).id, 'karachi');
  const hijri = formatIslamicDateUr(new Date('2026-12-27T11:10:00'));
  assert.ok(hijri.length > 5, `Expected non-empty Islamic date, got "${hijri}"`);
  assert.ok(!hijri.includes('قبل مسیح'), `Hijri date must never contain قبل مسیح: ${hijri}`);
  assert.ok(!/\bBC\b|\bBCE\b/i.test(hijri), `Hijri date must never contain BC: ${hijri}`);
  assert.ok(/رجب|شعبان|رمضان|شوال|ذوالقعدہ|ذوالحجہ|محرم|صفر|ربیع|جمادی/.test(hijri), `Missing Islamic month: ${hijri}`);
  assert.equal(calculateBmi(0, 170), null);
  const normal = calculateBmi(70, 175);
  assert.ok(normal && normal.bmi > 22 && normal.bmi < 24 && normal.labelUr.length > 0);
  const ftIn = calculateBmiFeetInches(70, 5, 7);
  assert.ok(ftIn && ftIn.bmi >= 23 && ftIn.bmi <= 25 && ftIn.labelUr.length > 0);
  assert.equal(calculateBmiFeetInches(70, 0, 0), null);
});

test('Food encyclopedia has 200+ foods including دال ماش and accurate calorie calculation', () => {
  assert.ok(FOOD_ENCYCLOPEDIA.length >= 200, `Expected >= 200 foods, got ${FOOD_ENCYCLOPEDIA.length}`);
  const mash = searchFoods('دال ماش');
  assert.ok(mash.length >= 1, 'Expected دال ماش in food encyclopedia');
  const calc = calculateFoodNutrition(mash[0], 200);
  assert.ok(calc.calories > 100 && calc.protein > 5);
});
