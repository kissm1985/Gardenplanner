// 0.11.1: which plants on the plan have no drawing (shown as symbols on a concept plan).
import { describe, expect, it } from 'vitest';
import { SEED_PLANTS } from '../../src/data/plants.seed';
import { plantsWithoutPictogram } from '../../src/ui/pictograms';

const la = SEED_PLANTS.find((p) => p.code === 'LA')!;

describe('plants without a pictogram', () => {
  it('lists the placed species with neither their own drawing nor a chosen one, once each', () => {
    const own = { ...la, code: 'ZZ', nameHu: 'Saját' };
    const borrowed = { ...la, code: 'ZY', nameHu: 'Kölcsön', pictogram: 'LA' };
    const unused = { ...la, code: 'ZX', nameHu: 'Nincs a terven' };
    const items = [{ plantId: 'LA' }, { plantId: 'ZZ' }, { plantId: 'ZZ' }, { plantId: 'ZY' }];
    expect(plantsWithoutPictogram(items, [la, own, borrowed, unused]).map((p) => p.code)).toEqual(['ZZ']);
  });

  it('every built-in species has a drawing', () => {
    expect(
      plantsWithoutPictogram(
        SEED_PLANTS.map((p) => ({ plantId: p.code })),
        SEED_PLANTS,
      ),
    ).toEqual([]);
  });
});
