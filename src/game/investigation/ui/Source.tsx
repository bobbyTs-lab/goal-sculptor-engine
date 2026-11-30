/**
 * inv-source: a document as an object on the desk (a letter, a record, an
 * object or a printed page), its catalogue card, its authenticity, and the
 * questions the player can put to it.
 */
import { useEffect, useMemo } from 'react';
import type { ModuleOverlayProps } from '../../ui/registry';
import type { SourceDoc } from '../types';
import { paintSourceArt } from '../../engine/sourceArt';
import { hash } from '../../engine/rng';
import { AuthLabel, CaseFile, Inv, MissingCase, Token, go, useInv } from './common';
import { PixelIcon } from './icons';
import { KIND_META, STATUS_META } from './meta';

const artCache = new Map<string, string>();
function objectArt(src: SourceDoc): string {
  const key = src.kind + '|' + src.title;
  if (artCache.has(key)) return artCache.get(key)!;
  let url = '';
  try {
    const kind = src.kind === 'image' ? 'drawing' : src.kind === 'map' ? 'manuscript' : src.kind;
    url = paintSourceArt(kind, src.title).toDataURL();
  } catch {
    url = '';
  }
  artCache.set(key, url);
  return url;
}

const paras = (t: string) =>
  t
    .split(/\n+/)
    .map((x) => x.trim())
    .filter(Boolean);

