// Side and top pictograms for the 44 species of seed version 7 (market survey), in the visual language of the bundled
// set (src/assets/pictograms/README.md): leaf discs and blades in the set's greens, the plant's flower or fruit colour
// as the accent, warm off-white flowers with a thin outline, no background, label or shadow, 128 × 128.
// Each species gets a drawing by its habit (fruit tree, palm, rosette, climber, bulb, grass, shrub…).
// Run: npx tsx scripts/make-market-pictograms.ts   (overwrites the 88 files of these species only)
import { writeFileSync } from 'node:fs';
import { MARKET_SEEDS } from '../src/data/plants.market';

type P = (typeof MARKET_SEEDS)[number];
const DIR = 'src/assets/pictograms';
const G1 = '#527b47'; // dark leaf
const G2 = '#819f79'; // light leaf
const BARK = '#8b7056';
const WHITE = '#f4efe2';
const EDGE = '#cfc6b0';

const f = (n: number) => n.toFixed(2);
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/'/g, '&#x27;');
const shade = (hex: string, k: number) =>
  '#' +
  [1, 3, 5]
    .map((i) => Math.max(0, Math.min(255, Math.round(parseInt(hex.slice(i, i + 2), 16) * k))))
    .map((v) => v.toString(16).padStart(2, '0'))
    .join('');
/** Deterministic pseudo-random numbers per species. */
const rng = (code: string) => {
  let s = [...code].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) >>> 0;
  return () => (s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32;
};
const isWhite = (c: string) => parseInt(c.slice(1, 3), 16) > 225 && parseInt(c.slice(3, 5), 16) > 215;
const flowerFill = (c: string) => (isWhite(c) ? WHITE : c);
const flowerStroke = (c: string) => (isWhite(c) ? ` stroke="${EDGE}" stroke-width="0.8"` : '');

const ell = (cx: number, cy: number, rx: number, ry: number, fill: string, rot = 0, extra = '') =>
  `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="${fill}"${rot ? ` transform="rotate(${f(rot)} ${f(cx)} ${f(cy)})"` : ''}${extra}/>`;
const circ = (cx: number, cy: number, r: number, fill: string, extra = '') => `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="${fill}"${extra}/>`;
const path = (d: string, fill: string, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
const line = (d: string, color: string, w: number) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
/** A pointed leaf from (0,0) pointing up, length l, width w, rotated by a degrees at (x,y). */
const blade = (x: number, y: number, a: number, l: number, w: number, fill: string) =>
  `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})"><path d="M 0 0 Q ${f(-w)} ${f(-l * 0.4)} 0 ${f(-l)} Q ${f(w)} ${f(-l * 0.4)} 0 0 Z" fill="${fill}"/></g>`;
/** A curved strap leaf from the base, bending sideways by `bend`. */
const strap = (x: number, y: number, h: number, bend: number, w: number, fill: string) =>
  path(`M ${f(x - w)} ${f(y)} Q ${f(x - w + bend * 0.3)} ${f(y - h * 0.6)} ${f(x + bend)} ${f(y - h)} Q ${f(x + w + bend * 0.3)} ${f(y - h * 0.6)} ${f(x + w)} ${f(y)} Z`, fill);

// ---------- side views ----------
/** A crown of leaf discs around a centre, as in the bundled trees. */
function crown(r: () => number, cx: number, cy: number, rx: number, ry: number, leaf: [string, string], n = 10) {
  let s = ell(cx, cy, rx, ry, leaf[0]);
  for (let i = 0; i < n; i++) {
    const a = r() * Math.PI * 2;
    const d = 0.55 + r() * 0.35;
    s += ell(cx + Math.cos(a) * rx * d, cy + Math.sin(a) * ry * d, rx * 0.31, ry * 0.34, i % 3 === 0 ? leaf[1] : leaf[0]);
  }
  return s;
}
function spots(r: () => number, cx: number, cy: number, rx: number, ry: number, n: number, rad: number, color: string) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const a = r() * Math.PI * 2;
    const d = Math.sqrt(r()) * 0.82;
    s += circ(cx + Math.cos(a) * rx * d, cy + Math.sin(a) * ry * d, rad, flowerFill(color), flowerStroke(color));
  }
  return s;
}

