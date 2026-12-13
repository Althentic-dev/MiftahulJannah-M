/** Kunci localStorage resmi aplikasi (selain IndexedDB). */
export const STORAGE_KEYS = {
  activeProfile: 'hs_active_profile_id',
  teacherMode: 'hs_teacher_mode_unlocked',
  uiPrefs: 'hs_ui_prefs',
} as const;

export interface UiPrefs {
  evaluasiTampilan?: 'daftar' | 'satu-per-satu';
  [key: string]: unknown;
}

export function readUiPrefs(): UiPrefs {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.uiPrefs);
    return raw ? (JSON.parse(raw) as UiPrefs) : {};
  } catch {
    return {};
  }
}

export function writeUiPrefs(prefs: UiPrefs): void {
  localStorage.setItem(STORAGE_KEYS.uiPrefs, JSON.stringify(prefs));
}
