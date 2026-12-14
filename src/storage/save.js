// localStorage wrapper. Storage can be missing or full (private mode, quota),
// and the game should keep working without it, so every call is guarded.
const KEYS = {
  settings: 'admiral.settings',
  match: 'admiral.match',
  online: 'admiral.online',
};

function read(store, key) {
  try {
    const value = store.getItem(key);
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
}

function write(store, key, value) {
  try {
    if (value === null) store.removeItem(key);
    else store.setItem(key, JSON.stringify(value));
  } catch {
    // not fatal: the game just won't be resumable
  }
}

export const loadSettings = () => read(localStorage, KEYS.settings);
export const saveSettings = (settings) => write(localStorage, KEYS.settings, settings);

/** Bot matches survive closing the tab. */
export const loadMatch = () => read(localStorage, KEYS.match);
export const saveMatch = (snapshot) => write(localStorage, KEYS.match, snapshot);
export const clearMatch = () => write(localStorage, KEYS.match, null);

/** Online matches only survive a reload of the same tab. */
export const loadOnline = () => read(sessionStorage, KEYS.online);
export const saveOnline = (snapshot) => write(sessionStorage, KEYS.online, snapshot);
export const clearOnline = () => write(sessionStorage, KEYS.online, null);
