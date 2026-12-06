// The what's-new note after an update (0.9.5).
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { latestSection, markSeen, updatedFrom } from '../../src/ui/versionSeen';

function fakeStorage() {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k), clear: () => m.clear() };
}

describe("what's new", () => {
  beforeEach(() => {
    vi.stubGlobal('localStorage', fakeStorage());
  });

  it('a first visit only records the version', () => {
    expect(updatedFrom('1.0.0')).toBeNull();
    expect(updatedFrom('1.0.0')).toBeNull();
  });

  it('a newer version than the one seen shows the note until it is marked seen', () => {
    updatedFrom('1.0.0');
    expect(updatedFrom('1.1.0')).toBe('1.0.0');
    expect(updatedFrom('1.1.0')).toBe('1.0.0');
    markSeen('1.1.0');
    expect(updatedFrom('1.1.0')).toBeNull();
  });

  it('takes only the newest section of the release notes', () => {
    const md = '# Changes\n\nIntro.\n\n## 1.1.0 – 2026-12-06\n\n- New thing\n\n## 1.0.0\n\n- Old thing\n';
    expect(latestSection(md)).toBe('## 1.1.0 – 2026-12-06\n\n- New thing');
    expect(latestSection('no headings')).toBe('');
  });
});
