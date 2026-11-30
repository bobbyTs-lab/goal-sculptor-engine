import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

/**
 * Modules style themselves in their own stylesheets. A bare class rule
 * (".cx-slip {") defined in two stylesheets makes one module silently
 * restyle another, so every bare class must belong to exactly one file.
 */
function cssFiles(dir: string, out: string[] = []): string[] {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) cssFiles(p, out);
    else if (f.endsWith('.css')) out.push(p);
  }
  return out;
}

describe('stylesheets', () => {
  it('no bare class is defined in two stylesheets', () => {
    const root = join(__dirname);
    const owners = new Map<string, Set<string>>();
    for (const f of cssFiles(root)) {
      const css = readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
      // top-level and nested selectors whose whole selector is one class
      for (const m of css.matchAll(/(?:^|[}\n])\s*(\.cx-[a-z0-9-]+)\s*(?=[{,])/g)) {
        const cls = m[1];
        if (!owners.has(cls)) owners.set(cls, new Set());
        owners.get(cls)!.add(relative(root, f));
      }
    }
    const clashes = [...owners].filter(([, fs]) => fs.size > 1).map(([c, fs]) => `${c}: ${[...fs].join(', ')}`);
    expect(clashes).toEqual([]);
  });
});
