import { BirthProfile, ReadingHistoryItem } from '../types/esoteric';

const PROFILE_KEY = 'thien_co_profile_v1';
const HISTORY_KEY = 'thien_co_history_v1';
const MAX_HISTORY = 30;

export const DEFAULT_PROFILE: BirthProfile = {
  fullName: 'Nguyễn Minh An',
  birthYear: 1995,
  birthMonth: 8,
  birthDay: 15,
  birthHour: 9,
  birthMinute: 30,
  gender: 'nu',
  birthPlace: 'Hà Nội, Việt Nam',
};

export function loadBirthProfile(): BirthProfile {
  try {
    const raw = window.localStorage.getItem(PROFILE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw) as Partial<BirthProfile>;
    if (
      typeof parsed.fullName === 'string' &&
      typeof parsed.birthYear === 'number' &&
      typeof parsed.birthMonth === 'number' &&
      typeof parsed.birthDay === 'number'
    ) {
      return {
        fullName: parsed.fullName,
        birthYear: Math.min(2100, Math.max(1900, parsed.birthYear)),
        birthMonth: Math.min(12, Math.max(1, parsed.birthMonth)),
        birthDay: Math.min(31, Math.max(1, parsed.birthDay)),
        birthHour: typeof parsed.birthHour === 'number' ? Math.min(23, Math.max(0, parsed.birthHour)) : 9,
        birthMinute: typeof parsed.birthMinute === 'number' ? Math.min(59, Math.max(0, parsed.birthMinute)) : 0,
        gender: parsed.gender === 'nam' ? 'nam' : 'nu',
        birthPlace: typeof parsed.birthPlace === 'string' ? parsed.birthPlace : 'Việt Nam',
      };
    }
  } catch {
    // Ignore storage access errors in private contexts
  }
  return DEFAULT_PROFILE;
}

export function saveBirthProfile(profile: BirthProfile): void {
  try {
    window.localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore quota errors
  }
}

export function loadReadingHistory(): ReadingHistoryItem[] {
  try {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, MAX_HISTORY) : [];
  } catch {
    return [];
  }
}

export function appendReadingHistory(item: Omit<ReadingHistoryItem, 'id' | 'timestamp'>): ReadingHistoryItem[] {
  const existing = loadReadingHistory();
  const next: ReadingHistoryItem[] = [
    {
      ...item,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      timestamp: new Date().toISOString(),
    },
    ...existing,
  ].slice(0, MAX_HISTORY);
  try {
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
  } catch {
    // Ignore quota errors
  }
  return next;
}

export function clearReadingHistory(): ReadingHistoryItem[] {
  try {
    window.localStorage.removeItem(HISTORY_KEY);
  } catch {
    // Ignore storage errors
  }
  return [];
}
