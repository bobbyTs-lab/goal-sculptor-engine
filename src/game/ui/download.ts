/**
 * Offer a generated file to the player.
 *
 * Inside the claude.ai artifact viewer, frame code may not download files
 * directly: the page asks the `downloads` capability, the viewer sees a
 * confirmation and may decline. Elsewhere (the TELOS app, dev, tests) a
 * plain anchor download is used.
 *
 * The capability namespace is requested once, ahead of any click, so that
 * `save` is called inside the player's click handler without an await in
 * between (some browsers then skip the confirmation for one small file).
 */

export type FileOutcome =
  /** Handed to the browser or the viewer's save surface. */
  | 'saved'
  /** The player said no in the viewer's prompt. Never retry automatically. */
  | 'declined'
  /** A prompt is already open or too many were shown: wait and try again. */
  | 'busy'
  /** This view cannot save files at all (hide or replace the save control). */
  | 'unavailable'
  /** Something else went wrong. */
  | 'failed';

type SaveFn = (r: { filename: string; data: string | Blob }) => Promise<unknown>;
type ClaudeWindow = Window & { claude?: { use(name: string): Promise<unknown> } };

/** The allowlist the viewer accepts. Anything else is refused there. */
export const ALLOWED_EXTENSIONS = [
  'gif', 'png', 'jpg', 'jpeg', 'webp', 'mp4', 'webm', 'mov', 'txt', 'json', 'md',
  'docx', 'pptx', 'epub', 'csv', 'ttf', 'html', 'svg', 'pdf', 'xlsx', 'zip', 'fig',
];

export function extensionAllowed(filename: string): boolean {
  const m = /\.([a-z0-9]+)$/i.exec(filename);
  return !!m && ALLOWED_EXTENSIONS.includes(m[1].toLowerCase());
}

/**
 * In the viewer, a name whose extension is not on the allowlist gets `.txt`
 * appended (e.g. a BibTeX file becomes `x.bib.txt`); elsewhere it is unchanged.
 */
export function viewerSafeName(filename: string): string {
  return inViewer() && !extensionAllowed(filename) ? `${filename}.txt` : filename;
}

let ns: { save: SaveFn } | null | undefined; // undefined = not yet resolved
let pending: Promise<{ save: SaveFn } | null> | null = null;

function inViewer(): boolean {
  return typeof window !== 'undefined' && !!(window as ClaudeWindow).claude?.use;
}

/** Start resolving the capability early (call on load; harmless outside the viewer). */
export function prepareDownloads(): Promise<{ save: SaveFn } | null> {
  if (!inViewer()) return Promise.resolve(null);
  if (!pending) {
    pending = ((window as ClaudeWindow).claude!.use('downloads') as Promise<{ save: SaveFn } | null>)
      .catch(() => null)
      .then((d) => {
        ns = d && typeof d.save === 'function' ? d : null;
        return ns;
      });
  }
  return pending;
}

function anchorDownload(filename: string, data: string | Blob, type: string): FileOutcome {
  try {
    const blob = typeof data === 'string' ? new Blob([data], { type }) : data;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    return 'saved';
  } catch {
    return 'failed';
  }
}

function fromError(e: unknown): FileOutcome {
  const code = (e as { code?: string } | null)?.code;
  if (code === 'declined') return 'declined';
  if (code === 'rate_limited') return 'busy';
  if (code === 'bad_request' || code === 'rejected_extension' || code === 'transform_error' || code === 'too_large') return 'failed';
  return 'unavailable';
}

/**
 * Offer `data` as `filename`. Call from a click or key handler.
 * `type` is used only by the anchor fallback; the viewer infers MIME from the extension.
 */
export async function offerFile(filename: string, data: string | Blob, type = 'text/plain;charset=utf-8'): Promise<FileOutcome> {
  if (!inViewer()) return anchorDownload(filename, data, type);
  if (!extensionAllowed(filename)) return 'failed';
  // Resolved already: call save synchronously inside the gesture.
  const d = ns !== undefined ? ns : await prepareDownloads();
  if (!d) return 'unavailable';
  try {
    await d.save({ filename, data });
    return 'saved';
  } catch (e) {
    return fromError(e);
  }
}

/** A short, honest status line for an outcome. */
export function outcomeMessage(o: FileOutcome, saved = 'Saved.'): string {
  switch (o) {
    case 'saved':
      return saved;
    case 'declined':
      return 'Not saved. You can export again whenever you like.';
    case 'busy':
      return 'Another save prompt is open. Finish it, then try again.';
    case 'unavailable':
      return 'Saving files is not available in this view. Copy the text instead, or open the game in a full browser tab.';
    default:
      return 'This file could not be prepared.';
  }
}

/** Test hook: forget the resolved capability. */
export function _resetDownloads() {
  ns = undefined;
  pending = null;
}
