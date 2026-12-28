import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LOCALES, detectLanguage, format, setLanguage, t, upper } from '../src/i18n/i18n.js';

// collects "path" -> type for every leaf, so locales can be compared by shape.
// arrays of lines may differ in length between languages, so they only have to exist.
function shape(node, path = '', out = {}) {
  if (Array.isArray(node)) {
    out[path] = 'list';
  } else if (node && typeof node === 'object') {
    for (const [key, value] of Object.entries(node)) shape(value, path ? `${path}.${key}` : key, out);
  } else {
    out[path] = typeof node;
  }
  return out;
}

const reference = shape(LOCALES.tr);

for (const [code, locale] of Object.entries(LOCALES)) {
  test(`${code} has the same keys as tr`, () => {
    assert.deepEqual(Object.keys(shape(locale)).sort(), Object.keys(reference).sort());
  });

  // the english name needs no subtitle in english.
  const mayBeBlank = new Set(['app.localTitle']);

  test(`${code} has no empty texts or line lists`, () => {
    for (const [path, type] of Object.entries(shape(locale))) {
      if (mayBeBlank.has(path)) continue;
      const value = path.split('.').reduce((n, p) => n[p], locale);
      if (type === 'list') assert.ok(value.length > 0, `${code}: ${path} is empty`);
      if (type === 'string') assert.ok(value.trim().length > 0, `${code}: ${path} is blank`);
    }
  });

  test(`${code} duels match tr speaker for speaker`, () => {
    const speakers = (duels) => duels.map((d) => d.map((l) => `${l.by}${l.crew ? '+crew' : ''}`));
    assert.deepEqual(speakers(locale.duels), speakers(LOCALES.tr.duels));
  });
}

test('placeholders are filled and unknown ones are left alone', () => {
  assert.equal(format('{a} and {b}', { a: 1 }), '1 and {b}');
});

test('t falls back to the key for unknown entries', () => {
  setLanguage('de');
  assert.equal(t('battle.sunk', { ship: 'Nusret' }), 'Nusret ist gesunken!');
  assert.equal(t('nope.nothing'), 'nope.nothing');
});

test('browser language detection picks the first supported one', () => {
  assert.equal(detectLanguage(['fr-FR', 'de-AT', 'en']), 'de');
  assert.equal(detectLanguage(['ja']), 'en');
});

test('turkish upper case keeps the dotted İ', () => {
  setLanguage('tr');
  assert.equal(upper('sıra sende'), 'SIRA SENDE');
  assert.equal(upper('nişan'), 'NİŞAN');
});

test('spoken lines carry no bracketed translations', () => {
  const texts = (node) =>
    typeof node === 'string'
      ? [node]
      : Array.isArray(node)
        ? node.flatMap(texts)
        : node?.text
          ? [node.text]
          : Object.values(node || {}).flatMap(texts);
  for (const [code, locale] of Object.entries(LOCALES)) {
    for (const text of texts([locale.lines, locale.duels])) assert.doesNotMatch(text, /\(/, `${code}: ${text}`);
  }
});
