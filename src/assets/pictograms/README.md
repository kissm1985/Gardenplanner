# Planterra – növénypiktogramok v1.1

215 beépített faj × 2 nézet = 430 külön SVG. Átlátszó háttér, 128×128 viewBox, külső font és raszteres tartalom nélkül.

- side/: oldalnézet – növényválasztó és növény-adatlap
- top/: felülnézet – ültetési alaprajz (koncepcióterv)
- katalogus.html: önálló, internet nélkül használható katalógus, kereséssel, háttér- és méretpróbával, „csak az új” szűrővel
- manifest.json: kód, név, latin név, kategória, méretek, paletta, fájlutak, sprite-azonosítók, melyik kiadásban került be
- sprite.svg: SVG symbol gyűjtemény (`plant-<KÓD>-oldalnezet`, `plant-<KÓD>-felulnezet`)

Változások:

- v1.0: az eredeti 146 tétel; a 25 ehető kezdőfaj egyszerűsített helykitöltő ikont kapott (`scripts/make-pictograms.ts`).
- v1.1 (0.11.0): a piackutatás 44 új faja (gyümölcsök, mediterrán és díszfajok) alakfajta szerinti ikont kapott: gyümölcsfa termésponttal, legyezőlevelű pálma, rozetta, futónövény támrendszeren, hagymás, díszfű, párna (`scripts/make-market-pictograms.ts`). A manifest, a sprite és a katalógus mind a 215 fajra a `scripts/make-pictogram-catalog.ts` szkriptből készül; az egyezést a `tests/unit/pictogram-manifest.test.ts` ellenőrzi.

Újragenerálás: `npx tsx scripts/make-market-pictograms.ts && npx tsx scripts/make-pictogram-catalog.ts`

## Beépítés

```html
<img src="side/LA.svg" alt="Levendula" width="48" height="48">
<svg width="64" height="64" aria-label="Levendula, felülnézet">
  <use href="sprite.svg#plant-LA-felulnezet" />
</svg>
```

A sprite külső hivatkozása HTTP-kiszolgálón használható; file:// alatt böngészőkorlátozások lehetnek. Az önálló SVG és a katalógus helyben is működik.

## Grafikai elvek

A készlet stilizált botanikai piktogramrendszer. Sziluett, levéltípus, lombszín, virágzat és ágrendszer alapján különböztet. A rokon növények szándékosan rokon grafikai nyelvet kapnak. Az ikon önmagában nem fajtaazonosító: a név/kód maradjon elérhető feliratban vagy tooltipben. A fehér virágok meleg törtfehérek, vékony kontúrral. Nincs beégetett felirat, háttérlap vagy árnyék.

24–32 px: sziluett és domináns szín; 48–128 px: részletek. Az SVG nagyításkor nem pixelesedik, de kicsinyítéskor a finom részletek természetesen összeolvadnak. 24 px alatt jelölőpont + kód ajánlott.

A piktogramok optikai méretezésűek. A kertterven a kifejlett szélesség alapján méretezd: átmérő_px = szélesség_cm / 100 × px_per_m. Az ikonrajz körül körülbelül 8–12% optikai tér van; pontos tőtávhoz külön ültetésikör-réteget használj, ne a lombrajz peremét.

Az ábrázolás jellemző díszállapotot jelöl, nem szezonális szimuláció. A nyári lombszín az alap; az őszi színváltást nem égetjük bele az egész éves alapikonba. A generikus sp. és több színt felsoroló tételek reprezentatív színváltozatot mutatnak.

Forrás: v1.0 – a mellékelt planterra-novenyadatbazis_md.md, 2026. október 31.; v1.1 – a beépített adatbázis (`src/data/plants.market.ts`), 2026. december 6. A növényadatokat nem minősíti vagy javítja a grafikai készlet. A páfrány és nőszirom eredeti típusmezője változatlan, grafikájuk a saját növényi alakjukat követi.
