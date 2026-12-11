// Sorting the plant list table by a column (0.12.0): ascending or descending, names in Hungarian order.
import type { BomRow } from './bom';
import { STATUSES } from './bom';
import { plantName, plantPrice } from '../model/plants';
import { getLang } from '../i18n';

export type SortKey = 'name' | `area:${string}` | 'planted' | 'order' | 'pot' | 'max' | 'spacing' | 'water' | 'juglone' | 'price' | 'subtotal' | 'status';
export type SortDir = 'asc' | 'desc';
export interface Sort {
  key: SortKey;
  dir: SortDir;
}

const WATER = { low: 0, medium: 1, high: 2 } as const;
const JUGLONE = { tolerant: 0, unknown: 1, sensitive: 2 } as const;
/** The status most of a species' plants have (ties: the earlier one in the workflow). */
const mainStatus = (r: BomRow) => STATUSES.reduce((best, s, i) => (r.byStatus[s] > r.byStatus[STATUSES[best]] ? i : best), 0);

function value(r: BomRow, key: SortKey): number | string {
  if (key.startsWith('area:')) return r.byArea[key.slice(5)] ?? 0;
  switch (key) {
    case 'name':
      return plantName(r.plant);
    case 'planted':
      return r.planted;
    case 'order':
      return r.order;
    case 'pot':
      return r.plant.pot;
    case 'max':
      return r.plant.maxHeightCm;
    case 'spacing':
      return r.plant.spacingCm;
    case 'water':
      return WATER[r.plant.water];
    case 'juglone':
      return JUGLONE[r.plant.juglone];
    case 'price':
      return plantPrice(r.plant) ?? 0;
    case 'subtotal':
      return r.subtotal;
    case 'status':
      return mainStatus(r);
  }
  return 0;
}

/** A sorted copy; equal values keep the list's own order (by name). */
export function sortRows(rows: BomRow[], sort: Sort | null): BomRow[] {
  if (!sort) return rows;
  const collator = new Intl.Collator(getLang() === 'hu' ? 'hu' : 'en', { numeric: true, sensitivity: 'base' });
  const k = sort.dir === 'asc' ? 1 : -1;
  return rows
    .map((r, i) => ({ r, i, v: value(r, sort.key) }))
    .sort((a, b) => (typeof a.v === 'string' || typeof b.v === 'string' ? collator.compare(String(a.v), String(b.v)) : a.v - b.v) * k || a.i - b.i)
    .map((x) => x.r);
}

/** Next state when a column header is pressed: ascending, then descending. */
export const nextSort = (cur: Sort | null, key: SortKey): Sort => (cur?.key === key && cur.dir === 'asc' ? { key, dir: 'desc' } : { key, dir: 'asc' });
