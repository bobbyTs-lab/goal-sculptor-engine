import { afterEach, describe, expect, it, vi } from 'vitest';
import { _resetDownloads, extensionAllowed, offerFile, outcomeMessage, prepareDownloads, viewerSafeName } from './download';

type W = Window & { claude?: unknown };

afterEach(() => {
  delete (window as W).claude;
  _resetDownloads();
  vi.restoreAllMocks();
});

describe('file downloads', () => {
  it('knows the viewer allowlist', () => {
    expect(extensionAllowed('a.json')).toBe(true);
    expect(extensionAllowed('a.MD')).toBe(true);
    expect(extensionAllowed('a.bib')).toBe(false);
    expect(extensionAllowed('noext')).toBe(false);
  });

  it('uses an anchor download outside the viewer', async () => {
    const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
    (URL as unknown as { createObjectURL: () => string }).createObjectURL = () => 'blob:x';
    (URL as unknown as { revokeObjectURL: () => void }).revokeObjectURL = () => {};
    expect(viewerSafeName('x.bib')).toBe('x.bib');
    expect(await offerFile('x.json', '{}')).toBe('saved');
    expect(click).toHaveBeenCalledOnce();
  });

  it('asks the downloads capability inside the viewer and never retries a refusal', async () => {
    const save = vi.fn().mockRejectedValueOnce({ code: 'declined' }).mockResolvedValueOnce({ status: 'saved' });
    const use = vi.fn(async (n: string) => (n === 'downloads' ? { save } : null));
    (window as W).claude = { use };
    await prepareDownloads();
    expect(viewerSafeName('x.bib')).toBe('x.bib.txt');
    expect(await offerFile('x.json', '{}')).toBe('declined');
    expect(save).toHaveBeenCalledTimes(1);
    expect(await offerFile('y.json', '{}')).toBe('saved');
    expect(save).toHaveBeenLastCalledWith({ filename: 'y.json', data: '{}' });
    expect(use).toHaveBeenCalledTimes(1);
    expect(await offerFile('z.bib', 'x')).toBe('failed');
  });

  it('reports an unavailable capability honestly', async () => {
    (window as W).claude = { use: async () => null };
    expect(await offerFile('x.json', '{}')).toBe('unavailable');
    expect(outcomeMessage('unavailable')).toMatch(/not available/);
  });

  it('maps rate limits to busy', async () => {
    (window as W).claude = { use: async () => ({ save: async () => Promise.reject({ code: 'rate_limited' }) }) };
    expect(await offerFile('x.json', '{}')).toBe('busy');
  });
});
