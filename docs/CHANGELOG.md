# Release notes

The newest version is at the top. The app's version number is shown at the bottom of the start page and in About.

## 0.13.0 – 2026-12-11

- **Search the help**: a search field at the top of the help. Results are listed by chapter with a short excerpt, a tap jumps there, matches are highlighted; case and accents do not matter. Works offline too.
- **Back to the plan from the List**: a “← Back to the plan” button in the list header.
- **Project name**: on a computer next to the house icon, “Project name: “…”” on top, the area name below it as before; on a phone at the start of the data row under the top bar, full width.
- **Terms of use**: the “Information only” point is about plant data, without “and prices” (prices are covered under *Data sources*); effective from 11 December 2026.

## 0.12.0 – 2026-12-11

A simpler interface with labels that say what they mean:

- **Labels**: the area details sit on their own row under the top bar: **Facing: south**, **Sun: until 13:00** (or *full sun / part shade / shade*).
- **Redo and View in the top bar**, as icon buttons next to Undo; no longer in the ⋯ menu.
- **10 new surfaces**: Timber deck, Stepping stones, Concrete, Driveway, Grass paver, Artificial turf, Sandpit, plus Wildflower meadow, Rock garden and Rain garden – the last three can be planted.
- **5 new objects**: Pergola, Table and chairs, Fire pit/grill, Garden light, Bird bath (in the 3D visualisation too).
- **Wall, Window, Tree, Walnut**: no longer offered for new elements; older plans, templates and examples keep them, they can be edited and the rules still use them. Plant trees and walnuts as plants.
- **Juglone zone from a planted walnut**: a walnut on the plan (*Juglans*, JG) marks the zone itself; the warnings and the care task use it.
- **Plant list**: every column sorts (ascending/descending); the status filter moved into the *Status* column header. On a phone, **Sort** and **Status filter** drop-downs sit above the cards.
- **Planting schedule**: no date inputs; made for the next autumn planting period. A period saved earlier and its ticks are kept.
- **Location and climate** form removed: frost notes use the Hungarian national average without a town name; the visualisation brief names no town. A location saved in an old plan is ignored.
- **Sharing**: the Project sheet no longer makes read-only links; links sent earlier still open. The list’s *Share* button stays.
- **Visualisation** is in the ⋯ menu and no longer in the Project sheet. The ChatGPT part is one block with three subheadings (Viewpoint, Style and mood, Finished images).
- **Print and export**: *Image of the plan* and *Print / PDF* in one block of the Project sheet.

## 0.11.1 – 2026-12-08

- **Why are the plant drawings missing?** In concept plan mode the *View and layers* window says when coloured symbols show anyway: the **Season** tool deliberately shows the month’s colours (the drawings come back with the other tools); own plants and plants with a changed code have no drawing – the window lists them and points to the *Pictogram* field of the plant’s data card.

## 0.11.0 – 2026-12-06

The plant database gains the species the market survey found in shops but the list lacked (171 → 215 species):

- **21 fruit**: table grape, fig, sweet cherry, walnut, pomegranate, hardy kiwi, peach, apricot, thornless blackberry, gooseberry, almond, plum, quince, hazel, sweet chestnut, sea buckthorn, goji, honeyberry, persimmon, medlar, nectarine – with harvest and planting months, and pollinator partners where needed.
- **10 Mediterranean and container plants**: lemon, kumquat, windmill palm, European fan palm, olive, oleander, agave, sago palm, crape myrtle, bay laurel. The frost-tender ones say what to do in winter (*bring in for the winter* or *needs winter protection*).
- **13 ornamentals**: peony, tulip, clematis, lily, bamboo, hyacinth, crocus, dahlia, gladiolus, azalea, pampas grass, Adam’s needle, lilac.
- **Toxicity**: oleander and sago palm are marked toxic; every new species’ sizes, needs, price and toxicity are marked *to check*, sourced from the market survey.
- **Walnut**: can be picked as a plant; the juglone zone still needs the *Walnut* object, as its note says.
- **Pictograms**: all 44 new species have their own side and top view (fruit tree, palm, rosette, climber, bulb, grass). Older projects get the new species when opened; your own edits and deleted species stay as they were.

## 0.10.1 – 2026-12-06

- **Fixed elements in the desktop panel**: on a computer, in a wide window, a selected wall, lawn, tree or other fixed element shows its details (type, label, colour, position, size) and **Delete** in the right-hand panel; the floating bar at the bottom of the plan and the pop-up window are no longer needed there. The hints point to the panel accordingly. No change on phones.

## 0.10.0 – 2026-12-06

Desktop layout (the last item of the usability review):

