import { useMemo, useState } from 'react';
import { AGES } from '../content';
import type { Game } from '../Game';
import { roman } from '../Game';
import { audio } from '../engine/audio';
import { Panel } from './Shell';
import { shuffled, pressable } from './hooks';
import { burst } from './juice';

interface Entry {
  key: string;
  name: string;
  work: string;
  year: number;
  position: string;
  debate: string;
  age: number;
}

/**
 * The comprehensive-exam drill: match positions to the historians who argued
 * them, across every completed Age. Command of who argued what, when and why
 * is what doctoral qualifying examinations test.
 */
export function CompsOverlay({ game, done }: { game: Game; done: (c: boolean) => void }) {
  const pool = useMemo<Entry[]>(
    () =>
      AGES.filter((a) => game.save.ageDone[a.id]).flatMap((a) =>
        a.stations.flatMap((s) =>
          s.kind === 'debate' || s.kind === 'seminar' ? s.scholars.map((sc, i) => ({ key: `${a.num}-${s.kind}-${i}`, name: sc.name, work: sc.work, year: sc.year, position: sc.position, debate: s.title, age: a.num })) : [],
        ),
      ),
    [game],
  );
  const [round, setRound] = useState(0);
  const items = useMemo(() => {
    const seen = new Set<string>();
    return shuffled(pool, `comps-${round}-${Date.now()}`)
      .filter((e) => (seen.has(e.name) ? false : (seen.add(e.name), true)))
      .slice(0, 5);
  }, [pool, round]);
  const names = useMemo(() => shuffled(items.map((e) => e.name), `n-${round}-${items.length}`), [items, round]);
  const [sel, setSel] = useState<number | null>(null);
  const [assign, setAssign] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState({ right: 0, total: 0 });

  if (pool.length < 5) {
    return (
      <Panel accent="#ffe08a" kicker="Comprehensive examination" title="The drill opens later" onClose={() => done(true)}>
        <p>Complete at least two Ages. This drill draws on the historians you have met at the Historian's Gates.</p>
      </Panel>
    );
  }

  const check = () => {
    let right = 0;
    items.forEach((e, i) => {
      const ok = assign[i] === e.name;
      if (ok) right++;
      game.recordAnswer(`comps-${e.key}-${round}`, ok, 'historiography');
    });
    setScore({ right: score.right + right, total: score.total + items.length });
    setChecked(true);
    audio.sfx(right === items.length ? 'correct' : 'page');
    if (right === items.length) burst();
  };

  const next = () => {
    setRound(round + 1);
    setAssign({});
    setSel(null);
    setChecked(false);
  };

  return (
    <Panel
      wide
      accent="#ffe08a"
      kicker={`Comprehensive examination · ${score.total ? `${score.right}/${score.total} so far` : 'drill'}`}
      title="Who argued this?"
      onClose={() => done(true)}
      foot={
        checked ? (
          <button className="cx-btn primary" onClick={next} autoFocus>
            Another round
          </button>
        ) : (
          <button className="cx-btn primary" onClick={check} disabled={Object.keys(assign).length < items.length}>
            Check
          </button>
        )
      }
    >
      <p className="cx-muted" style={{ marginTop: 0 }}>
        Choose a position, then the historian who argued it. Drawn from {pool.length} positions across your completed Ages.
      </p>
      <div className="cx-grid2" style={{ gridTemplateColumns: '1fr 260px' }}>
        <div>
          {items.map((e, i) => {
            const ok = assign[i] === e.name;
            return (
              <div
                key={e.key}
                className={`cx-list-item ${sel === i ? 'sel' : ''} ${checked ? (ok ? 'ok' : 'bad') : ''}`}
                style={{ flexDirection: 'column', alignItems: 'stretch' }}
                {...pressable(() => !checked && (setSel(i), audio.sfx('select')), sel === i)}
              >
                <div className="cx-muted" style={{ fontSize: 13 }}>
                  Age {roman(e.age)} · {e.debate}
                </div>
                <div>{e.position}</div>
                <div className="cx-gold" style={{ fontSize: 15 }}>→ {assign[i] || '…'}</div>
                {checked && (
                  <div className={`cx-feedback ${ok ? 'right' : 'wrong'}`} style={{ marginLeft: 0 }}>
                    {e.name}, <i>{e.work}</i> ({e.year})
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <div>
          {names.map((n) => (
            <div
              key={n}
              className={`cx-list-item ${Object.values(assign).includes(n) ? 'sel' : ''}`}
              {...pressable(() => {
                if (sel === null || checked) return;
                const a = { ...assign };
                for (const k of Object.keys(a)) if (a[+k] === n) delete a[+k];
                a[sel] = n;
                setAssign(a);
                setSel(null);
                audio.sfx('select');
              })}
            >
              {n}
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}
