import assert from 'node:assert/strict';
import test from 'node:test';
import { HEXAGRAMS } from '../data/ichingData';
import { TAROT_DECK } from '../data/tarotData';
import { ZODIAC_SIGNS } from '../data/zodiacData';
import { buildAstrologyChart } from './astrologyEngine';
import { buildIChingReading, castThreeCoins } from './ichingEngine';
import { convertSolarToLunar } from './lunarCalendar';
import { calculateNumerologyProfile, normalizeVietnameseName, reduceNumber } from './numerologyEngine';
import { buildTuViChart, calculateThienPhuPosition, calculateTuViPosition } from './tuviEngine';

test('reference esoteric datasets are complete', () => {
  assert.equal(TAROT_DECK.length, 78, 'Tarot deck must contain full 78 Rider-Waite cards');
  assert.equal(TAROT_DECK.filter((c) => c.arcana === 'Major').length, 22);
  assert.equal(TAROT_DECK.filter((c) => c.arcana === 'Minor').length, 56);
  assert.equal(HEXAGRAMS.length, 64, 'I Ching must contain all 64 King Wen hexagrams');
  assert.equal(new Set(HEXAGRAMS.map((h) => h.binary)).size, 64, 'Every hexagram binary must be unique');
  assert.equal(ZODIAC_SIGNS.length, 12, 'Western Zodiac must contain 12 signs');
});

test('Vietnamese Lunar conversion matches known Tết milestones', () => {
  // Tết Giáp Thìn 2024: 10/02/2024 Dương = 01/01/2024 Âm
  const tet2024 = convertSolarToLunar(10, 2, 2024, 9);
  assert.equal(tet2024.lunarDay, 1);
  assert.equal(tet2024.lunarMonth, 1);
  assert.equal(tet2024.lunarYear, 2024);
  assert.equal(tet2024.yearCan, 'Giáp');
  assert.equal(tet2024.yearChi, 'Thìn');
  assert.equal(tet2024.napAm, 'Phú Đăng Hỏa');

  // Tết Ất Tỵ 2025: 29/01/2025 Dương = 01/01/2025 Âm
  const tet2025 = convertSolarToLunar(29, 1, 2025, 10);
  assert.equal(tet2025.lunarDay, 1);
  assert.equal(tet2025.lunarMonth, 1);
  assert.equal(tet2025.yearCan, 'Ất');
  assert.equal(tet2025.yearChi, 'Tỵ');
});

test('Tử Vi Đẩu Số places all 14 Chính Tinh and mirrors Thiên Phủ across Dần-Thân axis', () => {
  for (let tv = 0; tv < 12; tv++) {
    const tp = calculateThienPhuPosition(tv);
    assert.equal((tv + tp) % 12, 4);
  }
  assert.equal(calculateTuViPosition(1, 2), 1); // Thủy nhị cục ngày 1 -> Sửu (1)

  const chart = buildTuViChart({
    fullName: 'Nguyễn Minh An',
    birthYear: 1995,
    birthMonth: 8,
    birthDay: 15,
    birthHour: 9,
    birthMinute: 30,
    gender: 'nu',
    birthPlace: 'Hà Nội',
  });
  assert.equal(chart.palaces.length, 12);
  assert.equal(chart.palaces.filter((p) => p.isMenh).length, 1);
  assert.equal(chart.palaces.filter((p) => p.isThan).length, 1);
  const allMainStars = chart.palaces.flatMap((p) => p.stars.filter((s) => s.type === 'chinh_tinh'));
  assert.equal(allMainStars.length, 14, 'Exactly 14 Chính Tinh must be placed');
  assert.equal(new Set(allMainStars.map((s) => s.name)).size, 14);
});

test('Astrology natal chart computes valid Sun sign and balanced elements', () => {
  const leoChart = buildAstrologyChart({
    fullName: 'Test Leo',
    birthYear: 1995,
    birthMonth: 8,
    birthDay: 15,
    birthHour: 9,
    birthMinute: 30,
    gender: 'nu',
    birthPlace: 'Hà Nội',
  });
  assert.equal(leoChart.sunSign.id, 'leo');
  assert.equal(leoChart.planets.length, 7);
  const totalElements = Object.values(leoChart.elements).reduce((a, b) => a + b, 0);
  assert.equal(totalElements, 8); // 7 planets + Ascendant
});

test('I Ching 3-coin cast produces valid primary and relating hexagrams', () => {
  const fixedLine = castThreeCoins(1, () => 0.9); // 3+3+3 = 9 Lão Dương (động)
  assert.equal(fixedLine.sum, 9);
  assert.equal(fixedLine.isYang, true);
  assert.equal(fixedLine.isChanging, true);

  const lines = [1, 2, 3, 4, 5, 6].map((n) => castThreeCoins(n, () => 0.9));
  const reading = buildIChingReading(lines, 'Sự nghiệp', 'su_nghiep');
  assert.equal(reading.primary.number, 1); // Thuần Càn
  assert.equal(reading.relating?.number, 2); // Thuần Khôn
  assert.equal(reading.changingLines.length, 6);
});

test('Numerology strips Vietnamese diacritics and preserves master numbers', () => {
  assert.equal(normalizeVietnameseName('Đặng Đức Minh'), 'DANG DUC MINH');
  assert.equal(reduceNumber(29, true), 11);
  assert.equal(reduceNumber(22, true), 22);
  assert.equal(reduceNumber(1995, false), 6);

  const profile = calculateNumerologyProfile('Nguyễn Minh An', 15, 8, 1995, 2026);
  assert.equal(profile.fullNameNormalized, 'NGUYEN MINH AN');
  assert.ok(profile.lifePath >= 1 && profile.lifePath <= 33);
  assert.equal(profile.pinnacles.length, 4);
});
