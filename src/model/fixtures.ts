// Fixed (non-plant) elements: labels and default sizes for new ones.
import type { Fixture, FixtureType } from './types';
import { labels } from '../i18n';

/** Default element names in both languages (also used to translate stored default labels). */
export const FIXTURE_LABEL_PAIRS: Record<FixtureType, [hu: string, en: string]> = {
  walnut: ['Diófa', 'Walnut'],
  tree: ['Fa', 'Tree'],
  window: ['Ablak', 'Window'],
  tap: ['Csap', 'Tap'],
  manhole: ['Akna', 'Manhole'],
  paving: ['Térkő, burkolat', 'Paving'],
  fence: ['Kerítés', 'Fence'],
  lawn: ['Gyep', 'Lawn'],
  wall: ['Fal', 'Wall'],
  gravel: ['Kavicságy', 'Gravel bed'],
  path: ['Járda, ösvény', 'Path'],
  pond: ['Kerti tó', 'Pond'],
  well: ['Kút', 'Well'],
  shed: ['Tároló', 'Shed'],
  compost: ['Komposztáló', 'Compost bin'],
  rainBarrel: ['Esővízgyűjtő', 'Rain barrel'],
  bench: ['Pad', 'Bench'],
  raisedBed: ['Magaságyás', 'Raised bed'],
  mulch: ['Mulcs', 'Mulch'],
  deck: ['Fa terasz', 'Timber deck'],
  steppingStones: ['Lépőkősor', 'Stepping stones'],
  concrete: ['Betonfelület', 'Concrete'],
  driveway: ['Kocsibeálló', 'Driveway'],
  grassPaver: ['Gyeprács', 'Grass paver'],
  turf: ['Műfű', 'Artificial turf'],
  sandpit: ['Homokozó', 'Sandpit'],
  meadow: ['Virágos rét', 'Wildflower meadow'],
  rockGarden: ['Sziklakert', 'Rock garden'],
  rainGarden: ['Esőkert', 'Rain garden'],
  pergola: ['Pergola', 'Pergola'],
  tableSet: ['Kerti asztal székekkel', 'Table and chairs'],
  firePit: ['Tűzrakóhely, grill', 'Fire pit, grill'],
  lamp: ['Kerti lámpa', 'Garden light'],
  birdBath: ['Madáritató', 'Bird bath'],
  other: ['Egyéb', 'Other'],
};

export const FIXTURE_LABEL: Record<FixtureType, string> = labels(FIXTURE_LABEL_PAIRS);
/** Earlier default labels, still translated when found in saved plans. */
export const LEGACY_FIXTURE_LABEL_PAIRS: [hu: string, en: string][] = [
  ['Burkolat', 'Paving'],
  ['Ösvény', 'Path'],
];

/** The two element groups (spec #8): surfaces are flat covers, objects are things standing on the plot. */
export type FixtureGroup = 'surfaces' | 'objects';
export const SURFACE_TYPES: FixtureType[] = [
  'lawn',
  'paving',
  'path',
  'gravel',
  'mulch',
  'deck',
  'steppingStones',
  'concrete',
  'driveway',
  'grassPaver',
  'turf',
  'sandpit',
  'meadow',
  'rockGarden',
  'rainGarden',
];
export const OBJECT_TYPES: FixtureType[] = [
  'wall',
  'fence',
  'window',
  'tap',
  'manhole',
  'well',
  'pond',
  'shed',
  'compost',
  'rainBarrel',
  'raisedBed',
  'tree',
  'walnut',
  'bench',
  'pergola',
  'tableSet',
  'firePit',
  'lamp',
  'birdBath',
  'other',
];
/**
 * No longer offered for new elements (0.12.0). Saved plans, templates and examples keep theirs: they are still
 * drawn, edited and checked by the rules (the walnut's juglone zone, the window's height limit).
 */
export const RETIRED_TYPES = new Set<FixtureType>(['wall', 'window', 'walnut', 'tree']);
/** What the toolbars and the type picker offer for new elements. */
export const offeredTypes = (group: FixtureGroup): FixtureType[] => (group === 'surfaces' ? SURFACE_TYPES : OBJECT_TYPES).filter((t) => !RETIRED_TYPES.has(t));
export const groupOf = (type: FixtureType): FixtureGroup => (SURFACE_TYPES.includes(type) ? 'surfaces' : 'objects');

/** Round (drawn as an ellipse in their box). */
export const ROUND = new Set<FixtureType>(['pond', 'well', 'rainBarrel', 'firePit', 'lamp', 'birdBath']);
/** No plants on these: the rules warn, the idea generator and zone fill leave them free. Gravel and raised beds can be planted. */
export const KEEP_CLEAR = new Set<FixtureType>([
  'tap',
  'manhole',
  'paving',
  'path',
  'pond',
  'well',
  'shed',
  'compost',
  'rainBarrel',
  'bench',
  // 0.12.0: hard or play surfaces and furniture; the meadow, rock garden, rain garden and pergola can be planted.
  'deck',
  'steppingStones',
  'concrete',
  'driveway',
  'grassPaver',
  'turf',
  'sandpit',
  'tableSet',
  'firePit',
  'lamp',
  'birdBath',
]);
/** Long or large elements: they only move once selected, so dragging the plan does not shift them by accident. */
export const MOVE_WHEN_SELECTED = new Set<FixtureType>([
  'wall',
  'fence',
  'paving',
  'lawn',
  'gravel',
  'path',
  'pond',
  'shed',
  'raisedBed',
  'mulch',
  'deck',
  'steppingStones',
  'concrete',
  'driveway',
  'grassPaver',
  'turf',
  'sandpit',
  'meadow',
  'rockGarden',
  'rainGarden',
  'pergola',
]);

