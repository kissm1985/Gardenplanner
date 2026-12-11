// Built-in list version 7 (0.11.0): the 44 species the market survey found in shops but the list lacked.
import { describe, expect, it } from 'vitest';
import { FROST_TENDER, MARKET_CODES, MARKET_SOURCE } from '../../src/data/plants.market';
import { PRICE_DATE, SEED_PLANTS, SEED_SINCE } from '../../src/data/plants.seed';
import { exportJson, parseProject } from '../../src/engine/io';
import { plantsFromCsv, plantsFromJson, plantsToCsv, SOILS } from '../../src/model/plants';
import { plantForm, type PlantForm } from '../../src/render3d/instances';
import { migrate, newProject, SEED_VERSION, seedPlants } from '../../src/store/projectStore';
import type { Plant, Project } from '../../src/model/types';

const NEW = SEED_PLANTS.filter((p) => MARKET_CODES.includes(p.code));
const MONTH = (m: number) => Number.isInteger(m) && m >= 1 && m <= 12;
const HEX = /^#[0-9a-f]{6}$/i;

describe('built-in plants: version 7 (market survey)', () => {
  it('AC1: 171 + 44 = 215 species, codes unique, two letters', () => {
    expect(MARKET_CODES).toHaveLength(44);
    expect(SEED_PLANTS).toHaveLength(215);
    expect(new Set(SEED_PLANTS.map((p) => p.code)).size).toBe(215);
    expect(NEW).toHaveLength(44);
    for (const c of MARKET_CODES) expect(c).toMatch(/^[A-Z]{2}$/);
  });

  it('AC2: every new species has every required field with valid values', () => {
    for (const p of NEW) {
      const at = p.code;
      for (const k of ['nameHu', 'nameEn', 'nameLat', 'bloomColor', 'foliageColor', 'pot', 'color', 'notes', 'dataSource'] as const) expect(p[k], `${at} ${k}`).toBeTruthy();
      expect(p.en?.bloomColor && p.en.foliageColor && p.en.notes, `${at} en`).toBeTruthy();
      expect(p.maxHeightCm, at).toBeGreaterThan(0);
      expect(p.spreadCm, at).toBeGreaterThan(0);
      expect(p.spacingCm, at).toBeGreaterThan(0);
      expect(p.sun.length, at).toBeGreaterThan(0);
      expect(
        p.sun.every((s) => ['sun', 'part', 'shade'].includes(s)),
        at,
      ).toBe(true);
      expect(['low', 'medium', 'high']).toContain(p.water);
      expect(p.soil?.length, at).toBeGreaterThan(0);
      expect(
        p.soil!.every((s) => SOILS.includes(s)),
        at,
      ).toBe(true);
      expect(['no', 'human', 'pet', 'both', 'unknown']).toContain(p.toxic);
      expect(typeof p.thorny).toBe('boolean');
      expect(['tolerant', 'sensitive', 'unknown']).toContain(p.juglone);
      expect(typeof p.winterInterest).toBe('boolean');
      expect(p.bloomMonths.every(MONTH), at).toBe(true);
      expect(p.seasonColors, at).toHaveLength(4);
      expect(
        p.seasonColors!.every((c) => HEX.test(c)),
        at,
      ).toBe(true);
      expect(p.color, at).toMatch(HEX);
      expect(p.unitPriceHuf, at).toBeGreaterThan(0);
      expect(p.priceSource).toBe('estimate');
      expect(p.priceDate).toBe(PRICE_DATE);
      expect(p.dataSource).toBe(MARKET_SOURCE);
      // Uncertain fields stay marked: toxicity always, the guide price, the sizes and the needs.
      for (const k of ['toxic', 'unitPriceHuf', 'sun', 'water', 'soil', 'maxHeightCm', 'spreadCm', 'pot'] as (keyof Plant)[]) expect(p.verify, `${at} ${k}`).toContain(k);
      if (p.juglone === 'unknown') expect(p.verify).toContain('juglone');
      if (p.native) expect(p.verify).toContain('native');
    }
  });

  it('AC2: fruit has its part, life cycle, harvest and planting months; trees are marked', () => {
    const fruit = NEW.filter((p) => p.category === 'fruit');
    expect(fruit.length).toBe(23); // package A (21) and the two citrus
    for (const p of fruit) {
      expect(p.edible, p.code).toBe('termés');
      expect(p.lifecycle, p.code).toBe('perennial');
      expect(p.harvestMonths?.length, p.code).toBeGreaterThan(0);
      expect(p.harvestMonths!.every(MONTH), p.code).toBe(true);
      expect(p.plantOutMonths?.every(MONTH), p.code).toBe(true);
      expect(p.verify).toContain('harvestMonths');
    }
    for (const c of ['CY', 'JG', 'OB', 'KJ', 'ML', 'SY', 'BI', 'GS', 'DK', 'NS', 'NK', 'TF', 'OL']) expect(SEED_PLANTS.find((p) => p.code === c)?.isTree, c).toBe(true);
    // Known toxic plants are flagged correctly (and still marked for checking).
    for (const c of ['NR', 'CZ']) expect(SEED_PLANTS.find((p) => p.code === c)?.toxic, c).toBe('both');
  });

  it('AC3: the new codes are added in seed version 7', () => {
    expect(SEED_VERSION).toBe(7);
    for (const c of MARKET_CODES) expect(SEED_SINCE[c], c).toBe(7);
    expect(newProject([]).plantDb).toHaveLength(215);
  });

  it('AC3: a version-6 project gets the new species; an edited species and a deleted one stay as they were', () => {
    const p = newProject(['house-strip']);
    const old: Project = {
      ...p,
      settings: { ...p.settings, seedVersion: 6 },
      plantDb: p.plantDb
        .filter((x) => !MARKET_CODES.includes(x.code) && x.code !== 'SE') // deleted SE before the update
        .map((x) => (x.code === 'LA' ? { ...x, notes: 'saját jegyzet', maxHeightCm: 55 } : x)),
    };
    const after = migrate(old);
    expect(after.settings.seedVersion).toBe(7);
    const codes = new Set(after.plantDb.map((x) => x.code));
    for (const c of MARKET_CODES) expect(codes.has(c), c).toBe(true);
    expect(codes.has('SE')).toBe(false);
    const la = after.plantDb.find((x) => x.code === 'LA')!;
    expect([la.notes, la.maxHeightCm]).toEqual(['saját jegyzet', 55]);
    expect(after.plantDb).toHaveLength(old.plantDb.length + 44);
    // Running the migration again adds nothing.
    expect(migrate(after).plantDb).toHaveLength(after.plantDb.length);
  });

  it('AC4: pollinators point to existing species; a missing one is an error', () => {
    const codes = new Set(SEED_PLANTS.map((p) => p.code));
    const missing = (db: Plant[]) => db.flatMap((p) => (p.pollinators ?? []).filter((c) => !codes.has(c)).map((c) => `${p.code}→${c}`));
    expect(missing(SEED_PLANTS)).toEqual([]);
    for (const c of ['CY', 'KV', 'HR', 'MZ', 'CV', 'GS', 'ML']) expect(SEED_PLANTS.find((p) => p.code === c)?.pollinators?.length, c).toBeGreaterThan(0);
    expect(missing([{ ...NEW[0], pollinators: ['QQ'] }])).toEqual([`${NEW[0].code}→QQ`]);
  });

  it('AC5: CSV and JSON round trips keep the new species, English names included', () => {
    const csv = plantsFromCsv(plantsToCsv(NEW));
    expect(csv.errors).toEqual([]);
    expect(csv.plants.map((p) => p.code)).toEqual(NEW.map((p) => p.code));
    for (const p of NEW) {
      const b = csv.plants.find((x) => x.code === p.code)!;
      expect([b.nameHu, b.nameEn, b.nameLat, b.maxHeightCm, b.spreadCm, b.toxic, b.harvestMonths ?? [], b.pollinators ?? []], p.code).toEqual([
        p.nameHu,
        p.nameEn,
        p.nameLat,
        p.maxHeightCm,
        p.spreadCm,
        p.toxic,
        p.harvestMonths ?? [],
        p.pollinators ?? [],
      ]);
    }
    const json = plantsFromJson(JSON.stringify(NEW));
    expect(json.errors).toEqual([]);
    expect(json.plants).toEqual(NEW);
    const proj = newProject(['house-strip']);
    expect(parseProject(exportJson(proj)).plantDb).toEqual(proj.plantDb);
    for (const p of seedPlants().filter((x) => MARKET_CODES.includes(x.code))) expect(p.nameEn, p.code).toBeTruthy();
  });

  it('AC7: the 3D view gives each new species a sensible existing form', () => {
    const expected: Record<string, PlantForm> = {
      VV: 'shrub', FG: 'shrub', CY: 'tree', JG: 'tree', GN: 'shrub', KV: 'shrub', OB: 'tree', KJ: 'tree', RF: 'shrub', KS: 'shrub', ML: 'tree',
      SY: 'tree', BI: 'tree', CV: 'shrub', GS: 'tree', HR: 'shrub', GO: 'shrub', MZ: 'shrub', DK: 'tree', NS: 'tree', NK: 'tree',
      CN: 'shrub', KQ: 'shrub', TF: 'tree', CR: 'shrub', OL: 'tree', NR: 'shrub', AV: 'shrub', CZ: 'shrub', LI: 'shrub', LR: 'shrub',
      PL: 'mound', TL: 'spike', KL: 'shrub', LL: 'spike', BM: 'grass', HY: 'spike', KR: 'mound', DH: 'shrub', GD: 'spike', AZ: 'mound',
      CG: 'grass', YU: 'spike', SG: 'shrub',
    }; // prettier-ignore
    expect(Object.keys(expected).sort()).toEqual([...MARKET_CODES].sort());
    for (const p of NEW) expect(plantForm(p), p.code).toBe(expected[p.code]);
  });

  it('AC9 (D1): frost-tender species say what to do in winter', () => {
    expect(FROST_TENDER).toHaveLength(12);
    for (const c of FROST_TENDER) {
      const p = SEED_PLANTS.find((x) => x.code === c)!;
      expect(p.notes.toLowerCase(), c).toMatch(/télre bevinni|télvédelem kell/);
      expect(p.en?.notes?.toLowerCase(), c).toMatch(/for the winter|winter protection/);
    }
  });

  it('D3: the walnut is a plant, and (since 0.12.0) it marks the juglone zone itself', () => {
    const jg = SEED_PLANTS.find((p) => p.code === 'JG')!;
    expect(jg.nameLat).toMatch(/^Juglans regia/);
    expect(jg.notes).toContain('maga jelöli ki a juglonzónát');
  });
});
