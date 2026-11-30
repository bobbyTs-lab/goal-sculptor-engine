// Assembles dist-artifact/chronicle.html: the page body published as a
// claude.ai Artifact. Run via `npm run build:artifact`.
import { readFileSync, writeFileSync } from "node:fs";

const dir = new URL("../dist-artifact/", import.meta.url);
const js = readFileSync(new URL("chronicle.js", dir), "utf8").replace(/<\/script/gi, "<\\/script");
const css = readFileSync(new URL("chronicle.css", dir), "utf8").replace(/<\/style/gi, "<\\/style");

const html = `<meta charset="utf-8">
<title>Chronicle</title>
<style>
/* A single dark arcade world: the game commits to one look in every theme. */
:root {
  color-scheme: dark;
  --void: #05040e;
  --ink: #f0ecff;
}
html, body { height: 100%; background: var(--void); color: var(--ink); }
#chronicle-root { position: fixed; inset: 0; }
${css}
</style>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@400;600&display=swap">
<div id="chronicle-root"></div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>
<script>
${js}
</script>
`;

writeFileSync(new URL("chronicle.html", dir), html);
console.log(`dist-artifact/chronicle.html  ${(html.length / 1024).toFixed(0)} KB`);
