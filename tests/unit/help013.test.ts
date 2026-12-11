// 0.13.0: search in the user guide.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { findMatches, fold, searchGuide } from '../../src/ui/helpSearch';
import { markdownToHtml } from '../../src/ui/markdown';

const hu = readFileSync('docs/UTMUTATO.md', 'utf8');
const en = readFileSync('docs/GUIDE.md', 'utf8');

describe('help search', () => {
  it('folds case and accents', () => {
    expect(fold('Gyökér ŐSZ')).toBe('gyoker osz');
    expect(findMatches('A Juglone-zóna és a DIÓFA', 'diofa')).toEqual([[20, 25]]);
    expect(findMatches('Lassó, lasso, LASSÓ', 'lassó')).toEqual([
      [0, 5],
      [7, 12],
      [14, 19],
    ]);
  });

  it('a phrase from the guide is found, with its chapter id as rendered', () => {
    const hits = searchGuide(hu, 'juglone-zóna');
    expect(hits.length).toBeGreaterThan(0);
    const html = markdownToHtml(hu);
    for (const h of hits) expect(html).toContain(`id="${h.id}"`);
    expect(hits.some((h) => /juglone/i.test(h.snippet))).toBe(true);
  });

  it('case and accents do not matter', () => {
    const a = searchGuide(hu, 'Mulcsajánlás').map((h) => h.id);
    expect(a.length).toBeGreaterThan(0);
    expect(searchGuide(hu, 'MULCSAJANLAS').map((h) => h.id)).toEqual(a);
  });

  it('no result for a word that is not in the guide; too short a query is not searched', () => {
    expect(searchGuide(hu, 'xylofonzenekar')).toEqual([]);
    expect(searchGuide(hu, 'a')).toEqual([]);
    expect(searchGuide(hu, '   ')).toEqual([]);
  });

  it('searches the guide of the language it is given', () => {
    expect(searchGuide(en, 'stepping stones').length).toBeGreaterThan(0);
    expect(searchGuide(hu, 'stepping stones')).toEqual([]);
    expect(searchGuide(hu, 'lépőkősor').length).toBeGreaterThan(0);
  });
});

describe('help search titles', () => {
  it('chapter titles keep their numbers', () => {
    expect(searchGuide(hu, 'területtípus').map((h) => h.title)).toContain('3. Területek');
  });
});
