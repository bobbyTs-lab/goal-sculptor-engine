/**
 * Shared pieces of the reading room: index cards, the folio a record is read
 * on, and small helpers for state and navigation between the Library's
 * overlays.
 */
import type { CatRecord, Catalogue } from './catalogue';
import { ageLabel, CLASS_NOTE, isInvented, TYPE_LABEL } from './catalogue';
import { fmtRange } from './dates';
import { SYNONYMS } from './synonyms';
import { callNumber } from './nav';

export function IndexCard({ r, current, via, onOpen }: { r: CatRecord; current?: boolean; via?: string[]; onOpen: (r: CatRecord) => void }) {
  return (
    <button className="cx-icard" aria-current={current ? 'true' : undefined} onClick={() => onOpen(r)} aria-label={`${TYPE_LABEL[r.type]}: ${r.title}${r.creator ? `, by ${r.creator}` : ''}`}>
      <div className="call">
        <span>{callNumber(r)}</span>
        <span>{r.ages.length ? r.ages.map((a) => ageLabel(a).replace('Age ', '')).join('·') : ''}</span>
      </div>
      <div className="t">{r.title}</div>
      <div className="by">
        {TYPE_LABEL[r.type]}
        {r.creator && r.type !== 'scholar' ? ` · ${r.creator}` : ''}
        {r.date ? ` · ${r.date}` : ''}
      </div>
      {via && via.length > 0 && <div className="via">found through an alternative name for “{via.join('”, “')}”</div>}
    </button>
  );
}

/** Dating and method vocabulary: searchable, but not "also known as" names. */
const QUIET_GROUPS = new Set(['bp', 'bce', 'ce', 'osl', 'radiocarbon', 'dna', 'enslaved', 'risala', 'stele', 'cuneiform']);

const AUTH: Record<string, string> = {
  verbatim: 'Verbatim from the named translation',
  paraphrase: 'Close paraphrase, not a quotation',
  description: 'A description of an object or site',
  composite: 'Composite teaching document: not a real source',
  fiction: 'In-game fiction: written for the game, not a real work',
  scholarship: 'A summary of scholarship',
};

export function RecordFolio({
  cat,
  r,
  visible,
  onOpen,
  actions,
  locked,
}: {
  cat: Catalogue;
  r: CatRecord;
  visible: (r: CatRecord) => boolean;
  onOpen: (id: string) => void;
  actions?: React.ReactNode;
  locked?: boolean;
}) {
  const rows: [string, React.ReactNode][] = [];
  rows.push(['Type', `${TYPE_LABEL[r.type]} · ${r.docType}`]);
  if (r.creator) rows.push([r.type === 'scholar' ? 'Name' : 'Creator', r.creator]);
  if (r.date) rows.push(['Date', r.date]);
  if (r.made && r.type !== 'work') rows.push(['Date range', fmtRange(r.made)]);
  if (r.place) rows.push(['Place', r.place]);
  if (r.repository) rows.push(['Repository', r.repository]);
  rows.push(['Collection', r.collection]);
  if (r.translation) rows.push([isInvented(r) ? 'About the text' : 'Translation', r.translation]);
  if (r.authenticity) rows.push(['Text', AUTH[r.authenticity] || r.authenticity]);
  if (r.fn) rows.push(['Function', r.fn]);
  if (r.subjects.length) rows.push(['Subjects', r.subjects.join('; ')]);
  if (r.regions.length) rows.push(['Regions', r.regions.join('; ')]);
  if (r.ages.length) rows.push(['Age', r.ages.map((a) => `${ageLabel(a)}: ${cat.ages.find((x) => x.num === a)?.title || ''}`).join('; ')]);
  if (r.status) rows.push(['Status', <span className={`cx-lstatus ${r.status}`}>{r.status}</span>]);
  const alt = r.alt
    .filter((k) => !QUIET_GROUPS.has(k))
    .map((k) => SYNONYMS.find((g) => g.key === k))
    .filter(Boolean);
  if (alt.length) rows.push(['Also known as', alt.map((g) => g!.terms.slice(0, 3).join(' / ')).join('; ')]);
  const links = r.links.map((id) => cat.byId.get(id)).filter((x): x is CatRecord => !!x && visible(x));
  return (
    <article className="cx-folio" aria-label={r.title}>
      <div className="kick">
        {TYPE_LABEL[r.type]} · {callNumber(r)}
      </div>
      <h2>{r.title}</h2>
      {r.altTitles.length > 0 && <div className="byline">{r.altTitles.join(' · ')}</div>}
      {actions && <div className="cx-ldesk-actions">{actions}</div>}
      <dl className="cx-entry">
        {rows.map(([k, v]) => (
          <div key={k} style={{ display: 'contents' }}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      {locked ? (
        <p className="cx-lnotice">The catalogue card is open, but the document itself has not yet been consulted. Find it in the reconstruction.</p>
      ) : (
        r.sections.map((s, i) =>
          s.text ? (
            <section className="cx-sect" key={i}>
              {s.label && <h3>{s.label}</h3>}
              {s.style === 'excerpt' || s.style === 'description' ? (
                <blockquote className={`cx-excerpt ${s.style === 'description' ? 'desc' : ''}`}>{s.text}</blockquote>
              ) : s.style === 'caveat' ? (
                <p className="cx-caveat">{s.text}</p>
              ) : (
                <p>{s.text}</p>
              )}
            </section>
          ) : null,
        )
      )}
      {r.citations && r.citations.length > 0 && (
        <section className="cx-sect">
          <h3>Cited scholarship</h3>
          <ul>
            {r.citations.map((c, i) => (
              <li key={i}>
                {c.author}, <i>{c.work}</i> ({c.year}){c.locator ? `, ${c.locator}` : ''}
              </li>
            ))}
          </ul>
        </section>
      )}
      {r.appearances.length > 0 && (
        <section className="cx-sect">
          <h3>Where it appears</h3>
          <ul style={{ margin: 0, paddingLeft: 20, fontSize: 15 }}>
            {r.appearances.map((a, i) => (
              <li key={i}>
                {a.role}
                {a.where === 'age' ? ` (${ageLabel(a.age)})` : ''}
              </li>
            ))}
          </ul>
        </section>
      )}
      {links.length > 0 && (
        <section className="cx-sect">
          <h3>Related in the catalogue</h3>
          <div className="cx-links">
            {links.slice(0, 18).map((l) => (
              <button key={l.id} className="cx-link" onClick={() => onOpen(l.id)}>
                {TYPE_LABEL[l.type]}: {l.title}
              </button>
            ))}
          </div>
        </section>
      )}
      <p className="cx-lnotice">
        {r.type === 'composite' || r.type === 'fiction'
          ? `${CLASS_NOTE[r.type]} It is labelled so that it is never mistaken for a real source.`
          : r.type === 'study'
            ? `${CLASS_NOTE.study} Summarised as the content summarises it; read the study itself before citing it. Historian review is pending.`
            : 'Quoted only as the content quotes it, under the translation named above. Checked against published scholarship; historian review is pending.'}
      </p>
    </article>
  );
}
