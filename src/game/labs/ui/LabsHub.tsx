import { useEffect, useState } from "react";
import type { Game } from "../../Game";
import type { LabEntry } from "../types";
import { Panel } from "../../ui/Shell";
import { audio } from "../../engine/audio";
import { allLabs, labsForAge } from "../catalogue";
import { labsSave } from "../progress";
import { emitLab } from "../events";
import { DigLab } from "./DigLab";
import { SimLab } from "./SimLab";
import { DataLab } from "./DataLab";
import { Voice } from "./common";

const SECTIONS: {
  kind: LabEntry["kind"];
  title: string;
  glyph: string;
  who: string;
  line: string;
}[] = [
  {
    kind: "dig",
    title: "Excavate",
    glyph: "▼",
    who: "Dr Hana Sato",
    line: "Texts lie. Soil lies too, but differently. Come and learn how.",
  },
  {
    kind: "sim",
    title: "Simulate",
    glyph: "△",
    who: "Tobias Wren",
    line: "A model is a question with the assumptions written down. Never mistake it for an answer.",
  },
  {
    kind: "data",
    title: "Measure",
    glyph: "■",
    who: "Dr Amara Okafor",
    line: "Follow the grain, then follow the numbers, then ask who made them.",
  },
];

/** Render one lab by entry, inside the hub or as its own overlay. */
export function LabView({
  game,
  entry,
  onClose,
  closeLabel,
}: {
  game: Game;
  entry: { kind: LabEntry["kind"]; id: string };
  onClose: () => void;
  closeLabel?: string;
}) {
  if (entry.kind === "dig")
    return (
      <DigLab
        game={game}
        siteId={entry.id}
        onClose={onClose}
        closeLabel={closeLabel}
      />
    );
  if (entry.kind === "sim")
    return (
      <SimLab
        game={game}
        modelId={entry.id}
        onClose={onClose}
        closeLabel={closeLabel}
      />
    );
  return (
    <DataLab
      game={game}
      datasetId={entry.id}
      onClose={onClose}
      closeLabel={closeLabel}
    />
  );
}

export function LabsHub({
  game,
  done,
  age,
}: {
  game: Game;
  done: (c: boolean) => void;
  age?: number;
}) {
  const [open, setOpen] = useState<LabEntry | null>(null);
  useEffect(() => emitLab({ type: "open", lab: "hub" }), []);
  if (open)
    return (
      <LabView
        game={game}
        entry={open}
        onClose={() => setOpen(null)}
        closeLabel="All labs"
      />
    );
  const save = labsSave(game.save);
  const here = age ? labsForAge(age) : [];
  const progress = (e: LabEntry) => {
    const s =
      e.kind === "dig"
        ? save.dig[e.id]
        : e.kind === "sim"
          ? save.sim[e.id]
          : save.data[e.id];
    if (!s) return "not started";
    if (s.done) return "complete";
    return "in progress";
  };
  const tile = (e: LabEntry) => {
    const p = progress(e);
    return (
      <button
        key={`${e.kind}-${e.id}`}
        className={`cx-btn cx-hub-tile cx-lab-tile ${p === "complete" ? "done" : ""}`}
        onClick={() => {
          audio.sfx("confirm");
          setOpen(e);
        }}
      >
        <span className="cx-hub-title">{e.title}</span>
        <span className="cx-hub-note cx-muted">{e.blurb}</span>
        <span className={`cx-tag ${p === "complete" ? "accent" : ""}`}>
          {p === "complete" ? "✓ " : p === "in progress" ? "… " : ""}
          {p}
        </span>
      </button>
    );
  };
  return (
    <Panel
      wide
      accent="#e8c060"
      kicker="The Archive · Laboratories"
      title="Laboratories"
      onClose={() => done(false)}
    >
      <div className="cx-lab">
        <p className="cx-prose">
          Three workrooms behind the reading room. In each, you do what
          historians and archaeologists actually do: dig and record, model and
          doubt, measure and question the measurement. Every site, model and
          dataset says plainly what it is.
        </p>
        {here.length > 0 && (
          <>
            <h3 className="cx-lab-h">For this chapter</h3>
            <div className="cx-hub">{here.map(tile)}</div>
          </>
        )}
        {SECTIONS.map((s) => (
          <section
            key={s.kind}
            className="cx-lab-section-block"
            aria-label={s.title}
          >
            <h3 className="cx-lab-h">
              <span aria-hidden>{s.glyph}</span> {s.title}
            </h3>
            <Voice who={s.who}>{s.line}</Voice>
            <div className="cx-hub">
              {allLabs()
                .filter((e) => e.kind === s.kind)
                .map(tile)}
            </div>
          </section>
        ))}
      </div>
    </Panel>
  );
}
