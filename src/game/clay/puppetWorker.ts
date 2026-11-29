/// <reference lib="webworker" />
// Sculpts Pip off the main thread while the set is being built.
import { sculptPuppet, type SculptedPart } from './puppetSculpt';

self.onmessage = (e: MessageEvent<{ detail: number }>) => {
  const parts: SculptedPart[] = sculptPuppet(e.data.detail);
  const transfer: Transferable[] = [];
  for (const p of parts) {
    transfer.push(p.positions.buffer, p.normals.buffer, p.indices.buffer);
    if (p.skinIndex && p.skinWeight) transfer.push(p.skinIndex.buffer, p.skinWeight.buffer);
  }
  (self as unknown as DedicatedWorkerGlobalScope).postMessage(parts, transfer);
};
