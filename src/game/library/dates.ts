/**
 * Turning the content's date phrases ("c. 1250–1190 BCE", "Written c. 1252–60;
 * describing 1218–20", "c. 73,000 BP") into numeric year ranges for the
 * catalogue's date facet. Years are astronomical-ish: negative = BCE.
 * BP and "years ago" count back from 1950, the radiocarbon convention.
 */

export interface YearRange {
  from: number;
  to: number;
}

const NOW = new Date().getFullYear();
const ORD_WORDS: Record<string, number> = {
  first: 1,
  second: 2,
  third: 3,
  fourth: 4,
  fifth: 5,
  sixth: 6,
  seventh: 7,
  eighth: 8,
  ninth: 9,
  tenth: 10,
  eleventh: 11,
  twelfth: 12,
  thirteenth: 13,
  fourteenth: 14,
  fifteenth: 15,
  sixteenth: 16,
  seventeenth: 17,
  eighteenth: 18,
  nineteenth: 19,
  twentieth: 20,
  'twenty-first': 21,
};

type Era = 'bce' | 'ce' | 'bp';

/** The era marker that governs a number: the first one after it in the clause. */
function eraAfter(s: string, at: number): Era | null {
  const rest = s.slice(at);
  const m = rest.match(/\b(BCE|BC|CE|AD|BP|years ago)\b/);
  if (!m) return null;
  const k = m[1];
  return k === 'BCE' || k === 'BC' ? 'bce' : k === 'BP' || k === 'years ago' ? 'bp' : 'ce';
}

function toYear(n: number, era: Era | null): number {
  if (era === 'bce') return -n;
  if (era === 'bp') return 1950 - n;
  return n;
}

function centuryRange(c: number, era: Era | null, mil = false): YearRange {
  const size = mil ? 1000 : 100;
  if (era === 'bce') return { from: -c * size, to: -(c - 1) * size - 1 };
  return { from: (c - 1) * size + 1, to: c * size };
}

function scan(s: string): YearRange[] {
  const out: YearRange[] = [];
  let t = s.replace(/(\d),(\d{3})/g, '$1$2');
  // Islamic-calendar years are not CE years.
  t = t.replace(/\b\d{1,4}\s*AH\b/g, ' ');
  // Ordinal centuries and millennia: "5th–2nd c. BCE", "early 13th century", "Tenth millennium BCE".
  const ordRe = /\b(\d{1,2})(?:st|nd|rd|th)(?:\s*(?:–|-|to|or)\s*(\d{1,2})(?:st|nd|rd|th))?\s+(centuries|century|c\.|millennium|millennia)/gi;
  t = t.replace(ordRe, (m, a, b, unit, off) => {
    const era = eraAfter(t, off + m.length);
    const mil = /^millenn/i.test(unit);
    for (const n of [a, b].filter(Boolean)) out.push(centuryRange(Number(n), era, mil));
    return ' ';
  });
  const wordRe = new RegExp(`\\b(${Object.keys(ORD_WORDS).join('|')})\\s+(century|millennium)`, 'gi');
  t = t.replace(wordRe, (m, w, unit, off) => {
    const era = eraAfter(t, off + m.length);
    out.push(centuryRange(ORD_WORDS[w.toLowerCase()], era, /millennium/i.test(unit)));
    return ' ';
  });
  // Regnal years, days, volumes and page numbers are not calendar years.
  t = t.replace(/\b(year|day|month|vol\.?|no\.?|nos\.?|chapter|ch\.|page|pp?\.|copy|plate|fig\.)\s+\d+/gi, ' ');
  // Ordinals that are not centuries ("26th year") are not years either.
  t = t.replace(/\b\d+(?:st|nd|rd|th)\b/g, ' ');
  // Days of the month before a month name.
  t = t.replace(/\b\d{1,2}\s+(?=(January|February|March|April|May|June|July|August|September|October|November|December)\b)/g, ' ');
  // Decades: "the 1580s".
  t = t.replace(/\b(\d{3,4})s\b/g, (m, y, off) => {
    const era = eraAfter(t, off + m.length);
    const n = Number(y);
    out.push({
      from: toYear(n, era === 'bce' ? 'bce' : 'ce'),
      to: toYear(n + 9, era === 'bce' ? 'bce' : 'ce'),
    });
    return ' ';
  });
  t = t.replace(/\b(today|present)\b/gi, String(NOW));
  // Year ranges and single years.
  const numRe = /\b(\d{1,6})(?:\s*(?:–|-|\/)\s*(\d{1,6}))?\b/g;
  let m: RegExpExecArray | null;
  while ((m = numRe.exec(t))) {
    const a = Number(m[1]);
    let b = m[2] !== undefined ? Number(m[2]) : undefined;
    const era = eraAfter(t, m.index + m[0].length);
    // Bare small numbers ("Laws 196 and 199", "vol. 1") are not dates unless an era says so.
    if (!era && a < 400 && !/\bCE\b|\bAD\b/.test(t)) continue;
    if (b !== undefined && m[2].length <= 2 && m[1].length >= 3 && era !== 'bce' && era !== 'bp') {
      b = Number(m[1].slice(0, m[1].length - m[2].length) + m[2]);
    }
    // A number larger than the present year, with no era, counts years ago ("older than 39,000 years").
    const eff = !era && a > NOW ? 'bp' : era;
    const ya = toYear(a, eff);
    const yb = b !== undefined ? toYear(b, eff) : ya;
    out.push({ from: Math.min(ya, yb), to: Math.max(ya, yb) });
  }
  return out;
}

/**
 * Parse a content date phrase. The first clause (before a semicolon, without
 * parentheses) is the date of the thing itself; the rest is read only if the
 * first clause has no date at all.
 */
export function parseDateRange(s: string | undefined): YearRange | null {
  if (!s) return null;
  const first = s.split(';')[0].replace(/\([^)]*\)/g, ' ');
  let found = scan(first);
  if (!found.length) found = scan(s);
  if (!found.length) return null;
  return {
    from: Math.min(...found.map((r) => r.from)),
    to: Math.max(...found.map((r) => r.to)),
  };
}

export function overlaps(a: YearRange | undefined | null, from?: number | null, to?: number | null): boolean {
  if (from == null && to == null) return true;
  if (!a) return false;
  if (from != null && a.to < from) return false;
  if (to != null && a.from > to) return false;
  return true;
}

export function fmtYear(y: number): string {
  if (y < -20000) return `c. ${Math.round((1950 - y) / 1000).toLocaleString('en-GB')},000 BP`;
  if (y < 0) return `${-y} BCE`;
  if (y < 1000) return `${y} CE`;
  return String(y);
}

export function fmtRange(r: YearRange | null | undefined): string {
  if (!r) return 'undated';
  if (r.from === r.to) return fmtYear(r.from);
  if (r.from < 0 && r.to < 0 && r.from > -20000) return `${-r.from}–${-r.to} BCE`;
  return `${fmtYear(r.from)} – ${fmtYear(r.to)}`;
}
