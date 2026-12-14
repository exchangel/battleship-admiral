// Minimal i18n: nested plain objects, dot-path keys and {placeholders}.
// Kept free of DOM access so it can be tested in Node.
import tr from './tr.js';
import en from './en.js';
import de from './de.js';

export const LOCALES = { tr, en, de };

export const LANGUAGES = Object.freeze([
  { code: 'tr', label: 'Türkçe' },
  { code: 'en', label: 'English' },
  { code: 'de', label: 'Deutsch' },
]);

const FALLBACK = 'en';
let current = 'tr';

export function setLanguage(code) {
  current = LOCALES[code] ? code : FALLBACK;
  return current;
}

export const getLanguage = () => current;

/** Picks the first supported language from the browser's preference list. */
export function detectLanguage(preferred = []) {
  for (const tag of preferred) {
    const code = String(tag).slice(0, 2).toLowerCase();
    if (LOCALES[code]) return code;
  }
  return FALLBACK;
}

function lookup(locale, key) {
  return key.split('.').reduce((node, part) => (node == null ? undefined : node[part]), locale);
}

export function format(text, params = {}) {
  return text.replace(/\{(\w+)\}/g, (match, name) => (name in params ? String(params[name]) : match));
}

/** Raw value at `key` (string, array or object), falling back to English. */
export function raw(key) {
  const value = lookup(LOCALES[current], key);
  return value === undefined ? lookup(LOCALES[FALLBACK], key) : value;
}

export function t(key, params) {
  const value = raw(key);
  if (typeof value !== 'string') return key;
  return format(value, params);
}

/** Language-aware upper case; Turkish needs 'i' -> 'İ'. */
export const upper = (text) => text.toLocaleUpperCase(current);
