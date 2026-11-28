import { useMemo, useState } from 'react';
import type { ExcavationChallenge } from '../content/types';
import type { Game } from '../Game';
import { audio } from '../engine/audio';
import { hex, shade, css, bayer } from '../engine/color';
import { shuffled } from './hooks';
import { burst } from './juice';

type Method = ExcavationChallenge['layers'][number]['method'];

const METHODS: { id: Method; label: string; note: string }[] = [
  { id: 'radiocarbon', label: 'Radiocarbon', note: 'Once-living material, up to c. 50,000 years' },
  { id: 'luminescence', label: 'Luminescence (OSL/TL)', note: 'When grains were last lit, or a stone last heated' },
  { id: 'uranium-series', label: 'Uranium-series', note: 'Calcite crusts and flowstone; often a minimum age' },
  { id: 'argon-argon', label: 'Argon–argon', note: 'Volcanic ash and lava, often very old' },
  { id: 'stratigraphy', label: 'Position only', note: 'No datable material: order by the layers around it' },
];

/** A dithered pixel texture for one sediment layer, as a data URL. */
function soilTexture(hexColour: string, seed: number): string {
  const cv = document.createElement('canvas');
  cv.width = 64;
  cv.height = 16;
  const ctx = cv.getContext('2d')!;
  const base = hex(hexColour);
  const dk = shade(base, -1);
  const lt = shade(base, 1);
  for (let y = 0; y < 16; y++)
    for (let x = 0; x < 64; x++) {
      const n = Math.sin((x * 12.9898 + y * 78.233 + seed * 37.7) * 43758.5453);
      const r = n - Math.floor(n);
      ctx.fillStyle = css(r > 0.85 ? lt : r < 0.12 || bayer(x, y) < 0.08 ? dk : base);
      ctx.fillRect(x, y, 1, 1);
    }
  return cv.toDataURL();
}

/**
 * Excavation: brush each layer from the top down (the law of superposition),
 * record the find, choose a dating method, and see the date it yields.
 */
export function Excavation({ game, c, id, onSolved }: { game: Game; c: ExcavationChallenge; id: string; onSolved: () => void }) {
  const textures = useMemo(() => c.layers.map((l, i) => soilTexture(l.soil, i + 1)), [c]);
  const [dug, setDug] = useState(0); // layers brushed so far
  const [chosen, setChosen] = useState<Record<number, Method>>({});
  const [wrong, setWrong] = useState<Record<number, Method[]>>({});
  const [firstTry, setFirstTry] = useState(true);
  const order = useMemo(() => shuffled(METHODS, id + 'methods'), [id]);
  const current = dug - 1;
  const needsMethod = current >= 0 && !chosen[current];
  const finished = dug >= c.layers.length && !needsMethod;

  const brush = (i: number) => {
    if (i !== dug || needsMethod) {
      audio.sfx('cancel');
      return;
    }
    setDug(dug + 1);
    audio.sfx('page');
  };

  const pick = (i: number, m: Method) => {
    const layer = c.layers[i];
    if (m === layer.method) {
      setChosen({ ...chosen, [i]: m });
      audio.sfx('correct');
      if (i === c.layers.length - 1) {
        game.recordAnswer(`${id}-dig`, firstTry && !Object.keys(wrong).length, c.skill);
        burst();
      }
    } else {
      setWrong({ ...wrong, [i]: [...(wrong[i] || []), m] });
      setFirstTry(false);
      audio.sfx('wrong');
    }
  };

  return (
    <div className="cx-dig">
      <div className="cx-dig-section" aria-label="Excavation section">
        <div className="cx-dig-surface">Ground surface · today</div>
        {c.layers.map((l, i) => {
          const open = i < dug;
          const active = i === dug && !needsMethod;
          return (
            <button
              key={i}
              className={`cx-dig-layer ${open ? 'open' : ''} ${active ? 'active' : ''}`}
              style={{ backgroundImage: `url(${textures[i]})` }}
              onClick={() => brush(i)}
              aria-label={open ? `Layer ${i + 1}: ${l.name}` : `Brush layer ${i + 1}`}
            >
              <span className="cx-dig-name">
                {i + 1}. {open ? l.name : active ? 'Brush this layer ▸' : '· · ·'}
              </span>
              {open && <span className="cx-dig-find">{l.find}</span>}
              {open && chosen[i] && <span className="cx-dig-date">{l.date}</span>}
            </button>
          );
        })}
        <div className="cx-dig-surface deep">Deeper is older</div>
      </div>
      <div className="cx-dig-side">
        {needsMethod ? (
          <>
            <div className="cx-kicker">Layer {current + 1} · how will you date it?</div>
            <p style={{ margin: '4px 0 8px' }}>{c.layers[current].find}</p>
            {order.map((m) => {
              const bad = wrong[current]?.includes(m.id);
              return (
                <button key={m.id} className={`cx-btn cx-option ${bad ? 'wrong' : ''}`} onClick={() => !bad && pick(current, m.id)} disabled={bad}>
                  <span>
                    <b>{m.label}</b>
                    <br />
                    <span className="cx-muted" style={{ fontSize: 14 }}>{m.note}</span>
                  </span>
                </button>
              );
            })}
            {wrong[current]?.length ? <div className="cx-feedback wrong" style={{ marginLeft: 0 }}>That method cannot date this material reliably. Think about what kind of thing it is, and how old it might be.</div> : null}
          </>
        ) : current >= 0 && chosen[current] ? (
          <>
            <div className="cx-feedback right" style={{ marginLeft: 0 }}>
              <b>{METHODS.find((m) => m.id === chosen[current])!.label}.</b> {c.layers[current].why}
            </div>
            {!finished && <p className="cx-muted">Brush the next layer down.</p>}
          </>
        ) : (
          <p className="cx-muted">Start at the top: in undisturbed deposits, each layer is younger than the one beneath it. Click the highlighted layer to brush it.</p>
        )}
        {finished && (
          <>
            <div className="cx-lesson">{c.explanation}</div>
            <button className="cx-btn primary" style={{ marginTop: 10 }} onClick={onSolved} autoFocus>
              Record the section
            </button>
          </>
        )}
      </div>
    </div>
  );
}
