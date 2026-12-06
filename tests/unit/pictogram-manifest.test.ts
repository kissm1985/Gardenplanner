// AC6: every built-in species has both pictograms, and the set's index files (manifest, sprite, catalogue) match the
// species list. Regenerate with: npx tsx scripts/make-market-pictograms.ts && npx tsx scripts/make-pictogram-catalog.ts
import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { MARKET_CODES } from '../../src/data/plants.market';
import { SEED_PLANTS } from '../../src/data/plants.seed';

const DIR = 'src/assets/pictograms';
const read = (f: string) => readFileSync(`${DIR}/${f}`, 'utf8');
type Item = {
  code: string;
  nameHu: string;
  nameLat: string;
  category: string;
  maxHeightCm: number;
  spreadCm: number;
  added: string;
  palette: string[];
  files: Record<string, string>;
  sprite: Record<string, string>;
};
const manifest = JSON.parse(read('manifest.json')) as { species: number; files: number; items: Item[] };

describe('pictogram set (AC6)', () => {
  it('every new species has a 128 × 128 side and top view titled with its names', () => {
    for (const code of MARKET_CODES) {
      const p = SEED_PLANTS.find((x) => x.code === code)!;
      for (const [dir, label] of [
        ['side', 'oldalnézet'],
        ['top', 'felülnézet'],
      ] as const) {
        const svg = read(`${dir}/${code}.svg`);
        expect(svg, `${dir}/${code}`).toContain('viewBox="0 0 128 128"');
        expect(svg, `${dir}/${code}`).toContain(`— ${label}</title>`);
        expect(svg, `${dir}/${code}`).toContain(p.nameHu.replace(/&/g, '&amp;'));
        expect(svg, `${dir}/${code}`).not.toMatch(/<image|<text|font-family|href=/);
      }
    }
  });

  it('the manifest lists exactly the built-in species, with their names and sizes', () => {
    expect(manifest.species).toBe(SEED_PLANTS.length);
    expect(manifest.files).toBe(SEED_PLANTS.length * 2);
    expect(manifest.items.map((i) => i.code)).toEqual(SEED_PLANTS.map((p) => p.code).sort((a, b) => a.localeCompare(b)));
    for (const i of manifest.items) {
      const p = SEED_PLANTS.find((x) => x.code === i.code)!;
      expect([i.nameHu, i.nameLat, i.category, i.maxHeightCm, i.spreadCm], i.code).toEqual([p.nameHu, p.nameLat, p.category, p.maxHeightCm, p.spreadCm]);
      expect(i.added, i.code).toBe(MARKET_CODES.includes(i.code) ? '1.1' : '1.0');
      expect(i.palette.length, i.code).toBeGreaterThan(0);
      for (const f of Object.values(i.files)) expect(existsSync(`${DIR}/${f}`), f).toBe(true);
    }
  });

  it('the sprite and the catalogue cover every species and view', () => {
    const sprite = read('sprite.svg');
    const catalogue = read('katalogus.html');
    for (const i of manifest.items) {
      for (const id of Object.values(i.sprite)) expect(sprite, id).toContain(`<symbol id="${id}"`);
      expect(catalogue, i.code).toContain(`<b>${i.code}</b>`);
    }
    expect(sprite.match(/<symbol /g)).toHaveLength(SEED_PLANTS.length * 2);
    expect(catalogue.match(/<article /g)).toHaveLength(SEED_PLANTS.length);
  });
});
