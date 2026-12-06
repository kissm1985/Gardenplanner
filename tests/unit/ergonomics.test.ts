// Usability fixes (0.9.3): readable plant codes and an Undo note after deleting.
import 'fake-indexeddb/auto';
import { beforeEach, describe, expect, it } from 'vitest';
import { SEED_PLANTS } from '../../src/data/plants.seed';
import { contrast, textOn } from '../../src/model/plants';
import { useProject } from '../../src/store/projectStore';
import { useUi } from '../../src/store/uiStore';
import { deleteWithUndo, redoWithNote, undoWithNote } from '../../src/ui/deleteWithUndo';

describe('plant code colour', () => {
  it('reaches WCAG 4.5:1 on every built-in plant colour and on mid tones', () => {
    for (const p of SEED_PLANTS) expect(contrast(p.color, textOn(p.color)), `${p.code} ${p.color}`).toBeGreaterThanOrEqual(4.5);
    for (const c of ['#6fa84a', '#808080', '#3d7ccf', '#e05a9a', '#ffffff', '#000000']) expect(contrast(c, textOn(c))).toBeGreaterThanOrEqual(4.5);
  });

  it('keeps white on dark and the dark text on light colours', () => {
    expect(textOn('#244b3c')).toBe('#ffffff');
    expect(textOn('#f7f4ec')).toBe('#1b241d');
    expect(textOn('nonsense')).toBe('#1b241d');
  });
});

describe('delete with undo', () => {
  beforeEach(() => {
    useProject.setState({ project: null, currentAreaId: null, past: [], future: [] });
    useUi.setState({ undoNote: null, selected: [] });
    useProject.getState().createProject(['lawn-garden']);
  });

  it('deletes, leaves a note, and Undo brings the plants back', () => {
    const st = useProject.getState;
    st().placePlant('NE', 60, 100);
    st().placePlant('NE', 160, 100);
    const ids = st().project!.areas[0].variants[0].items.map((i) => i.id);
    deleteWithUndo(ids);
    expect(st().project!.areas[0].variants[0].items).toHaveLength(0);
    expect(useUi.getState().undoNote).toEqual({ text: '2 elem törölve', action: 'undo' });
    undoWithNote();
    expect(st().project!.areas[0].variants[0].items).toHaveLength(2);
    expect(useUi.getState().undoNote).toEqual({ text: 'Visszavonva', action: 'redo' });
    redoWithNote();
    expect(st().project!.areas[0].variants[0].items).toHaveLength(0);
    expect(useUi.getState().undoNote).toEqual({ text: 'Újra elvégezve', action: 'undo' });
  });

  it('undo and redo with nothing to do leave no note', () => {
    useProject.setState({ past: [], future: [] });
    undoWithNote();
    redoWithNote();
    expect(useUi.getState().undoNote).toBeNull();
  });

  it('does nothing for an empty selection', () => {
    deleteWithUndo([]);
    expect(useUi.getState().undoNote).toBeNull();
  });
});

describe('palette card sizes (0.9.5)', () => {
  it('cm for small plants, metres for trees, always short', async () => {
    const { paletteSize } = await import('../../src/ui/PlantPalette');
    expect(paletteSize(60, 40)).toBe('↕60 ↔40 cm');
    expect(paletteSize(1500, 800)).toMatch(/^↕15 ↔8 m$/);
    expect(paletteSize(120, 50)).toMatch(/^↕1[,.]2 ↔0[,.]5 m$/);
    expect(paletteSize(2000, 1200).length).toBeLessThanOrEqual(12);
  });
});
