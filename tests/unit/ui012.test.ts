// 0.12.0: labels that name their value, in both languages.
import { afterEach, describe, expect, it } from 'vitest';
import { facingLabel, sunLabel } from '../../src/engine/areaMeta';
import { setLang } from '../../src/i18n';
import { newProject } from '../../src/store/projectStore';
import type { Area } from '../../src/model/types';

const base = (): Area => newProject(['house-strip']).areas[0];

describe('area labels (D5)', () => {
  afterEach(() => setLang('hu'));

  it('facing and sun name their value', () => {
    const a = { ...base(), orientation: 'S' as const, sunUntil: '', sunLevel: undefined, kind: undefined };
    expect(facingLabel(a)).toBe('Fekvés: dél');
    expect(sunLabel(a)).toBe('Napsütés: egész nap');
    expect(sunLabel({ ...a, orientation: 'E' })).toBe('Napsütés: félárnyék');
    expect(sunLabel({ ...a, sunUntil: ' 13:00-ig ' })).toBe('Napsütés: 13:00-ig');
    expect(sunLabel({ ...a, sunLevel: 'shade' })).toBe('Napsütés: árnyék');
  });

  it('English', () => {
    setLang('en');
    const a = { ...base(), orientation: 'NW' as const, sunUntil: '', sunLevel: undefined, kind: undefined };
    expect(facingLabel(a)).toBe('Facing: north-west');
    expect(sunLabel({ ...a, sunLevel: 'sun' })).toBe('Sun: full sun');
  });
});

// ---------- M3: surfaces and objects (D1–D4) ----------
import { FIXTURE_DEFAULT_COLOR, FIXTURE_LABEL_PAIRS, KEEP_CLEAR, OBJECT_TYPES, offeredTypes, RETIRED_TYPES, SURFACE_TYPES } from '../../src/model/fixtures';
import { evaluate } from '../../src/engine/rules';
import { careCalendar } from '../../src/engine/care';
import { selectCurrentArea, selectItems, useProject } from '../../src/store/projectStore';
import { parseProject, exportJson } from '../../src/engine/io';

const NEW_SURFACES = ['deck', 'steppingStones', 'concrete', 'driveway', 'grassPaver', 'turf', 'sandpit', 'meadow', 'rockGarden', 'rainGarden'];
const NEW_OBJECTS = ['pergola', 'tableSet', 'firePit', 'lamp', 'birdBath'];
const RETIRED = ['wall', 'window', 'walnut', 'tree'];

describe('element catalogue (D1, D3, D4)', () => {
  it('ten more surfaces; objects lose four and gain five', () => {
    expect(offeredTypes('surfaces')).toEqual(['lawn', 'paving', 'path', 'gravel', 'mulch', ...NEW_SURFACES]);
    expect(offeredTypes('surfaces')).toHaveLength(5 + 10);
    const objects = offeredTypes('objects');
    expect(objects).toHaveLength(15 - 4 + 5);
    for (const x of NEW_OBJECTS) expect(objects).toContain(x);
    for (const x of RETIRED) expect(objects, x).not.toContain(x);
    expect([...RETIRED_TYPES].sort()).toEqual([...RETIRED].sort());
  });

  it('every type has both names and a colour; old types stay known for saved plans', () => {
    for (const x of [...SURFACE_TYPES, ...OBJECT_TYPES]) {
      const [hu, en] = FIXTURE_LABEL_PAIRS[x];
      expect(hu && en, x).toBeTruthy();
      expect(FIXTURE_DEFAULT_COLOR[x], x).toMatch(/^#[0-9a-f]{6}$/);
    }
    for (const x of RETIRED) expect(OBJECT_TYPES).toContain(x);
    // Hard surfaces keep plants off; the meadow, rock garden, rain garden and pergola can be planted.
    for (const x of ['deck', 'driveway', 'sandpit', 'firePit']) expect(KEEP_CLEAR.has(x as never), x).toBe(true);
    for (const x of ['meadow', 'rockGarden', 'rainGarden', 'pergola']) expect(KEEP_CLEAR.has(x as never), x).toBe(false);
  });

  it('a saved plan with a wall, window, tree and walnut still opens unchanged', () => {
    useProject.setState({ project: null, currentAreaId: null, past: [], future: [] });
    useProject.getState().createProject(['house-strip']);
    const p = useProject.getState().project!;
    const a = p.areas[0];
    const fixtures = [
      ...a.fixtures,
      { id: 'w1', type: 'window' as const, label: 'Ablak', x: 0, y: 100, w: 120, h: 20 },
      { id: 't1', type: 'tree' as const, label: 'Fa', x: 60, y: 300, radius: 150 },
    ];
    const old = { ...p, areas: [{ ...a, fixtures }] };
    const back = parseProject(exportJson(old));
    expect(back.areas[0].fixtures.map((f) => f.type)).toEqual(fixtures.map((f) => f.type));
  });
});

describe('juglone from a planted walnut (D2)', () => {
  const st = () => useProject.getState();
  const run = () => evaluate(selectCurrentArea(st())!, selectItems(st()), st().project!.plantDb, st().project!.settings);
  it('a walnut plant marks the zone: a sensitive species near it is an error, far away it is fine', () => {
    useProject.setState({ project: null, currentAreaId: null, past: [], future: [] });
    st().createProject(['house-strip']);
    const a = selectCurrentArea(st())!;
    // The template's own walnut element is removed, so only the planted one counts.
    st().updateArea(a.id, { fixtures: a.fixtures.filter((f) => f.type !== 'walnut') });
    const la = st().project!.plantDb.find((p) => p.code === 'LA')!;
    st().updatePlant('LA', { ...la, juglone: 'sensitive' });
    st().placePlant('LA', 60, 1100);
    expect(run().find((w) => w.rule === 'juglone')).toBeUndefined();
    st().placePlant('JG', 60, 900);
    expect(run().find((w) => w.rule === 'juglone')?.severity).toBe('error');
    st().updateSettings({ walnutRadiusCm: 100 });
    expect(run().find((w) => w.rule === 'juglone')).toBeUndefined();
    // The walnut care task (collect the leaves) appears too.
    expect(
      careCalendar(st().project!)
        .flat()
        .some((x) => /dió/i.test(x.text) && /lev/i.test(x.text)),
    ).toBe(true);
  });
});
