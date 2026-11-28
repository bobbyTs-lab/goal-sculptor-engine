import type { Age, Question, Viva } from './types';

/**
 * Characters the in-game bitmap font can draw (directly, or as a base letter
 * plus a pixel diacritic). Anything else in player-facing text is an error.
 */
const ALLOWED = new RegExp(
  '^[\\x20-\\x7E' +
    'ÀÁÂÃÄÅĀĂĄàáâãäåāăąÇĆČçćčĎďÈÉÊËĒĖĘĚèéêëēėęěĞğĪÍÌÎÏīíìîïıŁłÑŃŇñńňÓÒÔÕÖŌØóòôõöōøŘřŚŠŞśšşŤťÚÙÛÜŪŮúùûüūůÝýÿŽŹŻžźżĀāḤḥṢṣṬṭẒẓḌḍṚṛṆṇṂṃŚśÆæŒœß' +
    '\\u00A3\\u20AC\\u2014\\u2013\\u2018\\u2019\\u201C\\u201D\\u2026\\u00B7\\u00D7\\u2212\\u00B0\\u00BD\\u02BF\\u02BE' +
    ']*$',
);

export function badChars(s: string): string[] {
  if (ALLOWED.test(s)) return [];
  return [...new Set([...s].filter((c) => !ALLOWED.test(c)))];
}

function checkQuestion(q: Question, where: string, errs: string[]) {
  if (!q.id) errs.push(`${where}: question without id`);
  if (!q.prompt) errs.push(`${where}/${q.id}: empty prompt`);
  if (!q.explanation) errs.push(`${where}/${q.id}: empty explanation`);
  if (!q.skill) errs.push(`${where}/${q.id}: missing skill`);
  if (q.options.length < 2 || q.options.length > 5) errs.push(`${where}/${q.id}: needs 2–5 options`);
  const correct = q.options.filter((o) => o.correct).length;
  if (q.multi ? correct < 1 : correct !== 1) errs.push(`${where}/${q.id}: has ${correct} correct options`);
  q.options.forEach((o, i) => {
    if (!o.feedback) errs.push(`${where}/${q.id}: option ${i} lacks feedback`);
  });
}

/** Walk every string in an object. */
function strings(v: unknown, out: string[] = []): string[] {
  if (typeof v === 'string') out.push(v);
  else if (Array.isArray(v)) v.forEach((x) => strings(x, out));
  else if (v && typeof v === 'object') Object.values(v).forEach((x) => strings(x, out));
  return out;
}