- **Three columns on a computer**: in a window wider than 1100 pixels the toolbar moves to the left (upright, with the names), the plan sits in the middle and a fixed panel on the right.
- **The right-hand panel follows the tool**: the palette for Plant, Drift and Row (the cards in rows), the elements for Surfaces and Objects, the season buttons and the slider for Season, and for Select the selection’s actions and details together; with nothing selected, the warnings.
- **Windows open in the panel**: View, Project, Warnings, Help and the other windows appear in the right-hand column and do not cover the plan; **Esc** closes them.
- **No change on phones and tablets**: below 1100 pixels (a tablet held upright, for example) everything stays as it was.

## 0.9.6 – 2026-12-06

Usability fixes, fourth round:

- **Selection modes**: *Lasso* and *Snap to grid* explain themselves in a tooltip; with the lasso on, a line says what to do.
- **New project**: next to the name, choose to start empty or with a template; with a template the planner opens straight away.
- **Screen readers**: the plan comes with a text summary (number of plants and species, the count per species).
- **Help as a panel**: in the planner the help opens in the lower half of a phone screen or on the right of a computer screen; the plan and the toolbar stay usable. **Esc** closes it.
- **Shorter forms**: the area’s light override, limits and notes, and the idea generator’s kinds and density, are folded; the header shows how many are set.
- **Consistent buttons**: choice buttons (seasons, filters, tabs, switches) share one rounded style; action buttons stay as they were.

## 0.9.5 – 2026-12-06

Usability fixes, third round:

- **Easier to read**: the bottom toolbar labels are at least 11 px on a phone and none is cut off; explanations of a sentence or more use the body font instead of monospace.
- **View sheet**: the common switches first (plants, dimensions, grid, warnings, snap, photos, plant size), the rarer layers in a folded “Advanced” part.
- **List**: a short note by the spare % (“+10% to replace plants that fail; trees excluded”).
- **Season**: a “4 seasons side by side” button; in winter the line under the plan names the faded plants (no leaves, cut back).
- **Start page**: **Continue** is a filled, primary button.
- **Palette**: the row’s right edge fades while more plants follow; cards show a shorter size (↕ height, ↔ spacing, in metres for trees).
- **Quick actions**: the search comes first, and each step of a first plan is a tappable row.
- **Keyboard shortcuts**: a new list in the menu (the **?** key opens it on a computer); the zoom and undo buttons name their key in the tooltip.
- **Screen readers**: one page heading in the planner and on the project page (project and area), with headings in order below it.
- **What’s new**: after an update a short bar names the new version once, and **What’s new?** shows the changes (works from the next update on).

## 0.9.4 – 2026-12-06

Usability fixes, second round:

- **Info card on phones**: a long press shows it at the top of the plan, so your finger and the selection bar stay clear; on the plan it has no photo tip.
- **Idea generator**: the preferred-plants list no longer scrolls on its own; the first 8 matches show, **More** loads further ones.
- **Rulers**: the area’s extent is shaded, the marks outside it are faint. A narrow area no longer slides under the buttons on the right. The resize handle is see-through, so the plant under it shows.
- **List**: a **Show prices** switch right in the list; copy as table, CSV, XLSX and Share sit under one **Export** button; on a phone each table row is a card; the fallback text box shows only after a failed copy.
- **Project sheet**: **Save and restore** comes first, the **Tier** is folded; while the plan is at risk the backup status stands out with ⚠. The backup reminder shows on the start page too.
- **Undo and redo**: after an undo an “Undone · Redo” bar appears (Ctrl+Z, Ctrl+Y and the menu too), with every tool.

## 0.9.3 – 2026-12-06

Usability fixes from the review:

- **Bigger buttons**: every button, chip and switch is at least 44 px high (top bar, selection bar, Lasso/Snap, list filters and exports, menu items), easier to hit on a phone.
- **Delete set apart, with Undo**: in the selection bar × moved to the start and Delete to the end; after deleting, “N items deleted · Undo” appears.
- **Warning badge**: ⚠ and the count when there are warnings; a green ✓ when there are none.
- **Language switch in the ⋯ menu** (English / Magyar), leaving more room in the top bar for the area name.
- **Area cards**: buttons and tags wrap instead of running off the card; “Save as template” asks for the name on the card, not in a pop-up.
- **More readable plant codes**: the code colour always has at least 4.5:1 contrast on the plant colour.
- **Idea generator**: tabs and plant list read correctly with a screen reader.
- Tapping the plan no longer shows an orange frame (keyboard focus is still shown).

## 0.9.2 – 2026-12-05

- **No more “Something went wrong” after an update**: when an old, still open app cannot find a part of itself after a new version was uploaded, it saves the plan and reloads once, and the new version starts. If that does not help, it says “A new version is available” or “No internet connection”, without offering to remove the plan.

## 0.9.1 – 2026-12-05