function sideTree(p: P, r: () => number, leaf: [string, string], accent: string, nFruit = 8) {
  const narrow = p.code === 'OL' ? 0.8 : 1;
  let s = path('M 60 113 L 62 64 L 67 64 L 69 113 Z', BARK) + line('M 64 92 L 42 66 M 65 80 L 88 54', BARK, 3);
  s += crown(r, 64, 48, 43 * narrow, 33, leaf, 12);
  s += spots(r, 64, 50, 40 * narrow, 28, nFruit, p.code === 'JG' || p.code === 'GS' ? 3.6 : 4.2, accent);
  return s;
}
function sideShrub(p: P, r: () => number, leaf: [string, string], accent: string, nAcc = 9, accR = 4) {
  let s = line('M 64 113 L 52 80 M 64 113 L 64 76 M 64 113 L 77 80', BARK, 2.5);
  s += crown(r, 64, 70, 46, 38, leaf, 12);
  if (nAcc) s += spots(r, 64, 66, 42, 32, nAcc, accR, accent);
  return s;
}
function panicles(r: () => number, n: number, color: string, cy = 52, spread = 40) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const x = 64 - spread + (i + 0.5) * ((spread * 2) / n) + (r() - 0.5) * 6;
    const y = cy + (r() - 0.5) * 16 + Math.abs(x - 64) * 0.35;
    s += path(`M ${f(x - 6)} ${f(y)} Q ${f(x)} ${f(y - 22)} ${f(x + 6)} ${f(y)} Z`, flowerFill(color), flowerStroke(color));
  }
  return s;
}
function sideClimber(p: P, r: () => number, leaf: [string, string], accent: string) {
  let s = path('M 30 114 L 30 18 L 34 18 L 34 114 Z', '#a08a6a') + path('M 94 114 L 94 18 L 98 18 L 98 114 Z', '#a08a6a') + line('M 30 36 L 98 36 M 30 66 L 98 66', '#a08a6a', 2);
  s += line('M 64 113 C 50 92 78 80 60 64 S 70 40 52 30 M 60 64 C 76 56 84 44 90 34 M 52 30 C 40 28 36 40 38 50', p.code === 'KL' ? '#6f8a4f' : BARK, 2.5);
  const pts: [number, number][] = [
    [56, 96], [72, 86], [58, 74], [70, 58], [56, 50], [64, 40], [48, 32], [80, 48], [88, 38], [40, 44], [46, 60], [78, 72],
  ]; // prettier-ignore
  pts.forEach(([x, y], i) => (s += ell(x, y, 9, 7, i % 3 ? leaf[0] : leaf[1], r() * 60 - 30)));
  if (p.code === 'VV')
    for (const [x, y] of [
      [50, 70],
      [74, 64],
      [62, 44],
    ] as const)
      for (let k = 0; k < 6; k++) s += circ(x + ((k % 3) - 1) * 3.4 + (k > 2 ? 1.7 : 0), y + (k > 2 ? 3.4 : 0) + (k === 5 ? 3 : 0), 2.4, accent);
  else if (p.code === 'KV') s += spots(r, 64, 64, 26, 30, 9, 3.2, accent);
  else
    for (const [x, y] of [
      [44, 62],
      [76, 50],
      [60, 34],
      [80, 82],
    ] as const) {
      for (let k = 0; k < 8; k++) s += blade(x, y, k * 45, 9, 3.6, flowerFill(accent));
      s += circ(x, y, 2.2, '#e8d070');
    }
  return s;
}
function fan(x: number, y: number, a: number, len: number, color: string, n = 7) {
  let s = '';
  for (let i = 0; i < n; i++) s += blade(x, y, a - 40 + (i * 80) / (n - 1), len, 2.6, i % 2 ? color : shade(color, 0.86));
  return s;
}
function sidePalm(p: P, leaf: string) {
  if (p.code === 'TF') {
    let s = path('M 61 113 L 62 40 L 67 40 L 68 113 Z', '#7a6450');
    for (let y = 108; y > 44; y -= 7) s += line(`M 61 ${y} L 68 ${y - 2}`, '#5e4a3a', 1.4);
    for (const a of [-110, -70, -35, 0, 35, 70, 110, 150, -150]) {
      const rad = ((a - 90) * Math.PI) / 180;
      const x = 64 + Math.cos(rad) * 14;
      const y = 40 + Math.sin(rad) * 10;
      s += line(`M 64 40 L ${f(x)} ${f(y)}`, '#6f8a4f', 1.6) + fan(x, y, a, 22, leaf);
    }
    return s;
  }
  if (p.code === 'CR') {
    let s = '';
    for (const [x, top] of [
      [50, 74],
      [64, 64],
      [78, 76],
    ] as const)
      s += path(`M ${x - 3} 113 L ${x - 2} ${top} L ${x + 2} ${top} L ${x + 3} 113 Z`, '#7a6450');
    for (const [x, y, a] of [
      [50, 74, -60],
      [50, 74, -20],
      [64, 64, -30],
      [64, 64, 10],
      [64, 64, 45],
      [78, 76, 20],
      [78, 76, 60],
      [56, 70, -90],
      [74, 70, 90],
    ] as const) {
      const rad = ((a - 90) * Math.PI) / 180;
      const ex = x + Math.cos(rad) * 16;
      const ey = y + Math.sin(rad) * 16;
      s += line(`M ${x} ${y} L ${f(ex)} ${f(ey)}`, '#6f8a4f', 1.4) + fan(ex, ey, a, 18, leaf);
    }
    return s;
  }
  // Cycas: a short trunk and a rosette of arching pinnate fronds.
  let s = path('M 56 113 L 58 88 L 70 88 L 72 113 Z', '#6e5a44');
  for (const a of [-70, -45, -20, 0, 20, 45, 70, -85, 85]) {
    const rad = ((a - 90) * Math.PI) / 180;
    const ex = 64 + Math.cos(rad) * 46;
    const ey = 88 + Math.sin(rad) * 40 + Math.abs(a) * 0.25;
    const mx = 64 + Math.cos(rad) * 26;
    const my = 88 + Math.sin(rad) * 34;
    s += line(`M 64 88 Q ${f(mx)} ${f(my - 6)} ${f(ex)} ${f(ey)}`, shade(leaf, 0.8), 1.6);
    for (let k = 1; k < 9; k++) {
      const t = k / 9;
      const bx = (1 - t) * (1 - t) * 64 + 2 * (1 - t) * t * mx + t * t * ex;
      const by = (1 - t) * (1 - t) * 88 + 2 * (1 - t) * t * (my - 6) + t * t * ey;
      s += blade(bx, by, a - 50, 9 - k * 0.5, 1.3, leaf) + blade(bx, by, a + 50, 9 - k * 0.5, 1.3, shade(leaf, 0.88));
    }
  }
  return s;
}
function sideRosette(p: P, r: () => number, leaf: string) {
  let s = '';
  if (p.code === 'YU') {
    s += line('M 64 100 L 66 22', '#8a9a6a', 2.2);
    for (let k = 0; k < 14; k++) {
      const y = 26 + k * 4.5;
      const side = k % 2 ? 1 : -1;
      s += ell(66 + side * 5, y, 3.2, 4.2, WHITE, side * 20, ` stroke="${EDGE}" stroke-width="0.8"`);
    }
  }
  const n = p.code === 'AV' ? 11 : 15;
  for (let i = 0; i < n; i++) {
    const a = -78 + (i * 156) / (n - 1) + (r() - 0.5) * 6;
    const l = p.code === 'AV' ? 54 - Math.abs(a) * 0.18 : 46 - Math.abs(a) * 0.15;
    s += blade(64, 112, a, l, p.code === 'AV' ? 7.5 : 3.4, i % 2 ? leaf : shade(leaf, 0.85));
  }
  return s;
}
function sideBulb(p: P, r: () => number, leaf: string, accent: string) {
  const fill = flowerFill(accent);
  let s = '';
  if (p.code === 'KR') {
    for (let i = 0; i < 5; i++) {
      const x = 34 + i * 15;
      s += strap(x - 3, 113, 26, -4, 1.3, leaf) + strap(x + 3, 113, 24, 4, 1.3, leaf) + line(`M ${x} 113 L ${x} 92`, '#d8d0b8', 2.4);
      s += path(`M ${x - 7} 92 Q ${x - 7} 72 ${x} 70 Q ${x + 7} 72 ${x + 7} 92 Q ${x} 97 ${x - 7} 92 Z`, fill) + line(`M ${x} 72 L ${x} 90`, shade(accent, 0.75), 1);
    }
    return s;
  }
  if (p.code === 'TL' || p.code === 'HY') {
    const stems = p.code === 'TL' ? [42, 64, 86] : [46, 82];
    for (const x of stems) {
      s += strap(x - 6, 113, p.code === 'TL' ? 44 : 34, -10, 3.4, leaf) + strap(x + 6, 113, p.code === 'TL' ? 40 : 32, 10, 3.4, shade(leaf, 0.88));
      if (p.code === 'TL') {
        s += line(`M ${x} 113 L ${x} 40`, shade(leaf, 0.9), 2.4);
        s += path(`M ${x - 10} 38 Q ${x - 11} 18 ${x - 5} 16 L ${x} 24 L ${x + 5} 16 Q ${x + 11} 18 ${x + 10} 38 Q ${x} 44 ${x - 10} 38 Z`, fill);
      } else {
        s += line(`M ${x} 113 L ${x} 58`, shade(leaf, 0.9), 2.6);
        for (let k = 0; k < 16; k++) s += circ(x + ((k % 4) - 1.5) * 4.4, 30 + Math.floor(k / 4) * 7 + (k % 2) * 2, 3.4, k % 3 ? fill : shade(accent, 0.82));
      }
    }
    return s;
  }
  if (p.code === 'LL') {
    for (const x of [50, 78]) {
      s += line(`M ${x} 113 L ${x} 36`, shade(leaf, 0.9), 2.4);
      for (let y = 104; y > 46; y -= 8) s += blade(x, y, -55, 14, 2.6, leaf) + blade(x, y - 4, 55, 14, 2.6, shade(leaf, 0.88));
    }
    for (const [x, y] of [
      [50, 34],
      [78, 30],
      [64, 24],
    ] as const) {
      for (let k = 0; k < 6; k++) s += blade(x, y, k * 60 + 30, 14, 4.2, k % 2 ? fill : shade(accent, 0.9));
      s += circ(x, y, 2.4, '#e8a060');
    }
    return s;
  }
  // Gladiolus: sword leaves and one-sided spikes of funnel flowers.
  for (const [x, b] of [
    [46, -6],
    [62, 0],
    [80, 6],
  ] as const)
    s += strap(x, 113, 70, b, 3.2, leaf);
  for (const x of [54, 74]) {
    s += line(`M ${x} 113 L ${x} 18`, shade(leaf, 0.9), 2.2);
    for (let k = 0; k < 7; k++) {
      const y = 26 + k * 9;
      s += path(`M ${x} ${y + 4} L ${x + 11} ${y - 3} Q ${x + 13} ${y + 6} ${x + 4} ${y + 9} Z`, k % 2 ? fill : shade(accent, 0.88));
    }
  }
  return s;
}
function sideMound(p: P, r: () => number, leaf: [string, string], accent: string) {
  const low = p.code === 'AZ';
  let s = crown(r, 64, low ? 88 : 82, 50, low ? 24 : 30, leaf, 14);
  const fill = flowerFill(accent);
  if (p.code === 'PL' || p.code === 'DH') {
    for (const [x, y] of [
      [40, 66],
      [64, 56],
      [88, 66],
      [52, 80],
      [78, 80],
    ] as const) {
      if (p.code === 'PL') s += circ(x, y, 10, shade(accent, 0.9)) + circ(x, y - 1, 7.5, fill) + circ(x, y - 2, 4.2, shade(accent, 1.08));
      else {
        for (let k = 0; k < 12; k++) s += blade(x, y, k * 30, 10, 2.8, k % 2 ? fill : shade(accent, 0.85));
        s += circ(x, y, 3, '#e0b040');
      }
    }
  } else s += spots(r, 64, 84, 46, 18, 26, 3.6, accent);
  return s;
}
function sideGrass(p: P, r: () => number, leaf: string, accent: string) {
  let s = '';
  if (p.code === 'BM') {
    for (let i = 0; i < 9; i++) {
      const x = 46 + i * 4.5;
      const lean = (i - 4) * 3.2;
      s += line(`M ${f(x)} 113 Q ${f(x + lean * 0.4)} 60 ${f(x + lean)} ${f(16 + Math.abs(i - 4) * 4)}`, '#8aa060', 1.8);
      for (let y = 30 + Math.abs(i - 4) * 4; y < 100; y += 12)
        s += blade(x + lean * ((113 - y) / 97), y, (i < 4 ? -1 : 1) * (60 + r() * 30), 13, 2.2, r() > 0.4 ? leaf : shade(leaf, 0.85));
    }
    return s;
  }
  for (let i = 0; i < 18; i++) {
    const a = -70 + (i * 140) / 17;
    s += strap(64, 113, 60 - Math.abs(a) * 0.25, a * 0.6, 1.6, i % 2 ? leaf : shade(leaf, 0.86));
  }
  for (const [x, top, lean] of [
    [50, 22, -8],
    [64, 12, 0],
    [78, 20, 8],
    [40, 34, -14],
    [88, 32, 14],
  ] as const) {
    s += line(`M 64 100 Q ${x} 70 ${x + lean * 0.5} ${top + 22}`, '#b8b090', 1.6);
    s += ell(x + lean * 0.5, top + 10, 5, 14, flowerFill(accent), lean, flowerStroke(accent));
  }
  return s;
}

