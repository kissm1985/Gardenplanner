// Where juglone comes from: a walnut element (saved plans, templates) or, since 0.12.0, a walnut planted on the plan.
import type { Area, PlacedItem, Plant } from '../model/types';

type Pt = [number, number];

/** A walnut species (Juglans), built-in or own. */
export const isWalnutPlant = (p: Plant | undefined): boolean => !!p && /^Juglans\b/i.test(p.nameLat.trim());

/** Centres of the juglone zones in an area: walnut elements and planted walnuts. */
export function walnutCentres(area: Area, items: PlacedItem[], plantByCode: (code: string) => Plant | undefined): Pt[] {
  const out: Pt[] = area.fixtures.filter((f) => f.type === 'walnut').map((f) => [f.x, f.y]);
  for (const it of items) if (it.kind === 'plant' && isWalnutPlant(plantByCode(it.plantId))) out.push([it.x, it.y]);
  return out;
}
