/**
 * Other modules can point the Library at content by its own ids. These map
 * to catalogue record ids: `claim: 'c-…'` → 'claim:c-…', `source: 's-…'` →
 * 'isrc:s-…', `station: 'd6-ibn-fadlan'` → 'src:d6-ibn-fadlan',
 * `evidence: 'e6-rus'` → 'ev:e6-rus'.
 */
export function resolveRef(props?: Record<string, unknown>): string | undefined {
  if (!props) return undefined;
  const s = (k: string) => (typeof props[k] === 'string' ? (props[k] as string) : undefined);
  if (s('ref')) return s('ref');
  if (s('record')) return s('record');
  if (s('claim')) return `claim:${s('claim')}`;
  if (s('source')) return `isrc:${s('source')}`;
  if (s('station')) return `src:${s('station')}`;
  if (s('evidence')) return `ev:${s('evidence')}`;
  return undefined;
}
