// Builds the pictogram set's index files from the built-in species and the SVGs in src/assets/pictograms:
// manifest.json (code, names, type, sizes, palette, files), sprite.svg (one <symbol> per view) and katalogus.html
// (a self-contained catalogue with search, a background and a size preview). The output is deterministic, so a test
// can compare it with the species list. Run after adding or redrawing pictograms:
//   npx tsx scripts/make-pictogram-catalog.ts
import { readFileSync, writeFileSync } from 'node:fs';
import { SEED_PLANTS } from '../src/data/plants.seed';
import { MARKET_CODES } from '../src/data/plants.market';

const DIR = 'src/assets/pictograms';
const VIEWS = [
  ['side', 'oldalnezet', 'oldalnézet'],
  ['top', 'felulnezet', 'felülnézet'],
] as const;
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const inner = (svg: string) => svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
const palette = (svg: string) => [...new Set([...svg.matchAll(/(?:fill|stroke)="(#[0-9a-f]{6})"/gi)].map((m) => m[1].toLowerCase()))].sort();

const plants = [...SEED_PLANTS].sort((a, b) => a.code.localeCompare(b.code));
const svgs = new Map(plants.flatMap((p) => VIEWS.map(([dir]) => [`${dir}/${p.code}`, readFileSync(`${DIR}/${dir}/${p.code}.svg`, 'utf8')] as const)));
const svgOf = (dir: string, code: string) => svgs.get(`${dir}/${code}`)!;

const manifest = {
  set: 'Planterra növénypiktogramok',
  version: '1.1',
  species: plants.length,
  files: plants.length * 2,
  viewBox: '0 0 128 128',
  items: plants.map((p) => ({
    code: p.code,
    nameHu: p.nameHu,
    nameLat: p.nameLat,
    category: p.category,
    maxHeightCm: p.maxHeightCm,
    spreadCm: p.spreadCm,
    added: MARKET_CODES.includes(p.code) ? '1.1' : '1.0',
    palette: [...new Set(VIEWS.flatMap(([dir]) => palette(svgOf(dir, p.code))))].sort(),
    files: Object.fromEntries(VIEWS.map(([dir]) => [dir, `${dir}/${p.code}.svg`])),
    sprite: Object.fromEntries(VIEWS.map(([dir, id]) => [dir, `plant-${p.code}-${id}`])),
  })),
};
writeFileSync(`${DIR}/manifest.json`, JSON.stringify(manifest, null, 2) + '\n');

const symbols = plants.flatMap((p) =>
  VIEWS.map(
    ([dir, id, label]) =>
      `<symbol id="plant-${p.code}-${id}" viewBox="0 0 128 128"><title>${esc(`${p.nameHu} — ${p.nameLat} — ${label}`)}</title>${inner(svgOf(dir, p.code)).replace(/<title>[\s\S]*?<\/title>/, '')}</symbol>`,
  ),
);
writeFileSync(`${DIR}/sprite.svg`, `<svg xmlns="http://www.w3.org/2000/svg" style="display:none">\n${symbols.join('\n')}\n</svg>\n`);

const cards = plants
  .map((p) => {
    const views = VIEWS.map(
      ([dir, , label]) => `<figure><div class="pic">${inner(svgOf(dir, p.code)).replace(/<title>[\s\S]*?<\/title>/, '')}</div><figcaption>${label}</figcaption></figure>`,
    )
      .map((f, i) =>
        f
          .replace('<div class="pic">', `<div class="pic"><svg viewBox="0 0 128 128" role="img" aria-label="${esc(`${p.nameHu}, ${VIEWS[i][2]}`)}">`)
          .replace('</div><figcaption>', '</svg></div><figcaption>'),
      )
      .join('');
    const isNew = MARKET_CODES.includes(p.code);
    return `<article data-q="${esc(`${p.code} ${p.nameHu} ${p.nameLat} ${p.category}`.toLowerCase())}"${isNew ? ' data-new' : ''}><header><b>${p.code}</b> ${esc(p.nameHu)}${isNew ? ' <span class="tag">új</span>' : ''}<i>${esc(p.nameLat)}</i></header><div class="views">${views}</div></article>`;
  })
  .join('\n');