- **+ New project** asks for the project's name first (suggesting “My garden 2”, “My garden 3”…), so the name goes to the project, not to an area.
- **Continue** moved above the project list as a smaller bar with its own style (“Continue: project › area”), so it is not mistaken for a project.

## 0.9.0 – 2026-12-05

- **Project-centred start page**: the start page lists only projects; areas show on the project's own page and are created there (empty, from a template or from an example plan). A project can hold several areas.
- The start page has three clearly separate blocks: **Your projects**, **Example plans**, **Templates**. An example becomes a new project from the start page, and a new area from a project page.
- **Own templates**: save an area as a template in the Areas window (size, shape, facing, soil, limits, elements; no plants). Offered for new areas and new projects; rename or delete them.
- **Surfaces and Objects**: the Elements tool splits into two groups. Surfaces: lawn, paving, path, gravel bed and the new **mulch**. Objects: wall, fence, window, tap, manhole, well, pond, shed, compost bin, rain barrel, raised bed, tree, walnut, bench, other.
- **Element colour**: give any element its own colour in Details; it is saved with the plan and shows on the plan, in images and in the 3D visualisation.
- After drawing an element, a drift, a row, a curve or a lawn strip, the app switches to the **Select** tool.
- A **house** icon at the top left leads back to the projects.
- New projects open in the **concept plan** view (plant drawings); the concept plan is available in every tier.
- The lawn strip hint is corrected: plants may go on it.

## 0.8.1 – 2026-12-04

- The start page shows the current version number below the terms of use, and opens these release notes in one click.

## 0.8.0 – 2026-12-04

- **3D visualisation from the plan**: **Make the visualisation** in the Visualisation window draws the variant on the plan as an aerial view, computed from the plan data. Every plant in its place, each species with its own form and colour, with a fence, dimension lines and a title block; free-shape areas too. Download as PNG, PDF (with the full plant list) and manifest.json. Works on phones and offline.
- **Prices hidden by default**: switch them on in *Menu → View and layers → Show prices*. When off, no price appears in the list, the totals, the exports, the print or the ChatGPT brief; the data keeps them.
- **Structured ChatGPT brief**: role, site, plant table (every plant with id, species and coordinates), species, style, camera, prohibitions and a verification block with the plan's real plant count.
- **New example plan**: “Curving front-garden bed”, with a free-shape area (eleven example plans in all).
- **Start page**: your areas below the project list, as drawn cards in a row you can swipe.
- The outdoor bench label is easy to read; plants on a lawn strip no longer get a warning.
- Guide: fresh screenshots in Hungarian and English; chapter 16 is now “Visualisation (3D and ChatGPT)”.
- Closed testing on Cloudflare (guide and upload command); the nursery server starts without settings in development.

## 0.7.0 – 2026-11-06

- **Several projects** on the device (Continue button, copy, rename, delete); images stored separately, once.
- **Tiers**: Basic, Advanced and Pro in one app; locked features show a lock.
- **Simple mode** and **larger text**; rarely used actions in the ⋯ menu; tree crowns as outline, transparent or filled.
- Example plans fitted to your own garden size.
- **171 species**: roses, fruit, vegetables, herbs; edible, native and bee-friendly marks; sowing, planting-out and harvest calendar; guide prices with a date.
- Pro: PDF with your own header, **nursery catalogue** from a server (species, pot sizes, prices, stock; offline too), nursery admin page.
- Feedback from the app; anonymous statistics only with consent.
- Faster start (smaller start-up bundle).

## 0.6.2 – 2026-11-03

- Help button on the start page; English is the default language (following the browser).

## 0.6.1 – 2026-11-02

- Wikipedia photos off by default; safer share links; security headers; GDPR privacy notice with a contact e-mail; notice about what is sent to ChatGPT.

## 0.6.0 – 2026-11-02

- Ten planted example plans on the start page (Mediterranean, château, country yard, alpine, English, Japanese, prairie, shade, modern, round pollinator garden).

## 0.5.0 – 2026-11-02

- Round and oval areas; 146 plant pictograms (side and top view); concept plan mode; preferred plants in the idea generator.

## 0.4.0 – 2026-10-31

- New name and identity: **Planterra**. Start page (new area, your areas, templates); the logo leads home; the plan always shows the chosen variant; default names follow the language.

## 0.3.0 – 2026-10-30

- Persistent storage and backup reminder; legal pages; security hardening; location and climate; data checks; quick actions.

## 0.2.0 – 2026-10-30

- Idea generator with mixed planting and extra spacing; visualisation with ChatGPT; dark mode; bilingual interface; elements toolbar; variant tree; plant replacement; info card with photo; in-app help.

## 0.1.0 – 2026-10-29

- First version: areas, plant list, drifts, rows and curves, rule checks, plant list and ordering, season view, variants, schedule, export (PDF, PNG, SVG, JSON, read-only link); installable and works offline.
