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
