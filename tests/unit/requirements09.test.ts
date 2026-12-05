// Spec "Több követelmény és módosítási igény" (0.9.0): own templates, element colours, surface/object groups,
// concept view for new projects, legacy element names.
import 'fake-indexeddb/auto';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as THREE from 'three';
import { validateProject } from '../../src/engine/validate';
import { FIXTURE_DEFAULT_COLOR, FIXTURE_LABEL_PAIRS, OBJECT_TYPES, SURFACE_TYPES, groupOf } from '../../src/model/fixtures';
import type { FixtureType } from '../../src/model/types';
import { areaFromTemplate, deleteUserTemplate, getUserTemplates, reloadUserTemplates, renameUserTemplate, saveAreaAsTemplate } from '../../src/model/userTemplates';
import { newProject } from '../../src/store/projectModel';
import { useProject } from '../../src/store/projectStore';
import { localName } from '../../src/i18n/names';
import { FEATURE_TIER } from '../../src/model/tier';
import { buildScene } from '../../src/render3d/scene';

const st = () => useProject.getState();

function fakeStorage() {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, String(v)), removeItem: (k: string) => void m.delete(k) };
}

describe('own templates', () => {
  afterEach(() => vi.unstubAllGlobals());
  beforeEach(() => {
    vi.stubGlobal('localStorage', fakeStorage());
    reloadUserTemplates();
    useProject.setState({ project: null, currentAreaId: null, past: [], future: [] });
    st().createProject(['lawn-garden']);
    st().placePlant('NE', 60, 100);
  });

  it('keeps size, shape and elements but no plants; a new area gets new ids', () => {
    const area = st().project!.areas[0];
    const tpl = saveAreaAsTemplate(area, '  Saját udvar ');
    expect(tpl.name).toBe('Saját udvar');
    expect(tpl).not.toHaveProperty('variants');
    expect(getUserTemplates()).toHaveLength(1);
    expect(JSON.parse(localStorage.getItem('kerttervezo.templates')!)).toHaveLength(1);

    const a = areaFromTemplate(tpl);
    expect([a.widthCm, a.lengthCm, a.orientation]).toEqual([area.widthCm, area.lengthCm, area.orientation]);
    expect(a.fixtures).toHaveLength(area.fixtures.length);
    expect(a.id).not.toBe(area.id);
    a.fixtures.forEach((f, i) => expect(f.id).not.toBe(area.fixtures[i].id));
    expect(a.variants).toHaveLength(1);
    expect(a.variants[0].items).toHaveLength(0);
    expect(a.chosenVariantId).toBe(a.variants[0].id);

    const id = st().addAreaWithPlants(a, []);
    expect(st().project!.areas).toHaveLength(2);
    expect(() => validateProject(st().project)).not.toThrow();
    expect(st().project!.areas.find((x) => x.id === id)!.name).toBe('Saját udvar');
  });

  it('renames and deletes; an empty name is ignored; damaged storage reads as empty', () => {
    const tpl = saveAreaAsTemplate(st().project!.areas[0], 'Egy');
    renameUserTemplate(tpl.id, '  ');
    expect(getUserTemplates()[0].name).toBe('Egy');
    renameUserTemplate(tpl.id, 'Kettő');
    expect(getUserTemplates()[0].name).toBe('Kettő');
    deleteUserTemplate(tpl.id);
    expect(getUserTemplates()).toEqual([]);
    localStorage.setItem('kerttervezo.templates', '{broken');
    reloadUserTemplates();
    expect(getUserTemplates()).toEqual([]);
  });
});

describe('element colours', () => {
  beforeEach(() => {
    useProject.setState({ project: null, currentAreaId: null, past: [], future: [] });
    st().createProject(['lawn-garden']);
  });

  it('every type has a default colour; an own colour is saved and validated', () => {
    for (const ty of Object.keys(FIXTURE_LABEL_PAIRS) as FixtureType[]) expect(FIXTURE_DEFAULT_COLOR[ty]).toMatch(/^#[0-9a-f]{6}$/);
    const f = st().project!.areas[0].fixtures[0];
    st().updateFixture(f.id, { color: '#123abc' });
    expect(st().project!.areas[0].fixtures[0].color).toBe('#123abc');
    expect(() => validateProject(JSON.parse(JSON.stringify(st().project)))).not.toThrow();
    const bad = JSON.parse(JSON.stringify(st().project));
    bad.areas[0].fixtures[0].color = 'red';
    expect(() => validateProject(bad)).toThrow();
  });

  it('the 3D scene uses the own colour', () => {
    const id = st().addFixture({ type: 'shed', label: 'Tároló', x: 10, y: 10, w: 100, h: 80, color: '#ff0000' })!;
    const area = st().project!.areas[0];
    const scene = buildScene(area, []).scene;
    const mesh = scene.getObjectByName(`fx-${id}`) as THREE.Mesh;
    expect((mesh.material as THREE.MeshLambertMaterial).color.getHexString()).toBe('ff0000');
  });
});

describe('surfaces and objects', () => {
  it('split every element type into exactly one group; mulch is a surface', () => {
    const all = Object.keys(FIXTURE_LABEL_PAIRS);
    expect([...SURFACE_TYPES, ...OBJECT_TYPES].sort()).toEqual([...all].sort());
    expect(SURFACE_TYPES.filter((x) => OBJECT_TYPES.includes(x))).toEqual([]);
    expect(groupOf('mulch')).toBe('surfaces');
    expect(groupOf('lawn')).toBe('surfaces');
    expect(groupOf('wall')).toBe('objects');
  });

  it('earlier default labels still follow the language', () => {
    expect(localName('Burkolat', 'en')).toBe('Paving');
    expect(localName('Ösvény', 'en')).toBe('Path');
    expect(localName('Paving', 'hu')).toBe('Térkő, burkolat');
  });
});

describe('concept view', () => {
  it('is the default for new projects and in every tier', () => {
    expect(newProject([]).settings.planStyle).toBe('concept');
    expect(FEATURE_TIER.concept).toBe('alap');
  });
});