/** The document itself, rendered as the kind of object it is. */
export function SourceDocument({ src, compact }: { src: SourceDoc; compact?: boolean }) {
  const art = KIND_META[src.kind].art;
  const tilt = ((hash(src.id) % 7) - 3) * 0.18;
  const style = { ['--tilt' as string]: `${tilt}deg` };
  const ps = paras(src.text);
  // A record reads as entries: one ruled line per sentence.
  const rows = ps.flatMap((p) => p.split(/(?<=[.;])\s+(?=[A-Z“‘(…[])/));
  const cls = `cx-doc ${compact ? 'compact' : ''}`;
  if (art === 'letter')
    return (
      <article className={`${cls} cx-doc-letter`} style={style} aria-label={`${KIND_META[src.kind].label}: ${src.title}`}>
        <div className="cx-doc-folds" aria-hidden />
        <header className="cx-doc-dateline">
          {src.place} · {src.date}
        </header>
        <div className="cx-doc-hand">
          {ps.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <footer className="cx-doc-sign">{src.creator}</footer>
        <span className="cx-doc-wax" aria-hidden />
      </article>
    );
  if (art === 'record')
    return (
      <article className={`${cls} cx-doc-record`} style={style} aria-label={`${KIND_META[src.kind].label}: ${src.title}`}>
        <header className="cx-doc-band">
          <span>{src.title}</span>
          <span className="cx-doc-band-meta">
            {src.place} · {src.date}
          </span>
        </header>
        <div className="cx-doc-rows">
          {rows.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <footer className="cx-doc-attest">
          <span>{src.creator}</span>
          <span className="cx-doc-roundseal" aria-hidden />
        </footer>
      </article>
    );
  if (art === 'object') {
    const url = objectArt(src);
    return (
      <article className={`${cls} cx-doc-object`} aria-label={`${KIND_META[src.kind].label}: ${src.title}`}>
        <div className="cx-doc-vitrine">
          {url ? <img src={url} alt="" className="cx-doc-art" /> : <div className="cx-doc-art empty" />}
        </div>
        <div className="cx-doc-label" style={style}>
          <div className="cx-doc-label-title">{src.title}</div>
          <div className="cx-doc-label-meta">
            {src.place} · {src.date}
          </div>
          {ps.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </article>
    );
  }
  return (
    <article className={`${cls} cx-doc-book`} aria-label={`Scholarship: ${src.title}`}>
      <header className="cx-doc-runhead">
        <span>{src.creator}</span>
        <span>{src.title}</span>
      </header>
      <div className="cx-doc-print">
        {ps.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      <footer className="cx-doc-fleuron" aria-hidden>
        <PixelIcon name="star" />
      </footer>
    </article>
  );
}

/** The catalogue card: who made it, when, where, for whom, why, how it survived. */
export function CatalogueCard({ src }: { src: SourceDoc }) {
  const rows: [string, string | undefined][] = [
    ['Creator', src.creator],
    ['Date', src.date],
    ['Place', src.place],
    ['Audience', src.audience],
    ['Purpose', src.purpose],
    ['Provenance', src.provenance],
    ['Wording', src.translation],
  ];
  return (
    <section className="cx-catcard" aria-label="Catalogue card">
      <div className="cx-catcard-head">
        <span className="cx-inv-kicker">Catalogue card</span>
        <span className="cx-catcard-kind">
          <PixelIcon name={KIND_META[src.kind].icon} /> {KIND_META[src.kind].label}
        </span>
      </div>
      <dl>
        {rows.map(([k, v]) => (
          <div key={k} className={v ? '' : 'missing'}>
            <dt>{k}</dt>
            <dd>{v || 'Not recorded'}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Questions to put to a source. Answers reveal its limits; asked ones are marked. */
export function Probes({ inv, src }: { inv: Inv; src: SourceDoc }) {
  const { ctl } = inv;
  return (
    <section className="cx-probes" aria-label="Question the source">
      <h3 className="cx-ih3">
        <PixelIcon name="question" /> Question the source
      </h3>
      <p className="cx-imuted">Every source has limits. Ask, and note what it cannot tell you.</p>
      <ol>
        {src.probes.map((pr) => {
          const asked = ctl.probed(src.id, pr.id);
          return (
            <li key={pr.id} className={`cx-probe ${asked ? 'asked' : ''}`}>
              <button
                className="cx-probe-q"
                aria-expanded={asked}
                onClick={() => {
                  if (!asked) ctl.probe(src.id, pr.id);
                }}
              >
                <span className="cx-probe-mark" aria-hidden>
                  <PixelIcon name={asked ? 'check' : 'question'} />
                </span>
                <span className="cx-probe-text">{pr.question}</span>
                <span className="cx-probe-state">{asked ? 'asked' : 'ask'}</span>
              </button>
              {asked && (
                <div className="cx-probe-a" role="note">
                  <span className="cx-clip" aria-hidden />
                  {pr.answer}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/** Clues this source has yielded so far (on reading or by questioning). */
export function SourceClues({ inv, src }: { inv: Inv; src: SourceDoc }) {
  const ids = [...(src.gives || []), ...src.probes.flatMap((p) => p.gives || [])];
  const known = [...new Set(ids)].map((id) => inv.ctl.clue(id)).filter((c) => c && inv.ctl.knows(c.id));
  if (!known.length) return null;
  return (
    <section className="cx-srcclues" aria-label="Noted from this source">
      <h3 className="cx-ih3">
        <PixelIcon name="quill" /> Noted from this source
      </h3>
      <div className="cx-tokens">{known.map((c) => c && <Token key={c.id} clue={c} />)}</div>
    </section>
  );
}

function SourceView({ inv }: { inv: Inv }) {
  const { ctl, q, props } = inv;
  const raw = props.source;
  const id = typeof raw === 'string' ? raw : (raw as SourceDoc | undefined)?.id;
  const src = useMemo(() => (id ? ctl.source(id) : undefined) || (typeof raw === 'object' ? (raw as SourceDoc) : undefined), [ctl, id, raw]);
  const inQuest = !!src && q.sources.some((s) => s.id === src.id);
  // A source the player is reading is a source the player knows.
  useEffect(() => {
    if (src && inQuest && !ctl.knows(src.id)) ctl.learn([src.id]);
  }, [src, inQuest, ctl]);
  if (!src) return <p className="cx-iprose pad">That source is not in this case file.</p>;
  return (
    <div className="cx-source">
      <div className="cx-desk">
        <SourceDocument src={src} />
      </div>
      <aside className="cx-source-side">
        <AuthLabel src={src} />
        <CatalogueCard src={src} />
        <SourceClaims inv={inv} src={src} />
        <Probes inv={inv} src={src} />
        <SourceClues inv={inv} src={src} />
        {inQuest && (
          <div className="cx-source-actions">
            <button className="cx-ibtn" onClick={() => go(inv, 'inv-board', { focus: src.id })}>
              <PixelIcon name="pin" /> Take it to the board
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

export function SourceOverlay(p: ModuleOverlayProps) {
  const inv = useInv(p);
  if (!inv) return <MissingCase p={p} />;
  const raw = inv.props.source;
  const id = typeof raw === 'string' ? raw : (raw as SourceDoc | undefined)?.id;
  const src = id ? inv.ctl.source(id) : undefined;
  return (
    <CaseFile inv={inv} section="inv-source" title={src?.title || 'Source'} kicker={src ? `Source · ${KIND_META[src.kind].label} · ${src.date}` : 'Source'}>
      <SourceView inv={inv} />
    </CaseFile>
  );
}

/**
 * The claim-register entries this source's background rests on, with their
 * status. Open by default when Settings → Academic detail is "Everywhere".
 */
function SourceClaims({ inv, src }: { inv: Inv; src: SourceDoc }) {
  const cs = (src.claims || []).map((id) => inv.q.claims.find((c) => c.id === id)).filter((c): c is NonNullable<typeof c> => !!c);
  if (!cs.length) return null;
  return (
    <details className="cx-srcclaims" open={inv.detailed}>
      <summary>
        What this rests on: {cs.length} {cs.length === 1 ? 'claim' : 'claims'} in the register
      </summary>
      <ol className="cx-claims">
        {cs.map((c) => (
          <li key={c.id} className={`cx-claim st-${c.status}`}>
            <span className={`cx-status st-${c.status}`} title={STATUS_META[c.status].gloss}>
              {STATUS_META[c.status].label}
            </span>
            <p className="cx-claim-text">
              {c.text}
              {c.note ? <span className="cx-imuted"> {c.note}</span> : null}
            </p>
          </li>
        ))}
      </ol>
    </details>
  );
}
