import {
  CHI_GRID_POSITIONS,
  CHINH_TINH_INFO,
  DIA_CHI,
  MENH_CHU_BY_CHI,
  NAP_AM_60,
  PALACE_DESCRIPTIONS,
  PALACE_NAMES_CCW,
  THAN_CHU_BY_CHI,
  THIEN_CAN,
  TRANG_SINH_RING,
  TU_HOA_BY_CAN,
} from '../data/tuviData';
import { BirthProfile, TuViChart, TuViPalace, TuViStar } from '../types/esoteric';
import { convertSolarToLunar, getSexagenaryIndex } from './lunarCalendar';

const mod12 = (n: number): number => ((n % 12) + 12) % 12;

const CUC_BY_ELEMENT: Record<
  'Thủy' | 'Mộc' | 'Kim' | 'Thổ' | 'Hỏa',
  { name: string; num: 2 | 3 | 4 | 5 | 6; trangSinhStart: number }
> = {
  'Thủy': { name: 'Thủy Nhị Cục', num: 2, trangSinhStart: 8 }, // Thân
  'Mộc': { name: 'Mộc Tam Cục', num: 3, trangSinhStart: 11 }, // Hợi
  'Kim': { name: 'Kim Tứ Cục', num: 4, trangSinhStart: 5 },   // Tỵ
  'Thổ': { name: 'Thổ Ngũ Cục', num: 5, trangSinhStart: 8 },  // Thân
  'Hỏa': { name: 'Hỏa Lục Cục', num: 6, trangSinhStart: 2 },  // Dần
};

/**
 * Traditional Tử Vi star position from lunarDay (1..30) and cucNumber (2..6).
 * Standard rule: add minimal X >= 0 so (lunarDay + X) divisible by cucNumber.
 * Q = (lunarDay + X) / cucNumber. Start at Dần (index 2) moving forward (Q - 1).
 * If X is odd, move backward X steps; if X is even, move forward X steps.
 */
export function calculateTuViPosition(lunarDay: number, cucNumber: 2 | 3 | 4 | 5 | 6): number {
  const rem = lunarDay % cucNumber;
  const x = rem === 0 ? 0 : cucNumber - rem;
  const q = (lunarDay + x) / cucNumber;
  const baseIdx = 2 + (q - 1); // 2 = Dần
  const adjusted = x % 2 === 0 ? baseIdx + x : baseIdx - x;
  return mod12(adjusted);
}

/**
 * Thiên Phủ mirrors Tử Vi across the Dần (2) – Thân (8) axis:
 * (tuVi + thienPhu) % 12 === 4.
 */
export function calculateThienPhuPosition(tuViIdx: number): number {
  return mod12(4 - tuViIdx);
}

