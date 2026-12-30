import { findHexagramByBinary } from '../data/ichingData';
import { CoinCastLine, IChingReading, LifeDomainId } from '../types/esoteric';

export function castThreeCoins(lineNumber: number, rng: () => number = Math.random): CoinCastLine {
  const toss = () => (rng() >= 0.5 ? 3 : 2); // 3 = ngửa (dương), 2 = sấp (âm)
  const coins: [number, number, number] = [toss(), toss(), toss()];
  const sum = (coins[0] + coins[1] + coins[2]) as 6 | 7 | 8 | 9;
  const isYang = sum === 7 || sum === 9;
  const isChanging = sum === 6 || sum === 9;
  const labelMap: Record<6 | 7 | 8 | 9, string> = {
    6: 'Lão Âm (động)',
    7: 'Thiếu Dương',
    8: 'Thiếu Âm',
    9: 'Lão Dương (động)',
  };
  return {
    lineNumber,
    coins,
    sum,
    isYang,
    isChanging,
    label: labelMap[sum],
  };
}

export function buildIChingReading(
  lines: CoinCastLine[],
  question: string,
  domain: LifeDomainId,
): IChingReading {
  const sorted = [...lines].sort((a, b) => a.lineNumber - b.lineNumber);
  const primaryBinary = sorted.map((l) => (l.isYang ? '1' : '0')).join('');
  const changingLines = sorted.filter((l) => l.isChanging).map((l) => l.lineNumber);
  const relatingBinary =
    changingLines.length > 0
      ? sorted.map((l) => (l.isChanging ? (l.isYang ? '0' : '1') : l.isYang ? '1' : '0')).join('')
      : null;

  return {
    question: question.trim() || 'Lời khuyên tổng quát cho giai đoạn hiện tại',
    domain,
    lines: sorted,
    primary: findHexagramByBinary(primaryBinary),
    relating: relatingBinary ? findHexagramByBinary(relatingBinary) : null,
    changingLines,
    timestamp: new Date().toISOString(),
  };
}
