// The release notes start with the app's current version, in both languages, so the version shown on the start
// page and in About always has its notes (and a version bump is never forgotten again).
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const version = JSON.parse(readFileSync('package.json', 'utf8')).version as string;
const versions = (file: string) => [...readFileSync(file, 'utf8').matchAll(/^## (\d+\.\d+\.\d+) – (\d{4}-\d{2}-\d{2})$/gm)].map((m) => ({ v: m[1], date: m[2] }));

describe('release notes', () => {
  for (const file of ['docs/VALTOZASOK.md', 'docs/CHANGELOG.md'])
    it(`${file}: newest entry is the package version, entries newest first`, () => {
      const list = versions(file);
      expect(list[0].v).toBe(version);
      const key = (v: string) =>
        v
          .split('.')
          .map((n) => n.padStart(3, '0'))
          .join('.');
      expect([...list].sort((a, b) => key(b.v).localeCompare(key(a.v)))).toEqual(list);
      expect(list.at(-1)!.v).toBe('0.1.0');
    });

  it('both languages list the same versions and dates', () => {
    expect(versions('docs/VALTOZASOK.md')).toEqual(versions('docs/CHANGELOG.md'));
  });
});
