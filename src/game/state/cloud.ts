import type { SaveData } from './save';
import { writeSave } from './save';

/**
 * Optional account-backed save for the published Artifact version.
 *
 * When the page runs inside the claude.ai viewer with the `db` and `user`
 * capabilities, each player's progress is mirrored to their private
 * `data/users/<id>/chronicle` document, so it follows them across devices.
 * Everywhere else (the TELOS app, signed-out viewers, view-only viewers)
 * this does nothing and localStorage remains the save.
 */

interface DocRef {
  get(): Promise<{ exists: boolean; data(): Record<string, unknown> | undefined }>;
  set(data: Record<string, unknown>): Promise<void>;
}

interface CloudHost {
  save: SaveData;
  onChange: () => void;
  toast: (text: string, color?: string) => void;
  cloudPush?: () => void;
}

type ClaudeWindow = Window & { claude?: { use(name: string): Promise<unknown> } };

export async function connectCloudSave(game: CloudHost): Promise<void> {
  const w = window as ClaudeWindow;
  if (!w.claude?.use) return;
  let ref: DocRef;
  try {
    const [db, user] = (await Promise.all([w.claude.use('db'), w.claude.use('user')])) as [
      { doc(path: string): DocRef } | null,
      { id(): Promise<string | null> } | null,
    ];
    if (!db || !user) return;
    const id = await user.id();
    if (!id) return;
    ref = db.doc(`data/users/${id}/chronicle`);
  } catch {
    return;
  }

  // Pull: adopt the account copy when it is newer than this browser's.
  try {
    const snap = await ref.get();
    const remote = snap.exists ? (snap.data()?.save as SaveData | undefined) : undefined;
    if (remote && typeof remote === 'object' && (remote.updated || 0) > (game.save.updated || 0)) {
      game.save = { ...game.save, ...remote, settings: { ...game.save.settings, ...(remote.settings || {}) } };
      writeSave(game.save);
      game.onChange();
      game.toast('Progress restored from your account', '#a8d8ff');
    }
  } catch {
    return;
  }

  // Push: coalesce changes, one write in flight at a time.
  let inFlight = false;
  let dirty = false;
  let timer: number | undefined;
  let disabled = false;
  const flush = async () => {
    if (disabled) return;
    if (inFlight) {
      dirty = true;
      return;
    }
    inFlight = true;
    dirty = false;
    try {
      await ref.set({ save: JSON.parse(JSON.stringify(game.save)) as Record<string, unknown> });
    } catch (e) {
      const code = (e as { code?: string })?.code;
      // A view-only viewer, a revoked grant or a full store: keep playing on the local save.
      if (code && code !== 'unavailable' && code !== 'resource_exhausted') disabled = true;
    } finally {
      inFlight = false;
      if (dirty && !disabled) timer = window.setTimeout(flush, 1500);
    }
  };
  game.cloudPush = () => {
    if (disabled) return;
    if (timer) clearTimeout(timer);
    timer = window.setTimeout(flush, 1500);
  };
  // Make sure an older account copy catches up with this browser's progress.
  if ((game.save.updated || 0) > 0) game.cloudPush();
}
