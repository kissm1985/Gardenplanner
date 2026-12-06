// AC10: the species counts in the README and the guides match the built-in data.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { FROST_TENDER } from '../../src/data/plants.market';
import { SEED_PLANTS } from '../../src/data/plants.seed';
import { plantKinds, type PlantKind } from '../../src/engine/generator';

const read = (f: string) => readFileSync(f, 'utf8');
const kinds = (k: PlantKind) => SEED_PLANTS.filter((p) => plantKinds(p).has(k)).length;

describe('species counts in the docs (AC10)', () => {
  it('README: total, categories and kinds', () => {
    const line = read('README.md')
      .split('\n')
      .find((l) => l.startsWith('| Növények'))!;
    const num = (re: RegExp) => Number(line.match(re)?.[1]);
    expect(num(/(\d+) faj kezdőlista/)).toBe(SEED_PLANTS.length);
    expect(num(/köztük (\d+) gyümölcs, zöldség, fűszer és rózsa/)).toBe(SEED_PLANTS.filter((p) => p.category).length);
    expect(num(/ebből (\d+) gyümölcs/)).toBe(SEED_PLANTS.filter((p) => p.category === 'fruit').length);
    expect(num(/(\d+) fagyérzékeny/)).toBe(FROST_TENDER.length);
    expect(num(/köztük (\d+) fa,/)).toBe(kinds('tree'));
    expect(num(/(\d+) sövénynek/)).toBe(kinds('hedge'));
    expect(num(/(\d+) talajtakaró/)).toBe(kinds('groundcover'));
    expect(num(/(\d+) cserje/)).toBe(kinds('shrub'));
  });

  it('guides and the pictogram README name the same total', () => {
    const n = SEED_PLANTS.length;
    expect(read('docs/UTMUTATO.md')).toContain(`Az adatbázisban ${n} faj van`);
    expect(read('docs/UTMUTATO.md')).toContain(`mind a ${n} beépített fajnak`);
    expect(read('docs/GUIDE.md')).toContain(`The database has ${n} species`);
    expect(read('docs/GUIDE.md')).toContain(`all ${n} built-in species`);
    expect(read('src/assets/pictograms/README.md')).toContain(`${n} beépített faj × 2 nézet = ${n * 2} külön SVG`);
  });
});