writeFileSync(
  `${DIR}/katalogus.html`,
  `<!doctype html>
<html lang="hu">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Planterra piktogramkatalógus</title>
<style>
:root { --bg: #f7f4ec; --card: #fffdf8; --ink: #2f3a2c; --muted: #6b705f; --line: #e3dccb; --size: 96px; }
* { box-sizing: border-box; }
body { margin: 0; font: 14px/1.4 system-ui, sans-serif; color: var(--ink); background: var(--bg); }
.bar { position: sticky; top: 0; z-index: 1; display: flex; flex-wrap: wrap; gap: 8px 16px; align-items: center; padding: 12px 16px; background: var(--bg); border-bottom: 1px solid var(--line); }
.bar h1 { margin: 0; font-size: 17px; }
.bar input[type=search] { flex: 1 1 200px; padding: 6px 10px; border: 1px solid var(--line); border-radius: 6px; font: inherit; }
.bar label { display: flex; gap: 6px; align-items: center; color: var(--muted); }
main { display: grid; grid-template-columns: repeat(auto-fill, minmax(calc(var(--size) * 2 + 48px), 1fr)); gap: 12px; padding: 16px; }
article { background: var(--card); border: 1px solid var(--line); border-radius: 8px; padding: 8px 10px; }
article header { font-size: 13px; }
article header i { display: block; color: var(--muted); font-size: 12px; }
.tag { font-size: 11px; background: #dfe9d5; color: #3f6a3f; border-radius: 4px; padding: 0 4px; }
.views { display: flex; gap: 8px; justify-content: center; margin-top: 6px; }
figure { margin: 0; text-align: center; }
.pic { width: var(--size); height: var(--size); border-radius: 6px; background: var(--pic, transparent); }
.pic svg { width: 100%; height: 100%; display: block; }
figcaption { font-size: 11px; color: var(--muted); }
body[data-bg=grass] { --pic: #cfe0b8; } body[data-bg=soil] { --pic: #b49a78; } body[data-bg=dark] { --pic: #2a2f27; }
.hidden { display: none; }
#count { color: var(--muted); }
</style>
</head>
<body>
<div class="bar">
<h1>Planterra piktogramok</h1>
<input type="search" id="q" placeholder="Keresés kódra, névre, latin névre…" aria-label="Keresés">
<label><input type="checkbox" id="onlyNew"> csak az új (1.1)</label>
<label>Háttér <select id="bg"><option value="">átlátszó</option><option value="grass">fű</option><option value="soil">talaj</option><option value="dark">sötét</option></select></label>
<label>Méret <select id="size"><option>24</option><option>32</option><option>48</option><option>64</option><option selected>96</option><option>128</option></select> px</label>
<span id="count"></span>
</div>
<main>
${cards}
</main>
<script>
const q = document.getElementById('q'), onlyNew = document.getElementById('onlyNew'), count = document.getElementById('count');
const items = [...document.querySelectorAll('article')];
function filter() {
  const t = q.value.trim().toLowerCase();
  let n = 0;
  for (const a of items) { const show = (!t || a.dataset.q.includes(t)) && (!onlyNew.checked || a.hasAttribute('data-new')); a.classList.toggle('hidden', !show); n += show; }
  count.textContent = n + ' / ' + items.length + ' faj';
}
q.oninput = onlyNew.onchange = filter;
document.getElementById('bg').onchange = (e) => (document.body.dataset.bg = e.target.value);
document.getElementById('size').onchange = (e) => document.documentElement.style.setProperty('--size', e.target.value + 'px');
filter();
</script>
</body>
</html>
`,
);
console.log(`manifest.json, sprite.svg, katalogus.html: ${plants.length} species, ${plants.length * 2} views`);
