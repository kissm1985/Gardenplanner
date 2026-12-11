// Search in the bundled user guide (0.13.0): case- and accent-insensitive, works offline (the guide is in the bundle).
import { slug } from './markdown';

const MARKS = /[̀-ͯ]/g;

/** Lower case without accents: "Gyökér" → "gyoker". */
export const fold = (s: string) => s.normalize('NFD').replace(MARKS, '').toLowerCase();

/** Shortest query that is searched (one letter would match almost everything). */
export const MIN_QUERY = 2;

/** Where `query` occurs in `text`, as [start, end) offsets of the original text. */
export function findMatches(text: string, query: string): [number, number][] {
  const q = fold(query.trim());
  if (q.length < MIN_QUERY) return [];
  // Fold character by character, remembering where each folded character came from.
  let f = '';
  const at: number[] = [];
  for (let i = 0; i < text.length; i++) {
    for (const ch of fold(text[i])) {
      f += ch;
      at.push(i);
    }
  }
  const out: [number, number][] = [];
  for (let p = f.indexOf(q); p >= 0; p = f.indexOf(q, p + q.length)) out.push([at[p], at[p + q.length - 1] + 1]);
  return out;
}

export interface HelpHit {
  /** Heading id in the rendered guide (same as markdownToHtml gives it). */
  id: string;
  title: string;
  snippet: string;
  count: number;
}

/** Markdown and our own tags → readable text. */
const plain = (s: string) =>
  s
    .replace(/<[^>]+>/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*`]/g, '')
    .replace(/\|/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
/** A body line: also without its list marker ("- ", "1. "). Headings keep their numbers. */
const plainLine = (s: string) => plain(s.replace(/^\s*(?:[-+]|\d+\.)\s+/, ''));

/** The guide's sections (by heading) that contain `query`, in guide order, with a short snippet around the first hit. */
export function searchGuide(md: string, query: string): HelpHit[] {
  if (fold(query.trim()).length < MIN_QUERY) return [];
  const sections: { id: string; title: string; lines: string[] }[] = [];
  let inCode = false;
  for (const line of md.replace(/\r/g, '').split('\n')) {
    if (line.startsWith('```')) inCode = !inCode;
    const h = !inCode && line.match(/^(#{1,4})\s+(.*)$/);
    if (h) sections.push({ id: slug(h[2]), title: plain(h[2]), lines: [] });
    else if (sections.length && !/^\s*\|?[\s:|-]+\|?\s*$/.test(line)) sections[sections.length - 1].lines.push(plainLine(line));
  }
  const hits: HelpHit[] = [];
  for (const s of sections) {
    const body = s.lines.filter(Boolean).join(' ');
    const inTitle = findMatches(s.title, query).length;
    const m = findMatches(body, query);
    if (!inTitle && !m.length) continue;
    let snippet = body.slice(0, 120);
    if (m.length) {
      const [a, b] = m[0];
      const from = Math.max(0, a - 50);
      const to = Math.min(body.length, b + 70);
      snippet = `${from > 0 ? '…' : ''}${body.slice(from, to).trim()}${to < body.length ? '…' : ''}`;
    }
    hits.push({ id: s.id, title: s.title, snippet, count: inTitle + m.length });
  }
  return hits;
}

/** Wraps every occurrence of `query` in the text under `root` in <mark class="help-hit">. */
export function highlight(root: HTMLElement, query: string): number {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  let n = 0;
  for (const node of nodes) {
    const m = findMatches(node.data, query);
    if (!m.length) continue;
    const frag = document.createDocumentFragment();
    let last = 0;
    for (const [a, b] of m) {
      frag.append(node.data.slice(last, a));
      const mark = document.createElement('mark');
      mark.className = 'help-hit';
      mark.textContent = node.data.slice(a, b);
      frag.append(mark);
      last = b;
      n++;
    }
    frag.append(node.data.slice(last));
    node.replaceWith(frag);
  }
  return n;
}
