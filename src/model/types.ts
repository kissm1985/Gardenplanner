// Data model (SPEC §6). All coordinates are in cm, origin = top-left corner of the area,
// x along the width, y along the length. Derived values (counts, cost, warnings) are never stored.
import { labels } from '../i18n';
import type { GardenLocation } from './location';

export type Pt = [number, number];

export type Orientation = 'N' | 'NE' | 'E' | 'SE' | 'S' | 'SW' | 'W' | 'NW';
export type SunNeed = 'sun' | 'part' | 'shade';
export type WaterNeed = 'low' | 'medium' | 'high';
export type Toxicity = 'no' | 'human' | 'pet' | 'both' | 'unknown';
export type JugloneTolerance = 'tolerant' | 'sensitive' | 'unknown';
/** Soil the plant tolerates / the area has. */
export type Soil = 'sandy' | 'loam' | 'clay' | 'chalky' | 'acidic' | 'poor';
export type ItemStatus = 'needed' | 'ordered' | 'owned' | 'planted';

export interface Plant {
  code: string; // 2 letters, unique within the project
  nameHu: string;
  /** English common name (shown when the app is in English). */
  nameEn?: string;
  /** English bloom colour, foliage colour and notes (shown when the app is in English). */
  en?: { bloomColor?: string; foliageColor?: string; notes?: string };
  nameLat: string;
  maxHeightCm: number;
  spreadCm: number;
  spacingCm: number;
  sun: SunNeed[];
  water: WaterNeed;
  /** Soils it grows well in; empty / missing = not documented. */
  soil?: Soil[];
  toxic: Toxicity;
  thorny: boolean;
  juglone: JugloneTolerance;
  bloomMonths: number[]; // 1–12
  bloomColor: string;
  foliageColor: string;
  winterInterest: boolean;
  /** Colours per season [spring, summer, autumn, winter] for the season view. */
  seasonColors?: [string, string, string, string];
  pot: string;
  /** Guide price: a typical retail price ('shop') or an estimate; it varies from shop to shop. */
  unitPriceHuf: number;
  priceSource?: 'shop' | 'estimate';
  /** When the guide price was last checked (YYYY-MM). */
  priceDate?: string;
  /** Pro tier: the nursery's own current price, from its catalogue; it overrides the guide price. */
  nurseryPrice?: number;
  /** Pro tier: units the nursery has in stock (missing = not reported). */
  nurseryStock?: number;
  color: string;
  symbol?: 'circle' | 'square' | 'triangle' | 'diamond';
  isTree?: boolean;
  notes: string;
  /** Own photo: an image link or an uploaded (downscaled) data URL. Overrides the Wikipedia photo. */
  photoUrl?: string;
  /** Credit line for the own photo. */
  photoCredit?: string;
  /** Code of the built-in pictogram to use (own plants); built-in species use their own code. */
  pictogram?: string;
  /** Group beyond ornamentals: roses, fruit, vegetables, herbs (filter and schedule). */
  category?: 'rose' | 'fruit' | 'vegetable' | 'herb';
  /** Annual, biennial or perennial (vegetables and herbs). */
  lifecycle?: 'annual' | 'biennial' | 'perennial';
  /** The edible part, e.g. "termés", "levél" (missing = not grown for food). */
  edible?: string;
  /** Months of harvest (1–12). */
  harvestMonths?: number[];
  /** Months of sowing (direct or under cover). */
  sowMonths?: number[];
  /** Months of planting out (seedlings, pot-grown plants). */
  plantOutMonths?: number[];
  /** Native to Hungary. */
  native?: boolean;
  /** Good source of nectar or pollen for bees. */
  beeFriendly?: boolean;
  /** Codes of species or cultivars needed for pollination (fruit). */
  pollinators?: string[];
  /** Fingerprint of the built-in data this copy was made from; a copy whose data still matches it is untouched. */
  seedHash?: string;
  /** The built-in data changed since this (edited) copy was made: an update can be adopted. */
  seedUpdate?: boolean;
  /** Field names whose values still need checking ("ellenőrizendő"). */
  verify?: (keyof Plant)[];
  /** Where the data comes from (book, nursery catalogue, own observation…). */
  dataSource?: string;
  /** Date of the last check of this plant's data (YYYY-MM-DD). */
  checkedAt?: string;
}

export interface Constraints {
  maxHeightCm: number | null;
  noThorns: boolean;
  nonToxic: boolean;
  drip: boolean;
  mulchCover: boolean;
  maxTrees: number | null;
  /** Optional per-species limit, e.g. { LA: 12 }. */
  speciesLimits: Record<string, number>;
}

export type FixtureType =
  | 'walnut'
  | 'window'
  | 'tap'
  | 'manhole'
  | 'paving'
  | 'fence'
  | 'tree'
  | 'lawn'
  | 'wall'
  | 'gravel'
  | 'path'
  | 'pond'
  | 'well'
  | 'shed'
  | 'compost'
  | 'rainBarrel'
  | 'bench'
  | 'raisedBed'
  | 'mulch'
  // 0.12.0: ten surfaces and five objects more
  | 'deck'
  | 'steppingStones'
  | 'concrete'
  | 'driveway'
  | 'grassPaver'
  | 'turf'
  | 'sandpit'
  | 'meadow'
  | 'rockGarden'
  | 'rainGarden'
  | 'pergola'
  | 'tableSet'
  | 'firePit'
  | 'lamp'
  | 'birdBath'
  | 'other';