// ---------- top views ----------
function topCrown(r: () => number, leaf: [string, string], accent: string | null, nAcc: number, accR: number, size = 1) {
  let s = '';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const d = (28 + r() * 4) * size;
    s += ell(64 + Math.cos(a) * d, 64 + Math.sin(a) * d, 17 * size, 17 * size, i % 3 === 0 ? leaf[1] : leaf[0]);
  }
  s += ell(64, 64, 30 * size, 30 * size, leaf[0]);
  for (let i = 0; i < 8; i++) s += ell(64 + (r() - 0.5) * 36 * size, 64 + (r() - 0.5) * 36 * size, 9 * size, 9 * size, leaf[1]);
  if (accent) s += spots(r, 64, 64, 40 * size, 40 * size, nAcc, accR, accent);
  return s;
}
function topRadial(n: number, len: number, w: number, leaf: string, phase = 0) {
  let s = '';
  for (let i = 0; i < n; i++) s += blade(64, 64, phase + (i * 360) / n, len, w, i % 2 ? leaf : shade(leaf, 0.85));
  return s;
}
function topPalm(p: P, leaf: string) {
  let s = '';
  const n = p.code === 'CZ' ? 10 : 9;
  for (let i = 0; i < n; i++) {
    const a = (i * 360) / n + 10;
    const rad = ((a - 90) * Math.PI) / 180;
    if (p.code === 'CZ') {
      s += line(`M 64 64 L ${f(64 + Math.cos(rad) * 50)} ${f(64 + Math.sin(rad) * 50)}`, shade(leaf, 0.8), 1.4);
      for (let k = 2; k < 10; k++) {
        const x = 64 + Math.cos(rad) * k * 5;
        const y = 64 + Math.sin(rad) * k * 5;
        s += blade(x, y, a - 55, 8, 1.2, leaf) + blade(x, y, a + 55, 8, 1.2, shade(leaf, 0.88));
      }
    } else {
      const x = 64 + Math.cos(rad) * 22;
      const y = 64 + Math.sin(rad) * 22;
      s += line(`M 64 64 L ${f(x)} ${f(y)}`, '#6f8a4f', 1.4) + fan(x, y, a, 26, leaf, 7);
    }
  }
  return s + circ(64, 64, p.code === 'CZ' ? 6 : 5, '#7a6450');
}
function topClimber(r: () => number, leaf: [string, string], accent: string, code: string) {
  let s = path('M 10 62 L 118 62 L 118 66 L 10 66 Z', '#a08a6a');
  for (let i = 0; i < 16; i++) s += ell(16 + i * 6.4, 64 + (r() - 0.5) * 22, 10, 8, i % 3 ? leaf[0] : leaf[1], r() * 80 - 40);
  if (code === 'KL') for (const x of [30, 60, 92]) for (let k = 0; k < 8; k++) s += blade(x, 60 + (x % 7), k * 45, 9, 3.6, flowerFill(accent));
  else s += spots(r, 64, 64, 50, 10, code === 'VV' ? 14 : 10, 2.8, accent);
  return s;
}
function topBulb(p: P, r: () => number, leaf: string, accent: string) {
  let s = '';
  const heads = p.code === 'KR' ? 5 : p.code === 'LL' ? 3 : p.code === 'GD' ? 2 : 3;
  s += topRadial(p.code === 'GD' ? 6 : 8, p.code === 'KR' ? 22 : 36, p.code === 'GD' ? 4 : 3.4, leaf, r() * 40);
  for (let i = 0; i < heads; i++) {
    const a = (i / heads) * Math.PI * 2 + 0.4;
    const d = heads > 1 ? (p.code === 'KR' ? 18 : 14) : 0;
    const x = 64 + Math.cos(a) * d;
    const y = 64 + Math.sin(a) * d;
    if (p.code === 'LL') {
      for (let k = 0; k < 6; k++) s += blade(x, y, k * 60, 13, 4, k % 2 ? flowerFill(accent) : shade(accent, 0.9));
      s += circ(x, y, 2.2, '#e8a060');
    } else if (p.code === 'HY' || p.code === 'GD') s += ell(x, y, p.code === 'GD' ? 6 : 9, p.code === 'GD' ? 14 : 9, flowerFill(accent), a * 57);
    else {
      for (let k = 0; k < 6; k++) s += blade(x, y, k * 60, p.code === 'KR' ? 7 : 10, 3.6, k % 2 ? flowerFill(accent) : shade(accent, 0.86));
      s += circ(x, y, 2, p.code === 'KR' ? '#f0a020' : '#3a2a2a');
    }
  }
  return s;
}
function topGrass(p: P, r: () => number, leaf: string, accent: string) {
  if (p.code === 'BM') {
    let s = topRadial(28, 46, 2.6, leaf, 5);
    for (let i = 0; i < 14; i++) s += circ(64 + (r() - 0.5) * 24, 64 + (r() - 0.5) * 24, 2.2, '#8aa060');
    return s;
  }
  let s = topRadial(30, 48, 2.2, leaf, 3);
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * 360;
    const rad = (a * Math.PI) / 180;
    s += ell(64 + Math.cos(rad) * 14, 64 + Math.sin(rad) * 14, 5, 14, flowerFill(accent), a + 90, flowerStroke(accent));
  }
  return s;
}
function topRosette(p: P, leaf: string) {
  let s = topRadial(p.code === 'AV' ? 12 : 18, p.code === 'AV' ? 50 : 46, p.code === 'AV' ? 8 : 3.4, leaf, 7);
  if (p.code === 'YU') for (let k = 0; k < 8; k++) s += circ(64 + Math.cos(k) * 7, 64 + Math.sin(k) * 7, 3.4, WHITE, ` stroke="${EDGE}" stroke-width="0.8"`);
  return s;
}