export function validateAges(ages: Age[], viva?: Viva): string[] {
  const errs: string[] = [];
  const ids = new Map<string, string>();
  const claim = (id: string, where: string) => {
    if (ids.has(id)) errs.push(`duplicate id "${id}" (${ids.get(id)} and ${where})`);
    ids.set(id, where);
  };

  const nums = ages.map((a) => a.num);
  if (new Set(nums).size !== nums.length) errs.push('duplicate age numbers');

  const evidenceSoFar = new Set<string>();
  for (const age of ages) {
    const A = `age ${age.num} (${age.id})`;
    for (const st of age.stations) for (const e of st.evidence || []) evidenceSoFar.add(e.id);
    claim(age.id, A);
    if (age.stations.length < 5 || age.stations.length > 10) errs.push(`${A}: needs 5–10 stations`);
    if (age.stations.filter((s) => s.kind === 'debate').length !== 1) errs.push(`${A}: needs exactly one debate (the Gate)`);
    if (age.stations.filter((s) => s.kind === 'seminar').length > 1) errs.push(`${A}: at most one seminar`);
    if (age.stations[age.stations.length - 1]?.kind !== 'debate') errs.push(`${A}: last station must be a debate`);
    if (age.codex.length < 3) errs.push(`${A}: needs at least 3 codex entries`);
    if (age.cards.length < 8) errs.push(`${A}: needs at least 8 review cards`);
    if (age.readings.length < 4) errs.push(`${A}: needs at least 4 readings`);
    if (!age.lesson?.lines?.length) errs.push(`${A}: missing skill lesson`);

    const codexIds = new Set(age.codex.map((c) => c.id));
    const evidenceIds = new Set<string>();
    for (const st of age.stations)
      for (const e of st.evidence || []) {
        claim(e.id, `${A} evidence`);
        evidenceIds.add(e.id);
        if (!e.title || !e.text || !e.caveat || !e.origin) errs.push(`${A}/${e.id}: evidence needs title, origin, text and caveat`);
        if (e.text.length > 260) errs.push(`${A}/${e.id}: evidence text is ${e.text.length} chars (max 260)`);
      }
    (age.curiosities || []).forEach((q) => {
      claim(q.id, `${A} curiosity`);
      if (!q.title || !q.text) errs.push(`${A}/${q.id}: curiosity needs title and text`);
    });
    if ((age.curiosities || []).length > 5) errs.push(`${A}: at most 5 curiosities`);
    age.codex.forEach((c) => claim(c.id, `${A} codex`));
    age.cards.forEach((c) => claim(c.id, `${A} card`));

    for (const st of age.stations) {
      const W = `${A}/${st.id}`;
      claim(st.id, W);
      (st.unlocks || []).forEach((u) => {
        if (!codexIds.has(u)) errs.push(`${W}: unlocks unknown codex id "${u}"`);
      });
      if (st.kind === 'npc') {
        if (!st.lines.length) errs.push(`${W}: npc without lines`);
        st.lines.forEach((l, i) => {
          if (l.text.length > 300) errs.push(`${W}: line ${i} is ${l.text.length} chars (max 300)`);
        });
        if (st.question) {
          claim(st.question.id, W);
          checkQuestion(st.question, W, errs);
        }
      } else if (st.kind === 'source') {
        if (!st.source.excerpt) errs.push(`${W}: empty excerpt`);
        if (!st.questions.length) errs.push(`${W}: source without questions`);
        st.questions.forEach((q) => {
          claim(q.id, W);
          checkQuestion(q, W, errs);
        });
      } else if (st.kind === 'debate') {
        if (st.scholars.length < 2) errs.push(`${W}: debate needs ≥2 scholars`);
        (st.duel || []).forEach((r, i) => {
          if (!r.accept.length) errs.push(`${W}: duel round ${i} accepts no evidence`);
          r.accept.forEach((id) => {
            if (!evidenceIds.has(id)) errs.push(`${W}: duel round ${i} accepts unknown evidence "${id}"`);
          });
          if (!r.claim || !r.win || !r.miss) errs.push(`${W}: duel round ${i} needs claim, win and miss`);
        });
        if (!st.questions.length) errs.push(`${W}: debate without questions`);
        st.questions.forEach((q) => {
          claim(q.id, W);
          checkQuestion(q, W, errs);
        });
      } else if (st.kind === 'seminar') {
        if (st.scholars.length < 2 || st.scholars.length > 5) errs.push(`${W}: seminar needs 2–5 scholars`);
        if (!st.region) errs.push(`${W}: seminar needs a region`);
        if (st.questions.length < 2 || st.questions.length > 4) errs.push(`${W}: seminar needs 2–4 questions`);
        if (!st.briefing.length || !st.synthesis.length) errs.push(`${W}: seminar needs briefing and synthesis`);
        st.questions.forEach((q) => {
          claim(q.id, W);
          checkQuestion(q, W, errs);
        });
      } else if (st.kind === 'challenge') {
        const c = st.challenge;
        if (c.type === 'timeline') {
          const ys = c.events.map((e) => e.year);
          if (new Set(ys).size !== ys.length) errs.push(`${W}: timeline years must be distinct`);
          if (c.events.length < 4 || c.events.length > 8) errs.push(`${W}: timeline needs 4–8 events`);
        } else if (c.type === 'causes') {
          if (c.factors.length < 4 || c.factors.length > 9) errs.push(`${W}: causes needs 4–9 factors`);
        } else if (c.type === 'match') {
          if (c.pairs.length < 3 || c.pairs.length > 7) errs.push(`${W}: match needs 3–7 pairs`);
          const r = c.pairs.map((p) => p.right);
          if (new Set(r).size !== r.length) errs.push(`${W}: match right-hand items must be distinct`);
        } else if (c.type === 'anachronism') {
          const flaws = c.segments.filter((s) => s.flaw).length;
          if (flaws < 2) errs.push(`${W}: anachronism needs ≥2 flawed segments`);
        } else if (c.type === 'excavation') {
          if (c.layers.length < 3 || c.layers.length > 6) errs.push(`${W}: excavation needs 3–6 layers`);
          c.layers.forEach((l, i) => {
            if (!l.find || !l.why || !l.date || !/^#[0-9a-f]{6}$/i.test(l.soil)) errs.push(`${W}: layer ${i} needs find, why, date and a hex soil colour`);
          });
        } else if (c.type === 'crossexam') {
          if (c.statements.length < 4 || c.statements.length > 8) errs.push(`${W}: cross-examination needs 4–8 statements`);
          const broken = c.statements.filter((s) => s.contradicts?.length);
          if (broken.length < 2) errs.push(`${W}: cross-examination needs ≥2 contradictable statements`);
          c.statements.forEach((s, i) => {
            if (!s.press) errs.push(`${W}: statement ${i} needs a press note`);
            if (s.contradicts?.length && !s.reveal) errs.push(`${W}: statement ${i} needs a reveal`);
            (s.contradicts || []).forEach((id) => {
              if (!evidenceSoFar.has(id)) errs.push(`${W}: statement ${i} cites unknown evidence "${id}"`);
            });
          });
        } else if (c.type === 'perspective') {
          const n = c.witnesses.length;
          if (n < 2 || n > 4) errs.push(`${W}: perspective needs 2–4 witnesses`);
          if (c.points.length < 3 || c.points.length > 6) errs.push(`${W}: perspective needs 3–6 points`);
          c.witnesses.forEach((w, i) => {
            if (!w.name || !w.role || !w.account) errs.push(`${W}: witness ${i} needs name, role and account`);
            if (w.account.length > 420) errs.push(`${W}: witness ${i} account is over 420 characters`);
          });
          const kinds = new Set(c.points.map((p) => (typeof p.answer === 'number' ? 'witness' : p.answer)));
          if (kinds.size < 2) errs.push(`${W}: perspective points should mix judgements (a witness, agree, unknown)`);
          c.points.forEach((p, i) => {
            if (typeof p.answer === 'number' && (p.answer < 0 || p.answer >= n)) errs.push(`${W}: point ${i} names a missing witness`);
            if (!p.why || !p.miss) errs.push(`${W}: point ${i} needs why and miss`);
          });
          if (c.reconstructions.filter((o) => o.correct).length !== 1) errs.push(`${W}: perspective needs exactly one best reconstruction`);
          c.reconstructions.forEach((o, i) => {
            if (!o.feedback) errs.push(`${W}: reconstruction ${i} needs feedback`);
          });
        } else if (c.type === 'archive') {
          const items = c.fonds.flatMap((f) => f.series.flatMap((s) => s.items));
          const useful = items.filter((it) => it.useful).length;
          if (c.fonds.length < 2 || c.fonds.length > 6) errs.push(`${W}: archive needs 2–6 fonds`);
          if (items.length < 6) errs.push(`${W}: archive needs ≥6 catalogue items`);
          if (c.need < 1 || c.need > useful) errs.push(`${W}: archive needs ${c.need} useful items but has ${useful}`);
          if (c.slips < c.need || c.slips >= items.length) errs.push(`${W}: archive slips must be ≥ need and fewer than the items`);
          items.forEach((it, i) => {
            if (!it.title || !it.dates || !it.reveals || !it.why) errs.push(`${W}: item ${i} needs title, dates, reveals and why`);
          });
        } else if (c.type === 'myth') {
          if (c.claims.length < 4 || c.claims.length > 9) errs.push(`${W}: myth needs 4–9 claims`);
        }
      }
    }

    for (const s of strings(age)) {
      const bad = badChars(s);
      if (bad.length) errs.push(`${A}: unsupported characters ${JSON.stringify(bad)} in "${s.slice(0, 50)}…"`);
    }
  }

  if (viva) {
    viva.questions.forEach((q) => {
      claim(q.id, 'viva');
      checkQuestion(q, 'viva', errs);
    });
    viva.dissertations.forEach((d) => {
      claim(d.id, 'viva dissertation');
      if (d.theses.filter((t) => t.correct).length !== 1) errs.push(`viva/${d.id}: needs exactly one best thesis`);
      if (d.counter.filter((t) => t.correct).length !== 1) errs.push(`viva/${d.id}: needs exactly one best counter-response`);
      if (d.evidence.filter((e) => e.strong).length < 2) errs.push(`viva/${d.id}: needs ≥2 strong evidence items`);
    });
    for (const s of strings(viva)) {
      const bad = badChars(s);
      if (bad.length) errs.push(`viva: unsupported characters ${JSON.stringify(bad)} in "${s.slice(0, 50)}…"`);
    }
  }

  return errs;
}
