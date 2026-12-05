// 0.9.2: after a new upload an old tab asks for chunks that are gone; it reloads once, then shows the update screen.
import 'fake-indexeddb/auto';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { isChunkError, reloadOnceForNewVersion } from '../../src/engine/chunkReload';

function fakeStorage() {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, String(v)), removeItem: (k: string) => void m.delete(k) };
}

afterEach(() => vi.unstubAllGlobals());

describe('chunk load errors', () => {
  it('are recognised in every browser wording, and nothing else is', () => {
    for (const m of [
      'Failed to fetch dynamically imported module: https://x/assets/FixtureTools-CCSVdys0.js',
      'error loading dynamically imported module: https://x/assets/a.js',
      'Importing a module script failed.',
      'Unable to preload CSS for /assets/a.css',
    ])
      expect(isChunkError(new Error(m))).toBe(true);
    expect(isChunkError(new TypeError('hibás pontlista'))).toBe(false);
    expect(isChunkError(undefined)).toBe(false);
  });

  it('reload once per minute, never in a loop', async () => {
    const reload = vi.fn();
    vi.stubGlobal('sessionStorage', fakeStorage());
    vi.stubGlobal('location', { reload });
    expect(reloadOnceForNewVersion(1_000_000)).toBe(true);
    expect(reloadOnceForNewVersion(1_030_000)).toBe(false);
    await vi.waitFor(() => expect(reload).toHaveBeenCalledTimes(1));
    expect(reloadOnceForNewVersion(1_070_000)).toBe(true);
  });

  it('without session storage it does not reload (no loop guard)', () => {
    const reload = vi.fn();
    vi.stubGlobal('sessionStorage', undefined);
    vi.stubGlobal('location', { reload });
    expect(reloadOnceForNewVersion()).toBe(false);
    expect(reload).not.toHaveBeenCalled();
  });
});
