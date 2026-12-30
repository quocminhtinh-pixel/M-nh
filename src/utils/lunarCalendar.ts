import { CON_GIAP, DIA_CHI, NAP_AM_60, THIEN_CAN } from '../data/tuviData';
import { LunarDateInfo } from '../types/esoteric';

const PI = Math.PI;
const VN_TIME_ZONE = 7.0;

function INT(d: number): number {
  return Math.floor(d);
}

/**
 * Convert solar date (dd, mm, yy) to Julian Day Number (Hồ Ngọc Đức algorithm).
 */
export function jdFromDate(dd: number, mm: number, yy: number): number {
  const a = INT((14 - mm) / 12);
  const y = yy + 4800 - a;
  const m = mm + 12 * a - 3;
  let jd =
    dd +
    INT((153 * m + 2) / 5) +
    365 * y +
    INT(y / 4) -
    INT(y / 100) +
    INT(y / 400) -
    32045;
  if (jd < 2299161) {
    jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - 32083;
  }
  return jd;
}

/**
 * Compute the k-th New Moon day in local time zone (Jean Meeus).
 */
function getNewMoonDay(k: number, timeZone: number): number {
  const T = k / 1236.85;
  const T2 = T * T;
  const T3 = T2 * T;
  const dr = PI / 180;
  let Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
  Jd1 += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
  const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
  const Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
  const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
  let C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
  C1 -= 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
  C1 -= 0.0004 * Math.sin(dr * 3 * Mpr);
  C1 += 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
  C1 -= 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
  C1 -= 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
  C1 += 0.001 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));
  const deltat =
    T < -11
      ? 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3
      : -0.000278 + 0.000265 * T + 0.000262 * T2;
  const JdNew = Jd1 + C1 - deltat;
  return INT(JdNew + 0.5 + timeZone / 24);
}

/**
 * Solar longitude sector (0..11) for a Julian day number at local timezone.
 */
function getSunLongitude(jdn: number, timeZone: number): number {
  const T = (jdn - 2451545.5 - timeZone / 24) / 36525;
  const T2 = T * T;
  const dr = PI / 180;
  const M = 357.5291 + 35999.0503 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
  const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
  let DL = (1.9146 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
  DL += (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.00029 * Math.sin(dr * 3 * M);
  let L = (L0 + DL) * dr;
  L -= PI * 2 * INT(L / (PI * 2));
  return INT((L / PI) * 6);
}

function getLunarMonth11(yy: number, timeZone: number): number {
  const off = jdFromDate(31, 12, yy) - 2415021;
  const k = INT(off / 29.530588853);
  let nm = getNewMoonDay(k, timeZone);
  const sunLong = getSunLongitude(nm, timeZone);
  if (sunLong >= 9) {
    nm = getNewMoonDay(k - 1, timeZone);
  }
  return nm;
}

function getLeapMonthOffset(a11: number, timeZone: number): number {
  const k = INT((a11 - 2415021.076998695) / 29.530588853 + 0.5);
  let last = 0;
  let i = 1;
  let arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone);
  do {
    last = arc;
    i++;
    arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone);
  } while (arc !== last && i < 14);
  return i - 1;
}

/**
 * Compute sexagenary cycle index (0..59) for a given (canIndex 0..9, chiIndex 0..11).
 */
export function getSexagenaryIndex(canIndex: number, chiIndex: number): number {
  for (let i = 0; i < 60; i++) {
    if (i % 10 === canIndex && i % 12 === chiIndex) return i;
  }
  return 0;
}

/**
 * Convert birth hour (0..23) to Vietnamese Địa Chi hour index (0=Tý .. 11=Hợi).
 */
export function getHourChiIndex(hour: number): number {
  const normalized = ((hour % 24) + 24) % 24;
  return INT(((normalized + 1) % 24) / 2);
}

/**
 * Full Solar -> Vietnamese Lunar conversion + Can Chi (Year, Month, Day, Hour) + Nạp Âm.
 */
export function convertSolarToLunar(
  dd: number,
  mm: number,
  yy: number,
  hour = 12,
): LunarDateInfo {
  const dayNumber = jdFromDate(dd, mm, yy);
  const k = INT((dayNumber - 2415021.076998695) / 29.530588853);
  let monthStart = getNewMoonDay(k + 1, VN_TIME_ZONE);
  if (monthStart > dayNumber) {
    monthStart = getNewMoonDay(k, VN_TIME_ZONE);
  }

  let a11 = getLunarMonth11(yy, VN_TIME_ZONE);
  let b11 = a11;
  let lunarYear: number;
  if (a11 >= monthStart) {
    lunarYear = yy;
    a11 = getLunarMonth11(yy - 1, VN_TIME_ZONE);
  } else {
    lunarYear = yy + 1;
    b11 = getLunarMonth11(yy + 1, VN_TIME_ZONE);
  }

  const lunarDay = dayNumber - monthStart + 1;
  const diff = INT((monthStart - a11) / 29);
  let isLeapMonth = false;
  let lunarMonth = diff + 11;

  if (b11 - a11 > 365) {
    const leapMonthDiff = getLeapMonthOffset(a11, VN_TIME_ZONE);
    if (diff >= leapMonthDiff) {
      lunarMonth = diff + 10;
      if (diff === leapMonthDiff) {
        isLeapMonth = true;
      }
    }
  }
  if (lunarMonth > 12) lunarMonth -= 12;
  if (lunarMonth >= 11 && diff < 4) lunarYear -= 1;

  // Can Chi Năm
  const yearCanIdx = (lunarYear + 6) % 10;
  const yearChiIdx = (lunarYear + 8) % 12;

  // Can Chi Tháng (Ngũ Hổ Độn: tháng Giêng = Dần)
  const monthStartCanIdx = (yearCanIdx * 2 + 2) % 10;
  const monthCanIdx = (monthStartCanIdx + lunarMonth - 1) % 10;
  const monthChiIdx = (lunarMonth + 1) % 12; // tháng 1 -> Dần (2)

  // Can Chi Ngày (based on Julian Day Number)
  const dayCanIdx = (dayNumber + 9) % 10;
  const dayChiIdx = (dayNumber + 1) % 12;

  // Can Chi Giờ (Ngũ Thử Độn)
  const hourChiIndex = getHourChiIndex(hour);
  const hourStartCanIdx = (dayCanIdx * 2) % 10;
  const hourCanIdx = (hourStartCanIdx + hourChiIndex) % 10;

  const hoaGiapIdx = getSexagenaryIndex(yearCanIdx, yearChiIdx);
  const napAm = NAP_AM_60[INT(hoaGiapIdx / 2)];
  const yinYang: 'Dương' | 'Âm' = yearCanIdx % 2 === 0 ? 'Dương' : 'Âm';

  return {
    lunarDay,
    lunarMonth,
    lunarYear,
    isLeapMonth,
    jd: dayNumber,
    yearCan: THIEN_CAN[yearCanIdx],
    yearChi: DIA_CHI[yearChiIdx],
    monthCan: THIEN_CAN[monthCanIdx],
    monthChi: DIA_CHI[monthChiIdx],
    dayCan: THIEN_CAN[dayCanIdx],
    dayChi: DIA_CHI[dayChiIdx],
    hourCan: THIEN_CAN[hourCanIdx],
    hourChi: DIA_CHI[hourChiIndex],
    hourChiIndex,
    napAm: napAm.name,
    napAmElement: napAm.element,
    yinYang,
    conGiap: CON_GIAP[yearChiIdx],
  };
}