// ---------- species → drawing ----------
const TREES = new Set(['CY', 'JG', 'OB', 'KJ', 'ML', 'SY', 'BI', 'GS', 'DK', 'NS', 'NK', 'OL']);
const CLIMBERS = new Set(['VV', 'KV', 'KL']);
const PALMS = new Set(['TF', 'CR', 'CZ']);
const ROSETTES = new Set(['AV', 'YU']);
const BULBS = new Set(['TL', 'HY', 'KR', 'LL', 'GD']);
const MOUNDS = new Set(['PL', 'DH', 'AZ']);
const GRASSES = new Set(['BM', 'CG']);

/** Leaf colours: the set's greens, except silver, grey-blue and dark evergreen foliage. */
function leafOf(p: P): [string, string] {
  if (['OL', 'HR'].includes(p.code)) return ['#8a9a7a', '#aab8a0'];
  if (p.code === 'AV') return ['#7f9a9a', '#9ab0b0'];
  if (['CN', 'KQ', 'LR', 'NR', 'CZ', 'TF'].includes(p.code)) return ['#3f6a3f', '#5a8452'];
  if (['CR', 'YU', 'GO', 'MZ'].includes(p.code)) return ['#5a7a5a', '#7f9a78'];
  if (p.code === 'BM') return ['#6a9a4a', '#8ab468'];
  return [G1, G2];
}
/** The accent: the fruit of fruit plants, else the flower colour. */
function accentOf(p: P): string {
  if (p.code === 'FG') return '#5a3a5a';
  if (p.code === 'CV') return '#a87a4a';
  if (p.code === 'GS') return '#7a4a2a';
  if (p.code === 'JG') return '#a8b86a'; // green husks
  if (p.code === 'OL') return '#4a4a3a';
  if (p.code === 'TF' || p.code === 'CR' || p.code === 'CZ') return '#d8c060';
  return p.color;
}