export function buildTuViChart(profile: BirthProfile): TuViChart {
  const lunar = convertSolarToLunar(
    profile.birthDay,
    profile.birthMonth,
    profile.birthYear,
    profile.birthHour,
  );

  // Month index 1..12; start at Dần (2), forward by (month - 1)
  const monthPos = mod12(2 + (lunar.lunarMonth - 1));
  // Mệnh: from monthPos, backward by hourChiIndex
  const menhChiIndex = mod12(monthPos - lunar.hourChiIndex);
  // Thân: from monthPos, forward by hourChiIndex
  const thanChiIndex = mod12(monthPos + lunar.hourChiIndex);

  // Palace Thiên Can via Ngũ Hổ Độn from year Can
  const yearCanIdx = THIEN_CAN.indexOf(lunar.yearCan as (typeof THIEN_CAN)[number]);
  const danCanIdx = (yearCanIdx * 2 + 2) % 10;

  const getPalaceCanIdx = (chiIdx: number): number => {
    const offsetFromDan = mod12(chiIdx - 2);
    return (danCanIdx + offsetFromDan) % 10;
  };

  // Cục determined by Nạp Âm of Mệnh palace Can-Chi
  const menhCanIdx = getPalaceCanIdx(menhChiIndex);
  const menhHoaGiapIdx = getSexagenaryIndex(menhCanIdx, menhChiIndex);
  const cucElement = NAP_AM_60[Math.floor(menhHoaGiapIdx / 2)].element;
  const cucInfo = CUC_BY_ELEMENT[cucElement];

  // 14 Chính Tinh positions
  const tuViChiIndex = calculateTuViPosition(lunar.lunarDay, cucInfo.num);
  const thienPhuChiIndex = calculateThienPhuPosition(tuViChiIndex);

  const starBuckets: Record<number, TuViStar[]> = {};
  for (let i = 0; i < 12; i++) starBuckets[i] = [];

  const pushStar = (chiIdx: number, name: string, type: TuViStar['type']) => {
    const info = CHINH_TINH_INFO[name];
    if (info) {
      starBuckets[mod12(chiIdx)].push({ ...info, type });
    } else {
      starBuckets[mod12(chiIdx)].push({
        name,
        type,
        element: 'Thổ',
        nature: name === 'Hóa Kỵ' ? 'Hung' : 'Cát',
        meaning: 'Biến hóa khí vận theo Thiên Can năm sinh.',
      });
    }
  };

  // Hệ Tử Vi (6 sao, ngược chiều kim đồng hồ)
  pushStar(tuViChiIndex, 'Tử Vi', 'chinh_tinh');
  pushStar(tuViChiIndex - 1, 'Thiên Cơ', 'chinh_tinh');
  pushStar(tuViChiIndex - 3, 'Thái Dương', 'chinh_tinh');
  pushStar(tuViChiIndex - 4, 'Vũ Khúc', 'chinh_tinh');
  pushStar(tuViChiIndex - 5, 'Thiên Đồng', 'chinh_tinh');
  pushStar(tuViChiIndex - 8, 'Liêm Trinh', 'chinh_tinh');

  // Hệ Thiên Phủ (8 sao, thuận chiều kim đồng hồ)
  pushStar(thienPhuChiIndex, 'Thiên Phủ', 'chinh_tinh');
  pushStar(thienPhuChiIndex + 1, 'Thái Âm', 'chinh_tinh');
  pushStar(thienPhuChiIndex + 2, 'Tham Lang', 'chinh_tinh');
  pushStar(thienPhuChiIndex + 3, 'Cự Môn', 'chinh_tinh');
  pushStar(thienPhuChiIndex + 4, 'Thiên Tướng', 'chinh_tinh');
  pushStar(thienPhuChiIndex + 5, 'Thiên Lương', 'chinh_tinh');
  pushStar(thienPhuChiIndex + 6, 'Thất Sát', 'chinh_tinh');
  pushStar(thienPhuChiIndex + 10, 'Phá Quân', 'chinh_tinh');

  // Tứ Hóa gắn kèm sao chính tinh tương ứng (Lộc, Quyền, Khoa, Kỵ)
  const tuHoaLabels = ['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ'] as const;
  const tuHoaTargets = TU_HOA_BY_CAN[lunar.yearCan];
  if (tuHoaTargets) {
    tuHoaTargets.forEach((targetStarName, hIdx) => {
      for (let i = 0; i < 12; i++) {
        if (starBuckets[i].some((s) => s.name === targetStarName)) {
          starBuckets[i].push({
            name: tuHoaLabels[hIdx],
            type: 'tu_hoa',
            element: hIdx === 3 ? 'Thủy' : hIdx === 0 ? 'Mộc' : hIdx === 1 ? 'Hỏa' : 'Kim',
            nature: hIdx === 3 ? 'Hung' : 'Cát',
            meaning: `${tuHoaLabels[hIdx]} đi cùng ${targetStarName}, làm nổi bật năng lượng chuyển hóa của cung này.`,
          });
          break;
        }
      }
    });
  }

  // Chiều đi Đại Hạn & Tràng Sinh: Dương Nam / Âm Nữ -> Thuận; Âm Nam / Dương Nữ -> Nghịch
  const isClockwise =
    (lunar.yinYang === 'Dương' && profile.gender === 'nam') ||
    (lunar.yinYang === 'Âm' && profile.gender === 'nu');

  const palaces: TuViPalace[] = Array.from({ length: 12 }, (_, chiIdx) => {
    const palaceNameIdx = mod12(chiIdx - menhChiIndex);
    const name = PALACE_NAMES_CCW[palaceNameIdx];
    const grid = CHI_GRID_POSITIONS[chiIdx];

    const stepDaiHan = isClockwise
      ? mod12(chiIdx - menhChiIndex)
      : mod12(menhChiIndex - chiIdx);
    const daiHan = cucInfo.num + stepDaiHan * 10;

    const stepTrangSinh = isClockwise
      ? mod12(chiIdx - cucInfo.trangSinhStart)
      : mod12(cucInfo.trangSinhStart - chiIdx);

    return {
      index: chiIdx,
      chi: DIA_CHI[chiIdx],
      can: THIEN_CAN[getPalaceCanIdx(chiIdx)],
      name,
      isMenh: chiIdx === menhChiIndex,
      isThan: chiIdx === thanChiIndex,
      stars: starBuckets[chiIdx],
      daiHan,
      trangSinh: TRANG_SINH_RING[stepTrangSinh],
      gridRow: grid.row,
      gridCol: grid.col,
      description: PALACE_DESCRIPTIONS[name],
    };
  });

  const menhPalace = palaces[menhChiIndex];
  const menhMainStars = menhPalace.stars
    .filter((s) => s.type === 'chinh_tinh')
    .map((s) => s.name);

  const summary =
    menhMainStars.length > 0
      ? `Mệnh tọa tại ${menhPalace.chi}, thủ cung bởi ${menhMainStars.join(' · ')} thuộc ${cucInfo.name} (${lunar.napAm}).`
      : `Mệnh vô chính diệu tọa tại ${menhPalace.chi} thuộc ${cucInfo.name} (${lunar.napAm}), mượn khí chính tinh cung Thiên Di xung chiếu.`;

  return {
    profile,
    lunar,
    cucName: cucInfo.name,
    cucNumber: cucInfo.num,
    cucElement,
    menhChiIndex,
    thanChiIndex,
    tuViChiIndex,
    thienPhuChiIndex,
    menhChu: MENH_CHU_BY_CHI[menhChiIndex],
    thanChu: THAN_CHU_BY_CHI[lunar.yearChi ? DIA_CHI.indexOf(lunar.yearChi as (typeof DIA_CHI)[number]) : 0],
    palaces,
    summary,
  };
}
