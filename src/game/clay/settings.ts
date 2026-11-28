import type { Quality } from './world';

/** "On twos" etc. — how many poses per second the animator shoots. */
export type Cadence = 'threes' | 'twos' | 'ones' | 'smooth';
/** hybrid: camera + gameplay at display rate, puppets stepped. purist: everything stepped. */
export type CameraMode = 'hybrid' | 'purist';

export interface ClaySettings {
  cadence: Cadence;
  camera: CameraMode;
  /** null = pick automatically from the device and measured frame time. */
  quality: Quality | null;
  /** 0..2 — how much the clay "boils" between poses. */
  boil: number;
  film: boolean;
  dof: boolean;
  muted: boolean;
  showFps: boolean;
}

export const CADENCE_FPS: Record<Cadence, number> = { threes: 8, twos: 12, ones: 24, smooth: 0 };

export const CADENCE_LABEL: Record<Cadence, string> = {
  threes: 'Threes · 8 poses/s',
  twos: 'Twos · 12 poses/s',
  ones: 'Ones · 24 poses/s',
  smooth: 'Smooth CG (no stepping)',
};

export const DEFAULT_SETTINGS: ClaySettings = {
  cadence: 'twos',
  camera: 'hybrid',
  quality: null,
  boil: 1,
  film: true,
  dof: true,
  muted: false,
  showFps: false,
};

/** Follows the app-wide `telos_` localStorage prefix. */
export const STORAGE_KEY = 'telos_clay_game';

export interface SaveData {
  settings: ClaySettings;
  bestTimeMs: number | null;
}

const CADENCES: Cadence[] = ['threes', 'twos', 'ones', 'smooth'];
const QUALITIES: Quality[] = ['low', 'medium', 'high'];

export function sanitizeSettings(raw: unknown): ClaySettings {
  const s = { ...DEFAULT_SETTINGS };
  if (!raw || typeof raw !== 'object') return s;
  const r = raw as Record<string, unknown>;
  if (CADENCES.includes(r.cadence as Cadence)) s.cadence = r.cadence as Cadence;
  if (r.camera === 'hybrid' || r.camera === 'purist') s.camera = r.camera;
  if (r.quality === null || QUALITIES.includes(r.quality as Quality)) s.quality = (r.quality as Quality) ?? null;
  if (typeof r.boil === 'number' && Number.isFinite(r.boil)) s.boil = Math.min(2, Math.max(0, r.boil));
  for (const k of ['film', 'dof', 'muted', 'showFps'] as const) if (typeof r[k] === 'boolean') s[k] = r[k] as boolean;
  return s;
}

export function loadSave(): SaveData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { settings: { ...DEFAULT_SETTINGS }, bestTimeMs: null };
    const parsed = JSON.parse(raw);
    const best = typeof parsed?.bestTimeMs === 'number' && parsed.bestTimeMs > 0 ? parsed.bestTimeMs : null;
    return { settings: sanitizeSettings(parsed?.settings), bestTimeMs: best };
  } catch {
    return { settings: { ...DEFAULT_SETTINGS }, bestTimeMs: null };
  }
}

export function writeSave(data: SaveData) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    /* storage full or blocked — settings just won't persist */
  }
}

/** Returns true if `timeMs` is a new record (and stores it). */
export function recordTime(timeMs: number): boolean {
  const save = loadSave();
  if (save.bestTimeMs !== null && save.bestTimeMs <= timeMs) return false;
  writeSave({ ...save, bestTimeMs: timeMs });
  return true;
}

export function formatTime(ms: number): string {
  const total = Math.max(0, ms) / 1000;
  const m = Math.floor(total / 60);
  const s = total - m * 60;
  return `${m}:${s.toFixed(1).padStart(4, '0')}`;
}