function side(p: P): string {
  const r = rng(p.code + 's');
  const leaf = leafOf(p);
  const acc = accentOf(p);
  if (TREES.has(p.code)) return sideTree(p, r, leaf, acc);
  if (CLIMBERS.has(p.code)) return sideClimber(p, r, leaf, acc);
  if (PALMS.has(p.code)) return sidePalm(p, leaf[0]);
  if (ROSETTES.has(p.code)) return sideRosette(p, r, leaf[0]);
  if (BULBS.has(p.code)) return sideBulb(p, r, leaf[0], acc);
  if (MOUNDS.has(p.code)) return sideMound(p, r, leaf, acc);
  if (GRASSES.has(p.code)) return sideGrass(p, r, leaf[0], acc);
  if (p.code === 'SG') return sideShrub(p, r, leaf, acc, 0) + panicles(r, 7, acc, 46);
  if (p.code === 'LI') return sideShrub(p, r, leaf, acc, 0) + panicles(r, 6, acc, 44);
  if (p.code === 'NR') return sideShrub(p, r, leaf, acc, 16, 3.6);
  if (p.code === 'LR') return line('M 64 113 L 64 96', BARK, 3) + crown(r, 64, 58, 30, 42, leaf, 12);
  if (p.code === 'FG') return line('M 64 113 L 50 70 M 64 113 L 78 70 M 64 113 L 64 66', BARK, 3) + crown(r, 64, 60, 48, 40, leaf, 9) + spots(r, 64, 62, 40, 30, 7, 4.6, acc);
  if (p.code === 'CV') return sideShrub(p, r, leaf, acc, 8, 3.6) + [40, 56, 72, 88].map((x, i) => line(`M ${x} ${48 + (i % 2) * 10} l 1 10`, '#d9c86a', 2.4)).join('');
  const n = ['KS', 'RF', 'GO', 'MZ', 'HR', 'GN', 'CN', 'KQ'].includes(p.code) ? 12 : 9;
  return sideShrub(p, r, leaf, acc, n, p.code === 'HR' || p.code === 'GO' ? 3 : 4);
}
function top(p: P): string {
  const r = rng(p.code + 't');
  const leaf = leafOf(p);
  const acc = accentOf(p);
  if (CLIMBERS.has(p.code)) return topClimber(r, leaf, acc, p.code);
  if (PALMS.has(p.code)) return topPalm(p, leaf[0]);
  if (ROSETTES.has(p.code)) return topRosette(p, leaf[0]);
  if (BULBS.has(p.code)) return topBulb(p, r, leaf[0], acc);
  if (GRASSES.has(p.code)) return topGrass(p, r, leaf[0], acc);
  if (MOUNDS.has(p.code)) {
    let s = topCrown(r, leaf, null, 0, 0, 0.95);
    if (p.code === 'AZ') return s + spots(r, 64, 64, 44, 44, 34, 4, acc);
    for (const [x, y] of [
      [44, 48],
      [80, 46],
      [62, 66],
      [46, 82],
      [82, 80],
    ] as const) {
      if (p.code === 'PL') s += circ(x, y, 11, shade(acc, 0.9)) + circ(x, y, 7.5, flowerFill(acc)) + circ(x, y, 3.8, shade(acc, 1.08));
      else {
        for (let k = 0; k < 12; k++) s += blade(x, y, k * 30, 11, 3, k % 2 ? flowerFill(acc) : shade(acc, 0.85));
        s += circ(x, y, 3, '#e0b040');
      }
    }
    return s;
  }
  if (p.code === 'SG' || p.code === 'LI') return topCrown(r, leaf, acc, 10, 6);
  return topCrown(r, leaf, acc, TREES.has(p.code) ? 10 : 12, TREES.has(p.code) ? 4.6 : 4);
}

const svg = (p: P, view: 'oldalnézet' | 'felülnézet', body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="128" height="128" role="img"><title>${esc(`${p.nameHu} — ${p.nameLat} — ${view}`)}</title>${body}</svg>\n`;

for (const p of MARKET_SEEDS) {
  writeFileSync(`${DIR}/side/${p.code}.svg`, svg(p, 'oldalnézet', side(p)));
  writeFileSync(`${DIR}/top/${p.code}.svg`, svg(p, 'felülnézet', top(p)));
}
console.log(`${MARKET_SEEDS.length * 2} pictograms written`);
