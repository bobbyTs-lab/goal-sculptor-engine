import { useState } from "react";
import type { DigProps } from "../DigLab";
import {
  compareMatrix,
  findCycle,
  levels,
  playerEdges,
  reduce,
  truthEdges,
  type Edge,
} from "../../dig/strat";
import { audio } from "../../../engine/audio";
import { emitLab } from "../../events";
import { Voice } from "../common";

const REL_WORD: Record<string, string> = {
  above: "lies over",
  cuts: "cuts",
  fills: "fills",
  abuts: "is against",
};

/** A Harris matrix drawn as boxes and lines: latest at the top. Redundant links are removed. */
export function MatrixDiagram({
  nodes,
  edges,
  title,
  wrong,
}: {
  nodes: string[];
  edges: Edge[];
  title: string;
  wrong?: Set<string>;
}) {
  const red = reduce(
    edges.filter(([a, b]) => nodes.includes(a) && nodes.includes(b)),
  );
  const cyc = findCycle(red);
  const lv = levels(nodes, red);
  const rows = new Map<number, string[]>();
  nodes.forEach((n) =>
    rows.set(lv.get(n) || 0, [...(rows.get(lv.get(n) || 0) || []), n]),
  );
  const maxRow = Math.max(0, ...rows.keys());
  const widest = Math.max(1, ...[...rows.values()].map((r) => r.length));
  const W = Math.max(180, widest * 76 + 20);
  const H = (maxRow + 1) * 44 + 10;
  const pos = new Map<string, [number, number]>();
  for (const [r, ns] of rows)
    ns.forEach((n, i) =>
      pos.set(n, [((i + 1) * W) / (ns.length + 1), 10 + r * 44]),
    );
  return (
    <figure className="cx-lab-matrix">
      <figcaption className="cx-kicker">{title}</figcaption>
      {cyc && (
        <div className="cx-feedback wrong" role="alert">
          Impossible sequence: {cyc.join(" → ")}. A context cannot be both
          earlier and later than another.
        </div>
      )}
      <svg
        viewBox={`0 0 ${W} ${H}`}
        width="100%"
        style={{ maxWidth: W * 1.6 }}
        role="img"
        aria-label={`${title}: ${red.map(([a, b]) => `${a} above ${b}`).join("; ") || "no relations yet"}`}
      >
        {red.map(([a, b]) => {
          const pa = pos.get(a);
          const pb = pos.get(b);
          if (!pa || !pb) return null;
          return (
            <line
              key={`${a}-${b}`}
              x1={pa[0]}
              y1={pa[1] + 22}
              x2={pb[0]}
              y2={pb[1]}
              stroke="#b8b0dc"
              strokeWidth={2}
              shapeRendering="crispEdges"
            />
          );
        })}
        {nodes.map((n) => {
          const [x, y] = pos.get(n)!;
          const bad = wrong?.has(n);
          return (
            <g key={n}>
              <rect
                x={x - 28}
                y={y}
                width={56}
                height={22}
                fill={bad ? "#5a2a3a" : "#262252"}
                stroke={bad ? "#f0a8b8" : "#e8c060"}
                strokeWidth={2}
                shapeRendering="crispEdges"
              />
              <text
                x={x}
                y={y + 16}
                textAnchor="middle"
                fill="#fff4c8"
                fontSize={14}
                fontFamily="'Pixelify Sans', monospace"
              >
                {n}
                {bad ? " ✗" : ""}
              </text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}

export function Matrix({ site, st, d, commit, go }: DigProps) {
  const [add, setAdd] = useState<{ a: string; t: string; b: string }>({
    a: "",
    t: "above",
    b: "",
  });
  const units = d.units
    .map((u) => ({
      u,
      nodes: u.contexts
        .filter((c) => st.dug.includes(c.id) && !d.lost.has(c.id))
        .map((c) => c.id),
    }))
    .filter((x) => x.nodes.length);
  const mine = playerEdges(st.records);
  const allNodes = units.flatMap((x) => x.nodes);
  const rels = Object.entries(st.records).flatMap(([id, r]) =>
    r.rels.filter((x) => !x.startsWith("same:")).map((x) => ({ id, rel: x })),
  );
  const checked = !!st.matrix?.done;
  const remove = (id: string, rel: string) => {
    if (checked) return;
    st.records[id].rels = st.records[id].rels.filter((x) => x !== rel);
    commit();
  };
  const addRel = () => {
    if (!add.a || !add.b || add.a === add.b || checked) return;
    const r = (st.records[add.a] = st.records[add.a] || {
      inclusions: [],
      rels: [],
    });
    if (!r.rels.includes(`${add.t}:${add.b}`)) r.rels.push(`${add.t}:${add.b}`);
    audio.sfx("select");
    commit();
  };
  const check = () => {
    const scores = units.map(
      ({ u, nodes }) =>
        compareMatrix(mine, truthEdges(u.contexts), nodes).score,
    );
    const score =
      scores.reduce((a, b) => a + b, 0) / Math.max(1, scores.length);
    st.matrix = { score, done: true };
    emitLab({
      type: "judgement",
      lab: "dig",
      id: site.id,
      step: "matrix",
      ok: score >= 0.75,
      skill: "chronology",
      detail: `${Math.round(score * 100)}%`,
    });
    audio.sfx(score >= 0.75 ? "correct" : "wrong");
    commit();
  };
  const truthWrong = (nodes: string[], truth: Edge[]) => {
    const r = compareMatrix(mine, truth, nodes);
    return r;
  };
  return (
    <div>
      <p className="cx-prose">
        Your record sheets say which contexts lay over, cut, filled or abutted
        which. Here they are as a Harris matrix: latest at the top. Links
        implied by others are left out, as Harris did. Fix anything wrong, then
        check it against Dr Sato&apos;s matrix.
      </p>
      {d.lost.size > 0 && (
        <div className="cx-feedback wrong">
          Lost without record: {[...d.lost].join(", ")}. They cannot appear in
          anyone&apos;s matrix now. That is permanent.
        </div>
      )}
      <div className="cx-lab-matrices">
        {units.map(({ u, nodes }) => {
          const truth = truthEdges(u.contexts);
          const r = checked ? truthWrong(nodes, truth) : null;
          return (
            <div key={u.id} className="cx-lab-matrix-pair">
              <MatrixDiagram
                nodes={nodes}
                edges={mine}
                title={`Your matrix · ${u.label}`}
              />
              {checked && (
                <>
                  <MatrixDiagram
                    nodes={nodes}
                    edges={truth}
                    title={`Dr Sato's matrix · ${u.label}`}
                  />
                  <div className="cx-lab-small">
                    Order relations right: {r!.right}, wrong: {r!.wrong},
                    missing: {r!.missing}.
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
      <details className="cx-lab-edit" open={!checked}>
        <summary>Your recorded relations ({rels.length})</summary>
        <ul className="cx-lab-rels">
          {rels.map(({ id, rel }) => {
            const [t, of] = rel.split(":");
            return (
              <li key={id + rel}>
                {id} {REL_WORD[t] || t} {of}{" "}
                {!checked && (
                  <button
                    className="cx-btn small"
                    onClick={() => remove(id, rel)}
                    aria-label={`Remove: ${id} ${REL_WORD[t]} ${of}`}
                  >
                    Remove
                  </button>
                )}
              </li>
            );
          })}
        </ul>
        {!checked && (
          <div className="cx-lab-row" role="group" aria-label="Add a relation">
            <select
              className="cx-lab-select"
              value={add.a}
              onChange={(e) => setAdd({ ...add, a: e.target.value })}
              aria-label="Later context"
            >
              <option value="">later…</option>
              {allNodes.map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
            <select
              className="cx-lab-select"
              value={add.t}
              onChange={(e) => setAdd({ ...add, t: e.target.value })}
              aria-label="Relation"
            >
              {Object.entries(REL_WORD).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
            <select
              className="cx-lab-select"
              value={add.b}
              onChange={(e) => setAdd({ ...add, b: e.target.value })}
              aria-label="Earlier context"
            >
              <option value="">earlier…</option>
              {allNodes.map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
            <button className="cx-btn small" onClick={addRel}>
              Add
            </button>
          </div>
        )}
      </details>
      {!checked ? (
        <button
          className="cx-btn primary"
          onClick={check}
          disabled={!allNodes.length}
        >
          Check the matrix
        </button>
      ) : (
        <>
          <Voice who="Dr Hana Sato">
            {st.matrix!.score >= 0.9
              ? "Clean. Every arrow points the right way."
              : st.matrix!.score >= 0.6
                ? "Mostly right. Look at where your arrows and mine differ: usually a cut or a wall."
                : "Several relations missing or reversed. Remember: record what lay over, cut, filled or abutted each context."}{" "}
            The matrix is the site&apos;s skeleton; every date you take next
            hangs on it.
          </Voice>
          <button className="cx-btn primary" onClick={() => go("finds")}>
            On to the finds
          </button>
        </>
      )}
    </div>
  );
}