/** Strip-like elements drawn by dragging on the plan; thickness for the walls/fences. */
export const STRIP_THICKNESS: Partial<Record<FixtureType, number>> = { wall: 16, fence: 6, path: 80, steppingStones: 50 };
export const DRAG_DRAWN = new Set<FixtureType>([
  'paving',
  'wall',
  'fence',
  'gravel',
  'path',
  'pond',
  'shed',
  'raisedBed',
  'mulch',
  'deck',
  'steppingStones',
  'concrete',
  'driveway',
  'grassPaver',
  'turf',
  'sandpit',
  'meadow',
  'rockGarden',
  'rainGarden',
  'pergola',
  'tableSet',
]);

/** Default box (w × h, cm) of the box-shaped elements, placed centred on a tap. */
const BOX: Partial<Record<FixtureType, [number, number]>> = {
  window: [120, 20],
  paving: [100, 100],
  fence: [6, 200],
  wall: [16, 200],
  gravel: [150, 100],
  path: [80, 300],
  pond: [200, 140],
  well: [100, 100],
  shed: [200, 150],
  compost: [100, 100],
  rainBarrel: [60, 60],
  bench: [150, 50],
  raisedBed: [120, 240],
  mulch: [150, 100],
  deck: [300, 200],
  steppingStones: [50, 300],
  concrete: [200, 200],
  driveway: [300, 500],
  grassPaver: [250, 500],
  turf: [200, 200],
  sandpit: [150, 150],
  meadow: [300, 200],
  rockGarden: [200, 150],
  rainGarden: [200, 150],
  pergola: [300, 300],
  tableSet: [180, 180],
  firePit: [100, 100],
  lamp: [30, 30],
  birdBath: [50, 50],
};

/** Defaults for a new fixture, centred on (x, y). */
export function newFixture(type: FixtureType, x: number, y: number): Omit<Fixture, 'id'> {
  const label = FIXTURE_LABEL[type];
  if (type === 'walnut') return { type, label, x, y, radius: 450 };
  if (type === 'tree') return { type, label, x, y, radius: 150 };
  const [w, h] = BOX[type] ?? [40, 40];
  return { type, label, x: x - w / 2, y: y - h / 2, w, h };
}

/** Change an element's type, keeping its place; size fields are converted between box and circle. */
export function retype(f: Fixture, type: FixtureType): Partial<Fixture> {
  const label = !f.label || f.label === FIXTURE_LABEL[f.type] ? FIXTURE_LABEL[type] : f.label;
  const toCircle = type === 'walnut' || type === 'tree';
  if (toCircle && f.radius == null) {
    const r = Math.round(Math.max(f.w ?? 0, f.h ?? 0) / 2) || (type === 'walnut' ? 450 : 150);
    return { type, label, x: f.x + (f.w ?? 0) / 2, y: f.y + (f.h ?? 0) / 2, radius: r, w: undefined, h: undefined };
  }
  if (!toCircle && f.radius != null) {
    const [w, h] = BOX[type] ?? [40, 40];
    return { type, label, x: f.x - w / 2, y: f.y - h / 2, w, h, radius: undefined };
  }
  return { type, label };
}

/** Element dragged from a to b: paving is the rectangle a–b; a wall/fence runs along the longer axis. */
export function dragFixture(type: FixtureType, a: [number, number], b: [number, number]): Omit<Fixture, 'id'> {
  const label = FIXTURE_LABEL[type];
  const [x0, x1] = [Math.min(a[0], b[0]), Math.max(a[0], b[0])].map(Math.round);
  const [y0, y1] = [Math.min(a[1], b[1]), Math.max(a[1], b[1])].map(Math.round);
  const t = STRIP_THICKNESS[type];
  if (t == null) return { type, label, x: x0, y: y0, w: Math.max(10, x1 - x0), h: Math.max(10, y1 - y0) };
  if (x1 - x0 >= y1 - y0) return { type, label, x: x0, y: Math.round(a[1] - t / 2), w: Math.max(t, x1 - x0), h: t };
  return { type, label, x: Math.round(a[0] - t / 2), y: y0, w: t, h: Math.max(t, y1 - y0) };
}

/** The light-theme default colour of each element type (the colour picker starts from it; matches app.css). */
export const FIXTURE_DEFAULT_COLOR: Record<FixtureType, string> = {
  walnut: '#c9d6c4',
  tree: '#c9d6c4',
  window: '#ffffff',
  tap: '#ffffff',
  manhole: '#ffffff',
  paving: '#ecebdf',
  fence: '#4a524d',
  lawn: '#a3bf84',
  wall: '#4a524d',
  gravel: '#d8d1c2',
  path: '#cfc4b1',
  pond: '#a9cfe0',
  well: '#c4bdb1',
  shed: '#a58a6a',
  compost: '#7c5f43',
  rainBarrel: '#7ea9bf',
  bench: '#c39a6b',
  raisedBed: '#7b5b3d',
  mulch: '#6b4f3a',
  deck: '#b08a5c',
  steppingStones: '#bdb6a8',
  concrete: '#cfccc5',
  driveway: '#aaa59b',
  grassPaver: '#b9c89c',
  turf: '#6fae4f',
  sandpit: '#ead9a6',
  meadow: '#c9d99c',
  rockGarden: '#c2baab',
  rainGarden: '#9cbfae',
  pergola: '#9a7b55',
  tableSet: '#b58a5a',
  firePit: '#8a6d5a',
  lamp: '#e8d27a',
  birdBath: '#a9cfe0',
  other: '#ffffff',
};