export interface Fixture {
  id: string;
  type: FixtureType;
  label?: string;
  x: number;
  y: number;
  w?: number;
  h?: number;
  radius?: number;
  /** Free shape (e.g. curved lawn strip); coordinates are absolute in the area. */
  polygon?: Pt[];
  /** Own colour (#rrggbb) on the plan, in exports and in 3D; missing = the type's default colour. */
  color?: string;
}

export type PlacedItem =
  | {
      kind: 'plant';
      id: string;
      plantId: string;
      x: number;
      y: number;
      status: ItemStatus;
      note?: string;
      /** This plant's own spread in cm (e.g. a bigger, older specimen); the species value otherwise. */
      spreadCm?: number;
    }
  | {
      kind: 'drift';
      id: string;
      plantId: string;
      polygon: Pt[];
      pattern: 'grid' | 'staggered';
      spacingCm: number;
      count: number;
      status: ItemStatus;
      note?: string;
    }
  | { kind: 'row'; id: string; plantId: string; path: Pt[]; spacingCm: number; count: number; status: ItemStatus; note?: string };

export interface Variant {
  id: string;
  name: string;
  items: PlacedItem[];
  notes: string;
  /** Warning ids the user accepted as deliberate exceptions. */
  muted?: string[];
  /** Parent variant or folder in the variant tree; missing = top level. */
  parentId?: string;
  /** Visualisations made for this variant (e.g. by ChatGPT), kept as downscaled JPEGs. */
  renders?: Render[];
}

export interface Render {
  id: string;
  /** data:image/jpeg URL. */
  dataUrl: string;
  /** ISO date-time. */
  addedAt: string;
  note?: string;
}

/** Where the visualisation is seen from: a point on the plan (cm) and the viewing direction (degrees, 0 = towards +x, 90 = towards +y). */
export interface Camera {
  x: number;
  y: number;
  dir: number;
}

/** A folder that only groups variants in the tree (no plants of its own). */
export interface VariantFolder {
  id: string;
  name: string;
  parentId?: string;
}

export interface Background {
  dataUrl: string;
  opacity: number;
  x: number;
  y: number;
  widthCm: number;
  /** Image height / width, to size it without decoding. */
  aspect: number;
}

/** What the area is used for; drives mulch advice and the idea generator. */
export type AreaKind = 'bed' | 'gravel' | 'shade' | 'border' | 'pots';

/** rect and ellipse fill the width × length box (an ellipse with equal sides is a circle); polygon is a free shape. */
export type AreaShape = { kind: 'rect' } | { kind: 'ellipse' } | { kind: 'polygon'; points: Pt[] };

export interface Area {
  id: string;
  name: string;
  widthCm: number;
  lengthCm: number;
  orientation: Orientation;
  sunUntil: string;
  /** Overrides the sun level derived from orientation + sunUntil. */
  sunLevel?: SunNeed;
  /** Soil of the area (optional; used by the soil rule and the idea generator). */
  soil?: Soil;
  kind?: AreaKind;
  notes: string;
  shape: AreaShape;
  constraints: Constraints;
  fixtures: Fixture[];
  variants: Variant[];
  variantFolders?: VariantFolder[];
  /** The variant the final list and print are made from. */
  chosenVariantId: string;
  /** The variant being edited on the plan (defaults to the chosen one). */
  activeVariantId?: string;
  background?: Background;
  /** Viewpoint for the visualisation brief. */
  camera?: Camera;
}

export interface Settings {
  reservePct: number;
  walnutRadiusCm: number;
  showMatureSize: boolean;
  /** Look up plant photos on Wikipedia. Off until the user turns it on: the look-up sends the IP address to Wikimedia. */
  wikiPhotos?: boolean;
  /** How tree crowns are drawn: an outline (default), see-through, or filled (as before 0.7). */
  canopy?: 'outline' | 'transparent' | 'filled';
  /** Version of the built-in plant list last merged into this project. */
  seedVersion?: number;
  /** How plants are drawn: coloured symbols with codes (default) or the concept plan's top-view pictograms. */
  planStyle?: 'symbol' | 'concept';
  /** Saved by versions before 0.12.0 (frost dates, brief); kept in the file but no longer used. */
  location?: GardenLocation;
}

/** Planting window and ticked checklist tasks; the task list itself is derived. */
export interface Schedule {
  start: string; // YYYY-MM-DD
  end: string; // YYYY-MM-DD
  done: string[];
}

export interface Project {
  schemaVersion: 1;
  id: string;
  name: string;
  areas: Area[];
  plantDb: Plant[];
  settings: Settings;
  schedule?: Schedule;
}

export const ORIENTATION_LABEL: Record<Orientation, string> = labels({
  N: ['észak', 'north'],
  NE: ['északkelet', 'north-east'],
  E: ['kelet', 'east'],
  SE: ['délkelet', 'south-east'],
  S: ['dél', 'south'],
  SW: ['délnyugat', 'south-west'],
  W: ['nyugat', 'west'],
  NW: ['északnyugat', 'north-west'],
});

export const DEFAULT_SETTINGS: Settings = { reservePct: 10, walnutRadiusCm: 1500, showMatureSize: true, seedVersion: 7 };

export const AREA_KIND_LABEL: Record<AreaKind, string> = labels({
  bed: ['évelőágyás', 'perennial bed'],
  gravel: ['kavicsos / kőkert', 'gravel / rock garden'],
  shade: ['árnyékágyás', 'shade bed'],
  border: ['szegély, alacsony sövény', 'edging, low hedge'],
  pots: ['dézsás terasz', 'patio with pots'],
});

export const DEFAULT_CONSTRAINTS: Constraints = {
  maxHeightCm: null,
  noThorns: false,
  nonToxic: false,
  drip: false,
  mulchCover: false,
  maxTrees: null,
  speciesLimits: {},
};
