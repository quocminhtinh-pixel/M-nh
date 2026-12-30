import { PLANET_MEANINGS, ZODIAC_SIGNS } from '../data/zodiacData';
import { AstrologyChart, BirthProfile, PlanetaryPosition } from '../types/esoteric';
import { jdFromDate } from './lunarCalendar';

const norm360 = (deg: number): number => ((deg % 360) + 360) % 360;

/**
 * Determine tropical zodiac sign index (0=Aries .. 11=Pisces) from solar longitude (deg).
 */
export function signIndexFromLongitude(lon: number): number {
  return Math.floor(norm360(lon) / 30);
}

/**
 * Mean heliocentric/geocentric ecliptic longitudes for natal chart computation.
 * Uses Julian centuries since J2000.0 (accurate within ~1-2° for Sun/inner planets,
 * educational astrological reference grade).
 */
export function buildAstrologyChart(profile: BirthProfile): AstrologyChart {
  const jdBase = jdFromDate(profile.birthDay, profile.birthMonth, profile.birthYear);
  const utcHour = profile.birthHour - 7 + profile.birthMinute / 60;
  const jd = jdBase - 0.5 + utcHour / 24;
  const d = jd - 2451545.0; // days since J2000.0

  // Sun longitude (Meeus low-precision formula)
  const L = norm360(280.46 + 0.9856474 * d);
  const g = (norm360(357.528 + 0.9856003 * d) * Math.PI) / 180;
  const sunLon = norm360(L + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g));

  // Moon longitude (principal terms)
  const Lm = norm360(218.316 + 13.176396 * d);
  const Mm = (norm360(134.963 + 13.064993 * d) * Math.PI) / 180;
  const Dm = (norm360(297.85 + 12.190749 * d) * Math.PI) / 180;
  const moonLon = norm360(
    Lm + 6.289 * Math.sin(Mm) + 1.274 * Math.sin(2 * Dm - Mm) + 0.658 * Math.sin(2 * Dm),
  );

  // Planets (mean orbital progression adjusted slightly by equation of center)
  const mercuryLon = norm360(sunLon + 22 * Math.sin(((252.251 + 4.09233445 * d) * Math.PI) / 180));
  const venusLon = norm360(sunLon + 41 * Math.sin(((181.979 + 1.60213034 * d) * Math.PI) / 180));
  const marsLon = norm360(355.433 + 0.52402068 * d + 10.69 * Math.sin(((19.373 + 0.52402068 * d) * Math.PI) / 180));
  const jupiterLon = norm360(34.351 + 0.08309121 * d + 5.55 * Math.sin(((20.02 + 0.08309121 * d) * Math.PI) / 180));
  const saturnLon = norm360(50.077 + 0.03345965 * d + 6.4 * Math.sin(((317.02 + 0.03345965 * d) * Math.PI) / 180));

  // Ascendant approximation for Vietnam average latitude (16.0°N, 106.0°E)
  const lst = norm360(280.46061837 + 360.98564736629 * d + 106.0);
  const eps = (23.4393 * Math.PI) / 180;
  const lat = (16.0 * Math.PI) / 180;
  const lstRad = (lst * Math.PI) / 180;
  const ascRad = Math.atan2(
    Math.cos(lstRad),
    -Math.sin(lstRad) * Math.cos(eps) - Math.tan(lat) * Math.sin(eps),
  );
  const ascLon = norm360((ascRad * 180) / Math.PI);

  const ascSignIdx = signIndexFromLongitude(ascLon);

  const rawPlanets: { planet: string; planetVi: string; symbol: string; lon: number }[] = [
    { planet: 'Sun', planetVi: 'Mặt Trời', symbol: '☉', lon: sunLon },
    { planet: 'Moon', planetVi: 'Mặt Trăng', symbol: '☽', lon: moonLon },
    { planet: 'Mercury', planetVi: 'Sao Thủy', symbol: '☿', lon: mercuryLon },
    { planet: 'Venus', planetVi: 'Sao Kim', symbol: '♀', lon: venusLon },
    { planet: 'Mars', planetVi: 'Sao Hỏa', symbol: '♂', lon: marsLon },
    { planet: 'Jupiter', planetVi: 'Sao Mộc', symbol: '♃', lon: jupiterLon },
    { planet: 'Saturn', planetVi: 'Sao Thổ', symbol: '♄', lon: saturnLon },
  ];

  const elements: Record<'Lửa' | 'Đất' | 'Khí' | 'Nước', number> = {
    Lửa: 0,
    Đất: 0,
    Khí: 0,
    Nước: 0,
  };
  const modalities: Record<'Tiên phong' | 'Kiên định' | 'Biến đổi', number> = {
    'Tiên phong': 0,
    'Kiên định': 0,
    'Biến đổi': 0,
  };

  const planets: PlanetaryPosition[] = rawPlanets.map((p) => {
    const signIndex = signIndexFromLongitude(p.lon);
    const sign = ZODIAC_SIGNS[signIndex];
    const degreeInSign = Math.round((norm360(p.lon) % 30) * 10) / 10;
    const house = ((signIndex - ascSignIdx + 12) % 12) + 1;
    elements[sign.element] += 1;
    modalities[sign.modality] += 1;
    return {
      planet: p.planet,
      planetVi: p.planetVi,
      symbol: p.symbol,
      longitude: norm360(p.lon),
      signIndex,
      signNameVi: sign.nameVi,
      signSymbol: sign.symbol,
      degreeInSign,
      house,
      element: sign.element,
      meaning: PLANET_MEANINGS[p.planet],
    };
  });

  const risingSign = ZODIAC_SIGNS[ascSignIdx];
  elements[risingSign.element] += 1;
  modalities[risingSign.modality] += 1;

  const dominantElement = (Object.entries(elements).sort((a, b) => b[1] - a[1])[0]?.[0] ??
    'Lửa') as 'Lửa' | 'Đất' | 'Khí' | 'Nước';

  return {
    sunSign: ZODIAC_SIGNS[signIndexFromLongitude(sunLon)],
    moonSign: ZODIAC_SIGNS[signIndexFromLongitude(moonLon)],
    risingSign,
    planets,
    elements,
    modalities,
    dominantElement,
  };
}
