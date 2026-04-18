// ─── Storage Utility ─────────────────────────────────────────────────────────
// Handles all localStorage read/write operations for room data and settings.

const STORAGE_KEY = 'room_allocation_data';
const SETTINGS_KEY = 'room_allocation_settings';

const DEFAULT_SETTINGS = {
  enforceGenderConstraint: true,
};

/**
 * Load rooms from localStorage.
 * Returns null if no data found or data is corrupt.
 */
export function loadRooms() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return null;
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return null;
    }

    return parsed;
  } catch {
    console.error('[Storage] Failed to parse rooms data from localStorage.');
    return null;
  }
}

/**
 * Persist rooms array to localStorage.
 * @param {Array} rooms - The array of room objects to save.
 */
export function saveRooms(rooms) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(rooms));
  } catch (e) {
    console.error('[Storage] Failed to save rooms:', e);
  }
}

/**
 * Clear all room data from localStorage.
 */
export function clearRooms() {
  localStorage.removeItem(STORAGE_KEY);
}

/**
 * Load settings from localStorage. Falls back to defaults on invalid data.
 */
export function loadSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) {
      return { ...DEFAULT_SETTINGS };
    }

    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') {
      return { ...DEFAULT_SETTINGS };
    }

    return {
      ...DEFAULT_SETTINGS,
      ...parsed,
    };
  } catch {
    console.error('[Storage] Failed to parse settings data from localStorage.');
    return { ...DEFAULT_SETTINGS };
  }
}

/**
 * Persist app settings to localStorage.
 * @param {{ enforceGenderConstraint: boolean }} settings
 */
export function saveSettings(settings) {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (e) {
    console.error('[Storage] Failed to save settings:', e);
  }
}
