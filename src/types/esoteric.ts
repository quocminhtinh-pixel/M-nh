export type ViewId = 'home' | 'tuvi' | 'astrology' | 'tarot' | 'iching';

export type LifeDomainId =
  | 'tong_quan'
  | 'tinh_duyen'
  | 'gia_dao'
  | 'su_nghiep'
  | 'tai_loc'
  | 'suc_khoe'
  | 'qua_khu';

export interface LifeDomain {
  id: LifeDomainId;
  label: string;
  shortLabel: string;
  description: string;
  focusPrompt: string;
}

export type Gender = 'nam' | 'nu';

export interface BirthProfile {
  fullName: string;
  birthYear: number;
  birthMonth: number; // 1-12 solar
  birthDay: number; // 1-31 solar
  birthHour: number; // 0-23
  birthMinute: number; // 0-59
  gender: Gender;
  birthPlace: string;
}

export interface LunarDateInfo {
  lunarDay: number;
  lunarMonth: number;
  lunarYear: number;
  isLeapMonth: boolean;
  jd: number;
  yearCan: string;
  yearChi: string;
  monthCan: string;
  monthChi: string;
  dayCan: string;
  dayChi: string;
  hourCan: string;
  hourChi: string;
  hourChiIndex: number; // 0 = Tý .. 11 = Hợi
  napAm: string;
  napAmElement: 'Kim' | 'Mộc' | 'Thủy' | 'Hỏa' | 'Thổ';
  yinYang: 'Dương' | 'Âm';
  conGiap: string;
}

export interface TuViStar {
  name: string;
  type: 'chinh_tinh' | 'phu_tinh' | 'tu_hoa';
  element: 'Kim' | 'Mộc' | 'Thủy' | 'Hỏa' | 'Thổ';
  nature: 'Cát' | 'Hung' | 'Trung';
  brightness?: string;
  meaning: string;
}

export interface TuViPalace {
  index: number; // 0 = Tý, 1 = Sửu, ..., 11 = Hợi
  chi: string;
  can: string;
  name: string; // Mệnh, Phụ Mẫu, ...
  isMenh: boolean;
  isThan: boolean;
  stars: TuViStar[];
  daiHan: number;
  trangSinh: string;
  gridRow: number; // 1..4 in 4x4 traditional chart
  gridCol: number; // 1..4
  description: string;
}

export interface TuViChart {
  profile: BirthProfile;
  lunar: LunarDateInfo;
  cucName: string;
  cucNumber: 2 | 3 | 4 | 5 | 6;
  cucElement: 'Kim' | 'Mộc' | 'Thủy' | 'Hỏa' | 'Thổ';
  menhChiIndex: number;
  thanChiIndex: number;
  tuViChiIndex: number;
  thienPhuChiIndex: number;
  menhChu: string;
  thanChu: string;
  palaces: TuViPalace[];
  summary: string;
}

export interface ZodiacSignInfo {
  id: string;
  nameVi: string;
  nameEn: string;
  symbol: string;
  element: 'Lửa' | 'Đất' | 'Khí' | 'Nước';
  modality: 'Tiên phong' | 'Kiên định' | 'Biến đổi';
  ruler: string;
  dateRange: string;
  keywords: string[];
  strengths: string;
  shadows: string;
  loveAdvice: string;
  careerAdvice: string;
}

export interface PlanetaryPosition {
  planet: string;
  planetVi: string;
  symbol: string;
  longitude: number; // 0..360
  signIndex: number;
  signNameVi: string;
  signSymbol: string;
  degreeInSign: number;
  house: number;
  element: 'Lửa' | 'Đất' | 'Khí' | 'Nước';
  meaning: string;
}

export interface AstrologyChart {
  sunSign: ZodiacSignInfo;
  moonSign: ZodiacSignInfo;
  risingSign: ZodiacSignInfo;
  planets: PlanetaryPosition[];
  elements: Record<'Lửa' | 'Đất' | 'Khí' | 'Nước', number>;
  modalities: Record<'Tiên phong' | 'Kiên định' | 'Biến đổi', number>;
  dominantElement: 'Lửa' | 'Đất' | 'Khí' | 'Nước';
}

export type TarotSuit = 'major' | 'wands' | 'cups' | 'swords' | 'pentacles';

export interface TarotCard {
  id: number;
  code: string;
  nameEn: string;
  nameVi: string;
  arcana: 'Major' | 'Minor';
  suit: TarotSuit;
  number: number;
  romanNumeral?: string;
  element: string;
  astrology: string;
  keywordsUpright: string[];
  keywordsReversed: string[];
  uprightMeaning: string;
  reversedMeaning: string;
  domains: Record<Exclude<LifeDomainId, 'tong_quan'>, string>;
}

export interface DrawnTarotCard {
  card: TarotCard;
  position: string;
  isReversed: boolean;
  isRevealed: boolean;
}

export interface Hexagram {
  number: number; // 1..64
  kingWenIndex: number;
  nameVi: string;
  nameHan: string;
  binary: string; // 6 chars bottom-to-top: '1' = Dương (solid), '0' = Âm (broken)
  upperTrigram: string;
  lowerTrigram: string;
  symbol: string;
  judgment: string;
  image: string;
  overall: string;
  domains: Record<'tinh_duyen' | 'su_nghiep' | 'tai_loc' | 'gia_dao' | 'suc_khoe', string>;
}

export interface CoinCastLine {
  lineNumber: number; // 1 (bottom) .. 6 (top)
  coins: [number, number, number]; // 2 = sấp (âm), 3 = ngửa (dương)
  sum: 6 | 7 | 8 | 9; // 6=Lão Âm(động), 7=Thiếu Dương, 8=Thiếu Âm, 9=Lão Dương(động)
  isYang: boolean;
  isChanging: boolean;
  label: string;
}

export interface IChingReading {
  question: string;
  domain: LifeDomainId;
  lines: CoinCastLine[];
  primary: Hexagram;
  relating: Hexagram | null;
  changingLines: number[];
  timestamp: string;
}

export interface NumerologyProfile {
  fullNameNormalized: string;
  lifePath: number;
  destiny: number;
  soulUrge: number;
  personality: number;
  attitude: number;
  personalYear: number;
  maturity: number;
  pinnacles: { number: number; ageRange: string }[];
  lifePathMeaning: { title: string; summary: string; strengths: string; challenges: string; advice: string };
  personalYearMeaning: string;
}

export interface ReadingHistoryItem {
  id: string;
  type: 'tuvi' | 'astrology' | 'tarot' | 'iching' | 'numerology' | 'consultation';
  domain: LifeDomainId;
  title: string;
  summary: string;
  timestamp: string;
  content?: string;
}

export interface ConsultationMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
}
