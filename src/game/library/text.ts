/**
 * Text folding for the catalogue: diacritics, transliteration marks and case
 * are ignored, so "Ibn Baṭṭūṭa", "ibn battuta" and "IBN BATTUTA" match.
 */

const SPECIAL: Record<string, string> = {
  ı: 'i',
  ł: 'l',
  Ł: 'l',
  ø: 'o',
  Ø: 'o',
  ß: 'ss',
  æ: 'ae',
  Æ: 'ae',
  œ: 'oe',
  Œ: 'oe',
  đ: 'd',
  Đ: 'd',
  þ: 'th',
  ð: 'd',
};

/** Strip diacritics, ʿayn/hamza and apostrophes, keeping case. */
export function foldCase(s: string): string {
  return (s || '')
    .replace(/[ıłŁøØßæÆœŒđĐþð]/g, (c) => SPECIAL[c] || c)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/['’]s\b/g, '')
    .replace(/[ʿʾʻ'’‘`´]/g, '');
}

/** Lower-case, strip diacritics, ʿayn/hamza and apostrophes. */
export function fold(s: string): string {
  return foldCase(s).toLowerCase();
}

const STOP = new Set(
  'a an and are as at be by for from in into is it its of on or the to was were with who what when where which why how did do does this that these those than then there their his her him he she they them we our you your i not no but if so'.split(
    ' ',
  ),
);

export function isStop(t: string) {
  return STOP.has(t);
}

/** A light English stemmer: enough to match plurals and possessives. */
export function stem(t: string): string {
  if (t.length <= 3 || /^\d/.test(t)) return t;
  if (t.endsWith('ies') && t.length > 4) return t.slice(0, -3) + 'y';
  if (/(ches|shes|sses|xes)$/.test(t)) return t.slice(0, -2);
  if (t.endsWith('s') && !/(ss|us|is|as)$/.test(t)) return t.slice(0, -1);
  return t;
}

/** Folded word tokens (numbers kept, commas inside numbers removed). */
export function words(s: string): string[] {
  return fold(s)
    .replace(/(\d),(\d{3})/g, '$1$2')
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
}

/** Stemmed tokens, stop-words removed. */
export function terms(s: string): string[] {
  return words(s)
    .filter((w) => !isStop(w))
    .map(stem);
}

export function slug(s: string, max = 48): string {
  return words(s).join('-').slice(0, max).replace(/-+$/, '');
}

/** Escape for HTML text and attributes. */
export function esc(s: string): string {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
