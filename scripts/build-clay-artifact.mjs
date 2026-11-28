// Build Thumbprint Meadow as a single self-contained artifact page:
//   node scripts/build-clay-artifact.mjs [out.html]
// Bundles the game with vite.artifact.config.ts, then inlines the JS and CSS
// into one HTML file (no <html>/<head>/<body>; the artifact host adds those).
import { build } from "vite";
import { readFileSync, writeFileSync, readdirSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.resolve(process.argv[2] || path.join(root, "dist-artifact/thumbprint-meadow.html"));
const THREE = JSON.parse(readFileSync(path.join(root, "node_modules/three/package.json"), "utf8")).version;
const REACT = JSON.parse(readFileSync(path.join(root, "node_modules/react/package.json"), "utf8")).version;

await build({ configFile: path.join(root, "vite.artifact.config.ts"), logLevel: "warn" });

const dist = path.join(root, "dist-artifact");
const js = readFileSync(path.join(dist, "clay.js"), "utf8").replace(/<\/script/gi, "<\\/script");
const cssFile = readdirSync(dist).find((f) => f.endsWith(".css"));
const css = cssFile ? readFileSync(path.join(dist, cssFile), "utf8") : "";
const importMap = {
  imports: {
    three: `https://cdn.jsdelivr.net/npm/three@${THREE}/build/three.module.js`,
    "three/examples/jsm/": `https://cdn.jsdelivr.net/npm/three@${THREE}/examples/jsm/`,
  },
};

const html = `<title>Thumbprint Meadow</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800&family=Inter:wght@400;500;600;700&display=swap">
<style>
/* Layout: one full-bleed stage. The lit clay set fills the frame and the UI floats over it.
   Deliberately a single dark look: it's a miniature set lit inside a dark studio. */
:root {
  color-scheme: dark;
  --studio: #0d0c0c;      /* the dark stage around the set */
  --panel: #17120e;       /* slate cards */
  --amber: #f2b33d;       /* tungsten / star clay */
  --cream: #fbe8c4;       /* titles */
  --ink: #f2ece3;         /* running text */
  --muted: #a89f94;
  --font-display: "Baloo 2", Inter, ui-rounded, system-ui, sans-serif;
  --font-body: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
}
html, body { height: 100%; }
body { background: var(--studio); color: var(--ink); font-family: var(--font-body); overflow: hidden; }
.boot {
  position: fixed; inset: 0; display: grid; place-content: center; gap: .75rem; text-align: center;
  padding-left: max(16px, env(safe-area-inset-left, 0px)); padding-right: max(16px, env(safe-area-inset-right, 0px));
}
.boot h1 { margin: 0; font: 800 clamp(2.5rem, 8vw, 3.75rem)/.95 var(--font-display); color: var(--cream); text-wrap: balance;
  text-shadow: 0 2px 0 #9a5b12, 0 4px 0 #7a4710, 0 10px 22px rgba(0,0,0,.55); }
.boot p { margin: 0; color: var(--muted); font-size: .875rem; }
.boot .eyebrow { text-transform: uppercase; letter-spacing: .35em; font-size: .625rem; color: var(--amber); opacity: .75; }
${css}
</style>
<div id="app">
  <div class="boot" role="status">
    <p class="eyebrow">A stop-motion short</p>
    <h1>Thumbprint Meadow</h1>
    <p id="boot-msg">Sculpting the set…</p>
  </div>
</div>
<script>
  setTimeout(function () {
    if (window.__clayBooted) return;
    var m = document.getElementById("boot-msg");
    if (m) m.textContent = "The game's libraries didn't load. Check your connection and reload the page.";
  }, 20000);
</script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/react/${REACT}/umd/react.production.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/${REACT}/umd/react-dom.production.min.js"></script>
<script type="importmap">${JSON.stringify(importMap)}</script>
<script type="module">
${js}
</script>
`;
writeFileSync(out, html);
console.log(`wrote ${out} (${(html.length / 1024).toFixed(1)} KB; three@${THREE}, react@${REACT})`);
