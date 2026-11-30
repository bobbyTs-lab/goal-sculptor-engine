/**
 * Debate and primary-source nodes derived from the v3 Ages (the Classic
 * Archive), whose scholars, works and sources were verified for v3.
 */
import { AGES } from '../content';
import type { DebateStation, SeminarStation, SourceStation } from '../content/types';
import type { KEdge, KNode } from './types';

/** Which hand-authored nodes each v3 debate is about. */
export const DEBATE_LINKS: Record<string, string[]> = {
  'd1-seminar': ['kg-sahul', 'kg-peopling', 'kg-dating-methods'],
  'd1-gate': ['kg-behavioural-modernity', 'kg-blombos', 'kg-african-origin'],
  'd2-seminar': ['kg-amazonia', 'kg-domestication'],
  'd2-gate': ['kg-neolithic-revolution', 'kg-neolithic-health', 'kg-domestication'],
  'd3-seminar': ['kg-indus', 'kg-writing'],
  'd3-gate': ['kg-states-theory', 'kg-uruk', 'kg-pyramids', 'kg-caral'],
  'd4-seminar': ['kg-buddha', 'kg-renouncers'],
  'd4-gate': ['kg-axial', 'kg-kongzi', 'kg-greek-philosophy', 'kg-zarathustra'],
  'd5-seminar': ['kg-teotihuacan', 'kg-mesoamerica'],
  'd5-gate': ['kg-fall-rome', 'kg-rome', 'kg-plague-justinian'],
  'd6-seminar': ['kg-song', 'kg-tang', 'kg-printing'],
  'd6-gate': ['kg-feudalism', 'kg-dark-ages', 'kg-charlemagne'],
  'd7-seminar': ['kg-great-zimbabwe', 'kg-silencing'],
  'd7-gate': ['kg-aftermath', 'kg-black-death'],
  'd8-seminar': ['kg-inca', 'kg-khipu'],
  'd8-gate': ['kg-conquest-mexico', 'kg-tenochtitlan', 'kg-columbian-exchange'],
  'd9-seminar': ['kg-atlantic-slave-trade', 'kg-kongo'],
  'd9-gate': ['kg-military-revolution', 'kg-gunpowder', 'kg-gunpowder-empires'],
  'd10-seminar': ['kg-1857'],
  'd10-gate': ['kg-great-divergence', 'kg-industrial-revolution'],
  'd11-seminar': ['kg-great-leap'],
  'd11-gate': ['kg-holocaust', 'kg-memory'],
  'd12-seminar': ['kg-globalisation'],
  'd12-gate': ['kg-ranke', 'kg-carr-elton', 'kg-linguistic-turn'],
};

/** Which hand-authored nodes each v3 primary source is evidence for. */
export const SOURCE_LINKS: Record<string, string[]> = {
  'd1-drawing': ['kg-blombos', 'kg-behavioural-modernity'],
  'd1-sulawesi': ['kg-peopling', 'kg-dating-methods'],
  'd2-gobekli': ['kg-gobekli'],
  'd2-catal': ['kg-catal'],
  'd3-hammurabi': ['kg-hammurabi', 'kg-writing'],
  'd3-oracle': ['kg-oracle-bones', 'kg-sima-qian'],
  'd4-analects': ['kg-kongzi'],
  'd4-pericles': ['kg-athens-democracy'],
  'd5-ashoka': ['kg-ashoka', 'kg-buddhism-spread'],
  'd5-calgacus': ['kg-rome'],
  'd6-ibn-fadlan': ['kg-rus', 'kg-caliphate'],
  'd6-al-bakri': ['kg-ghana', 'kg-trans-saharan'],
  'd7-juvayni': ['kg-chinggis', 'kg-mongol-empire'],
  'd7-ordinance': ['kg-aftermath', 'kg-black-death'],
  'd8-cortes': ['kg-conquest-mexico'],
  'd8-florentine': ['kg-conquest-mexico', 'kg-tenochtitlan'],
  'd9-afonso': ['kg-kongo', 'kg-atlantic-slave-trade'],
  'd9-busbecq': ['kg-ottomans', 'kg-gunpowder-empires'],
  'd10-rights': ['kg-french-revolution', 'kg-atlantic-revolutions'],
  'd10-equiano': ['kg-atlantic-slave-trade', 'kg-abolition'],
  'd11-wannsee': ['kg-holocaust'],
  'd11-archive': ['kg-holocaust', 'kg-memory'],
  'd12-fukuyama': ['kg-after-1991'],
  'd12-anthropocene': ['kg-anthropocene'],
};

const clip = (s: string, n: number) => (s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : s);

export function derivedNodes(): KNode[] {
  const out: KNode[] = [];
  for (const a of AGES) {
    for (const s of a.stations) {
      if (s.kind === 'debate' || s.kind === 'seminar') {
        const d = s as DebateStation | SeminarStation;
        out.push({
          id: `debate-${d.id}`,
          type: 'debate',
          title: d.title,
          age: a.num,
          date: d.scholars.length ? `${Math.min(...d.scholars.map((x) => x.year))}–${Math.max(...d.scholars.map((x) => x.year))}` : a.span,
          region: s.kind === 'seminar' ? (s as SeminarStation).region : undefined,
          summary: d.question,
          status: 'disputed',
          sources: [],
          cites: d.scholars.map((x) => ({ author: x.name, work: x.work, year: x.year })),
          detail: d.scholars.map((x) => `${x.name} (${x.year}): ${x.position}`),
          stations: [d.id],
        });
      } else if (s.kind === 'source') {
        const src = (s as SourceStation).source;
        out.push({
          id: `source-${s.id}`,
          type: 'source',
          title: src.title,
          age: a.num,
          date: src.date,
          region: src.origin,
          summary: clip(`${src.kind} by ${src.creator}. ${src.context}`, 320),
          sources: [],
          detail: [src.translation ? `Translation: ${src.translation}` : '', `Provenance: ${clip(src.provenance, 260)}`].filter(Boolean),
          stations: [s.id],
        });
      }
    }
  }
  return out;
}

export function derivedEdges(nodes: Map<string, KNode>): KEdge[] {
  const out: KEdge[] = [];
  for (const [st, ids] of Object.entries(DEBATE_LINKS)) {
    const d = nodes.get(`debate-${st}`);
    if (!d) continue;
    for (const id of ids) {
      const n = nodes.get(id);
      if (n) out.push({ a: d.id, b: id, type: 'intellectual', strength: 3, why: `The debate "${d.title}" is an argument about ${n.title.replace(/^The /, 'the ')}.` });
    }
  }
  for (const [st, ids] of Object.entries(SOURCE_LINKS)) {
    const s = nodes.get(`source-${st}`);
    if (!s) continue;
    for (const id of ids) {
      const n = nodes.get(id);
      if (n) out.push({ a: s.id, b: id, type: 'thematic', strength: 2, why: `This source is evidence for ${n.title.replace(/^The /, 'the ')}, with the limits its sourcing reveals.` });
    }
  }
  return out;
}
