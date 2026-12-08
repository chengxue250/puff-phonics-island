import { AppSettings, ChildProgress, PhonemeId } from '../types/phonics';

const PROGRESS_KEY = 'puff_phonics_progress_v1';
const SETTINGS_KEY = 'puff_phonics_settings_v1';

export const DEFAULT_PROGRESS: ChildProgress = {
  stars: 3,
  completedPhonemes: [],
  practicedMouths: [],
  tappedWords: [],
  blendedWords: [],
  recordingsCount: 0,
  gamesWon: 0,
  unlockedStickers: ['sun', 'apple', 'cat'],
  placedStickers: [
    { id: 'sun', x: 18, y: 22 },
    { id: 'apple', x: 52, y: 58 },
    { id: 'cat', x: 78, y: 34 },
  ],
};

export const DEFAULT_SETTINGS: AppSettings = {
  speechRate: 'slow',
  showChinese: true,
  preferredVoiceURI: '',
  eyeCareMinutes: 15,
  soundEffects: true,
};

export function loadProgress(): ChildProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<ChildProgress>;
    return { ...DEFAULT_PROGRESS, ...parsed };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: ChildProgress): void {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // ignore storage quota errors
  }
}

export function loadSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...(JSON.parse(raw) as Partial<AppSettings>) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: AppSettings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // ignore
  }
}

export function addUnique<T>(list: T[], item: T): T[] {
  return list.includes(item) ? list : [...list, item];
}

export function getPhonemeStarCount(progress: ChildProgress, id: PhonemeId, wordIds: string[]): number {
  let count = 0;
  if (progress.practicedMouths.includes(id)) count += 1;
  const tappedInUnit = wordIds.filter((w) => progress.tappedWords.includes(w)).length;
  if (tappedInUnit >= 3) count += 1;
  if (progress.completedPhonemes.includes(id)) count += 1;
  return Math.min(3, count);
}
