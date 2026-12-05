// Own area templates (spec "Több követelmény" #4): an area saved as a template keeps its size, shape, facing, sun,
// soil, kind, notes, constraints and fixed elements, but no plants. Kept on this device (localStorage), shared by all
// projects; the built-in templates stay alongside them.
import { useSyncExternalStore } from 'react';
import { uid } from './ids';
import type { Area, AreaKind, AreaShape, Constraints, Fixture, Orientation, Soil, SunNeed } from './types';
import { t } from '../i18n';

export interface UserTemplate {
  id: string;
  name: string;
  createdAt: string;
  widthCm: number;
  lengthCm: number;
  orientation: Orientation;
  sunUntil: string;
  sunLevel?: SunNeed;
  soil?: Soil;
  kind?: AreaKind;
  notes: string;
  shape: AreaShape;
  constraints: Constraints;
  fixtures: Fixture[];
}

const KEY = 'kerttervezo.templates';
const listeners = new Set<() => void>();
const EMPTY: UserTemplate[] = [];

function read(): UserTemplate[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? '[]') as unknown;
    return Array.isArray(v)
      ? (v.filter((x) => x && typeof x === 'object' && typeof x.id === 'string' && typeof x.name === 'string' && x.widthCm > 0 && x.lengthCm > 0) as UserTemplate[])
      : EMPTY;
  } catch {
    return EMPTY;
  }
}

let current = read();

function write(list: UserTemplate[]) {
  current = list;
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    /* this session only */
  }
  listeners.forEach((f) => f());
}

export const getUserTemplates = () => current;

export function useUserTemplates(): UserTemplate[] {
  return useSyncExternalStore(
    (f) => {
      listeners.add(f);
      return () => listeners.delete(f);
    },
    getUserTemplates,
    getUserTemplates,
  );
}

/** Saves the area (without plants) as a new template; returns it. */
export function saveAreaAsTemplate(area: Area, name: string): UserTemplate {
  const tpl: UserTemplate = {
    id: uid('t'),
    name: name.trim() || area.name,
    createdAt: new Date().toISOString(),
    widthCm: area.widthCm,
    lengthCm: area.lengthCm,
    orientation: area.orientation,
    sunUntil: area.sunUntil,
    ...(area.sunLevel ? { sunLevel: area.sunLevel } : {}),
    ...(area.soil ? { soil: area.soil } : {}),
    ...(area.kind ? { kind: area.kind } : {}),
    notes: area.notes,
    shape: structuredClone(area.shape),
    constraints: structuredClone(area.constraints),
    fixtures: structuredClone(area.fixtures),
  };
  write([...current, tpl]);
  return tpl;
}

export function renameUserTemplate(id: string, name: string) {
  const n = name.trim();
  if (n) write(current.map((x) => (x.id === id ? { ...x, name: n } : x)));
}

export function deleteUserTemplate(id: string) {
  write(current.filter((x) => x.id !== id));
}

/** A new area from the template: new ids, an empty "Plan A". */
export function areaFromTemplate(tpl: UserTemplate): Area {
  const variantId = uid('v');
  return {
    id: uid('a'),
    name: tpl.name,
    widthCm: tpl.widthCm,
    lengthCm: tpl.lengthCm,
    orientation: tpl.orientation,
    sunUntil: tpl.sunUntil,
    ...(tpl.sunLevel ? { sunLevel: tpl.sunLevel } : {}),
    ...(tpl.soil ? { soil: tpl.soil } : {}),
    ...(tpl.kind ? { kind: tpl.kind } : {}),
    notes: tpl.notes,
    shape: structuredClone(tpl.shape),
    constraints: structuredClone(tpl.constraints),
    fixtures: tpl.fixtures.map((f) => ({ ...structuredClone(f), id: uid('f') })),
    variants: [{ id: variantId, name: t('A terv', 'Plan A'), items: [], notes: '' }],
    chosenVariantId: variantId,
  };
}

/** Test hook: re-read storage (e.g. after a test replaced localStorage). */
export const reloadUserTemplates = () => {
  current = read();
  listeners.forEach((f) => f());
};
