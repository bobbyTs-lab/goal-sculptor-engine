/**
 * A tiny document model with Markdown, plain-text and standalone-HTML
 * renderers. Exports (notebook, dossier, portfolio, reports) are built as
 * documents first, so every format says the same thing and user text is
 * escaped once, in one place.
 */
import { esc } from './text';

export type Block =
  | { t: 'h1' | 'h2' | 'h3'; text: string }
  | { t: 'p'; text: string }
  | { t: 'ul'; items: string[] }
  | { t: 'ol'; items: string[] }
  | { t: 'quote'; text: string }
  | { t: 'meta'; rows: [string, string][] }
  | { t: 'note'; text: string }
  | { t: 'pre'; text: string }
  | { t: 'hr' };

export interface Doc {
  title: string;
  subtitle?: string;
  blocks: Block[];
}

/* -------------------------------- Markdown -------------------------------- */

/** Escape text so Markdown renders it literally. */
export function mdEscape(s: string): string {
  return String(s ?? '')
    .replace(/\r\n?/g, '\n')
    .replace(/([\\`*_[\]<>|])/g, '\\$1')
    .split('\n')
    .map((line) => line.replace(/^(\s*)([#>+-]|\d+\.)(?=\s|$)/, (m, sp, mk) => `${sp}\\${mk}`))
    .join('\n');
}

const mdInline = (s: string) => mdEscape(s).replace(/\n+/g, ' ');

export function toMarkdown(doc: Doc): string {
  const out: string[] = [`# ${mdInline(doc.title)}`];
  if (doc.subtitle) out.push(`*${mdInline(doc.subtitle)}*`);
  for (const b of doc.blocks) {
    switch (b.t) {
      case 'h1':
        out.push(`# ${mdInline(b.text)}`);
        break;
      case 'h2':
        out.push(`## ${mdInline(b.text)}`);
        break;
      case 'h3':
        out.push(`### ${mdInline(b.text)}`);
        break;
      case 'p':
        out.push(mdEscape(b.text).replace(/\n{2,}/g, '\n\n'));
        break;
      case 'note':
        out.push(`*${mdInline(b.text)}*`);
        break;
      case 'ul':
        if (b.items.length) out.push(b.items.map((i) => `- ${mdInline(i)}`).join('\n'));
        break;
      case 'ol':
        if (b.items.length) out.push(b.items.map((i, k) => `${k + 1}. ${mdInline(i)}`).join('\n'));
        break;
      case 'quote':
        out.push(
          mdEscape(b.text)
            .split('\n')
            .map((l) => `> ${l}`)
            .join('\n'),
        );
        break;
      case 'meta':
        if (b.rows.length) out.push(b.rows.map(([k, v]) => `- **${mdInline(k)}:** ${mdInline(v)}`).join('\n'));
        break;
      case 'pre': {
        const fence = b.text.includes('```') ? '~~~~' : '```';
        out.push(`${fence}\n${b.text}\n${fence}`);
        break;
      }
      case 'hr':
        out.push('---');
        break;
    }
  }
  return out.join('\n\n') + '\n';
}

/* ------------------------------- plain text ------------------------------- */

function wrap(s: string, width = 78): string {
  return s
    .split('\n')
    .map((para) => {
      const words = para.split(/\s+/);
      const lines: string[] = [];
      let line = '';
      for (const w of words) {
        if ((line + ' ' + w).trim().length > width) {
          if (line) lines.push(line);
          line = w;
        } else line = (line + ' ' + w).trim();
      }
      if (line) lines.push(line);
      return lines.join('\n');
    })
    .join('\n');
}

export function toText(doc: Doc): string {
  const out: string[] = [`${doc.title.toUpperCase()}\n${'='.repeat(Math.min(78, doc.title.length))}`];
  if (doc.subtitle) out.push(doc.subtitle);
  for (const b of doc.blocks) {
    switch (b.t) {
      case 'h1':
      case 'h2':
        out.push(`${b.text}\n${(b.t === 'h1' ? '=' : '-').repeat(Math.min(78, b.text.length))}`);
        break;
      case 'h3':
        out.push(b.text.toUpperCase());
        break;
      case 'p':
      case 'note':
        out.push(wrap(b.text));
        break;
      case 'ul':
        out.push(b.items.map((i) => wrap(`* ${i}`).replace(/\n/g, '\n  ')).join('\n'));
        break;
      case 'ol':
        out.push(b.items.map((i, k) => wrap(`${k + 1}. ${i}`).replace(/\n/g, '\n   ')).join('\n'));
        break;
      case 'quote':
        out.push(
          wrap(b.text, 74)
            .split('\n')
            .map((l) => `  | ${l}`)
            .join('\n'),
        );
        break;
      case 'meta':
        out.push(b.rows.map(([k, v]) => `${k}: ${v}`).join('\n'));
        break;
      case 'pre':
        out.push(b.text);
        break;
      case 'hr':
        out.push('-'.repeat(40));
        break;
    }
  }
  return out.join('\n\n') + '\n';
}

/* ---------------------------------- HTML ---------------------------------- */

const CSS = `
:root { --ink:#2b2118; --paper:#f6eedb; --rule:#c8b48a; --accent:#7a3b1e; --muted:#6d5c48; --card:#fffaf0; }
@media (prefers-color-scheme: dark) { :root { --ink:#efe6d2; --paper:#1d1812; --rule:#5a4a35; --accent:#e0a36a; --muted:#b7a68c; --card:#27201a; } }
* { box-sizing: border-box; }
body { margin:0; background:var(--paper); color:var(--ink); font: 17px/1.6 Georgia, 'Iowan Old Style', 'Palatino Linotype', serif; }
main { max-width: 760px; margin: 0 auto; padding: 48px 20px 80px; }
header { border-bottom: 3px double var(--rule); margin-bottom: 28px; padding-bottom: 16px; }
.kicker { font: 600 12px/1.2 system-ui, sans-serif; letter-spacing: .16em; text-transform: uppercase; color: var(--accent); }
h1 { font-size: 34px; line-height: 1.15; margin: 6px 0 4px; }
h2 { font-size: 24px; margin: 36px 0 8px; border-bottom: 1px solid var(--rule); padding-bottom: 4px; }
h3 { font-size: 19px; margin: 24px 0 6px; color: var(--accent); }
.subtitle { color: var(--muted); font-style: italic; margin: 0; }
p { margin: 0 0 12px; }
blockquote { margin: 12px 0; padding: 10px 16px; background: var(--card); border-left: 4px solid var(--accent); }
ul, ol { padding-left: 24px; }
li { margin: 4px 0; }
dl { display: grid; grid-template-columns: max-content 1fr; gap: 4px 14px; margin: 8px 0 14px; padding: 10px 14px; background: var(--card); border: 1px solid var(--rule); }
dt { font: 600 13px/1.6 system-ui, sans-serif; color: var(--muted); }
dd { margin: 0; }
.note { color: var(--muted); font-style: italic; }
pre { white-space: pre-wrap; background: var(--card); border: 1px solid var(--rule); padding: 12px; font: 13px/1.5 ui-monospace, Menlo, Consolas, monospace; overflow-wrap: anywhere; }
hr { border: 0; border-top: 1px solid var(--rule); margin: 28px 0; }
footer { margin-top: 48px; font-size: 13px; color: var(--muted); border-top: 1px solid var(--rule); padding-top: 12px; }
@media print { body { background: #fff; color: #000; } main { padding: 0; } }
`;

export function toHtml(doc: Doc, kicker = 'CHRONICLE · The Archive'): string {
  const parts: string[] = [];
  for (const b of doc.blocks) {
    switch (b.t) {
      case 'h1':
      case 'h2':
      case 'h3':
        parts.push(`<${b.t === 'h1' ? 'h2' : b.t}>${esc(b.text)}</${b.t === 'h1' ? 'h2' : b.t}>`);
        break;
      case 'p':
        parts.push(
          esc(b.text)
            .split(/\n{2,}/)
            .map((p) => `<p>${p.replace(/\n/g, '<br/>')}</p>`)
            .join(''),
        );
        break;
      case 'note':
        parts.push(`<p class="note">${esc(b.text)}</p>`);
        break;
      case 'ul':
        if (b.items.length) parts.push(`<ul>${b.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`);
        break;
      case 'ol':
        if (b.items.length) parts.push(`<ol>${b.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ol>`);
        break;
      case 'quote':
        parts.push(`<blockquote><p>${esc(b.text).replace(/\n/g, '<br/>')}</p></blockquote>`);
        break;
      case 'meta':
        if (b.rows.length) parts.push(`<dl>${b.rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`);
        break;
      case 'pre':
        parts.push(`<pre>${esc(b.text)}</pre>`);
        break;
      case 'hr':
        parts.push('<hr/>');
        break;
    }
  }
  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<title>${esc(doc.title)}</title>
<style>${CSS}</style>
</head>
<body>
<main>
<header><div class="kicker">${esc(kicker)}</div><h1>${esc(doc.title)}</h1>${doc.subtitle ? `<p class="subtitle">${esc(doc.subtitle)}</p>` : ''}</header>
${parts.join('\n')}
<footer>Exported from CHRONICLE. Sources and claims are drawn from the game's catalogue; historian review of the game's content is pending.</footer>
</main>
</body>
</html>
`;
}

/** Offer a file to the viewer via a Blob download. */
export function download(filename: string, text: string, type = 'text/plain;charset=utf-8') {
  try {
    const blob = new Blob([text], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    return true;
  } catch {
    return false;
  }
}

export function fileStamp(d = new Date()): string {
  return d.toISOString().slice(0, 10);
}
