import type { BookmarkEntry, StudySettings } from '../types/study';

const KEYS = {
  theme: 'om-study-theme',
  bookmarks: 'om-study-bookmarks',
  settings: 'om-study-settings',
  visited: 'om-study-visited',
  masteredCards: 'om-study-mastered-cards',
};

export const DEFAULT_SETTINGS: StudySettings = {
  fontSize: 'md',
  showWorkedHints: true,
  autoMarkVisited: true,
};

export function loadBookmarks(): BookmarkEntry[] {
  try {
    const raw = localStorage.getItem(KEYS.bookmarks);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveBookmarks(items: BookmarkEntry[]) {
  try {
    localStorage.setItem(KEYS.bookmarks, JSON.stringify(items));
  } catch {
    // ignore storage quota errors
  }
}

export function loadSettings(): StudySettings {
  try {
    const raw = localStorage.getItem(KEYS.settings);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: StudySettings) {
  try {
    localStorage.setItem(KEYS.settings, JSON.stringify(settings));
  } catch {
    // ignore
  }
}

export function loadVisited(): string[] {
  try {
    const raw = localStorage.getItem(KEYS.visited);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveVisited(visited: string[]) {
  try {
    localStorage.setItem(KEYS.visited, JSON.stringify(visited));
  } catch {
    // ignore
  }
}

export function loadMasteredCards(): string[] {
  try {
    const raw = localStorage.getItem(KEYS.masteredCards);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveMasteredCards(ids: string[]) {
  try {
    localStorage.setItem(KEYS.masteredCards, JSON.stringify(ids));
  } catch {
    // ignore
  }
}

export function saveThemePreference(isDark: boolean) {
  try {
    localStorage.setItem(KEYS.theme, isDark ? 'dark' : 'light');
  } catch {
    // ignore
  }
}
