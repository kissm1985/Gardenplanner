# Planterra – user guide

Planterra is a planting planner for phones and computers. You draw the garden from above, to the centimetre, and the app:

- checks the rules of the area (height, toxic plants, walnut zone, spacing and so on);
- works out how many plants you need and what they cost;
- shows the garden in every season;
- builds a planting schedule.

All data stays on your own device, there is no sign-up, and after the first visit it also works offline. (Except where you ask for it: anonymous statistics and the Pro tier’s nursery catalogue, see chapters 19–20.)

**Contents**

1. [First start](#1-first-start)
2. [The screen](#2-the-screen)
3. [Areas](#3-areas)
4. [Fixed elements: lawn, paving, wall, tree…](#4-fixed-elements-lawn-paving-wall-tree)
5. [Placing plants](#5-placing-plants)
6. [Selecting, editing, replacing](#6-selecting-editing-replacing)
7. [Plant info and photo](#7-plant-info-and-photo)
8. [Warnings](#8-warnings)
9. [Plant database and filters](#9-plant-database-and-filters)
10. [Variants](#10-variants)
11. [Idea generator](#11-idea-generator)
12. [Season view](#12-season-view)
13. [Plant list, ordering, cost](#13-plant-list-ordering-cost)
14. [Planting schedule and care](#14-planting-schedule-and-care)
15. [Saving, printing, images](#15-saving-printing-images)
16. [Visualisation (3D and ChatGPT)](#16-visualisation-3d-and-chatgpt)
17. [Installing on the phone, offline use](#17-installing-on-the-phone-offline-use)
18. [Tips and FAQ](#18-tips-and-faq)
19. [Projects, tiers, simple mode](#19-projects-tiers-simple-mode)
20. [Nursery catalogue (Pro)](#20-nursery-catalogue-pro)

---

## 1. First start

<img src="img/en/01-kezdo.png" width="280" align="right" alt="Start screen">

The app opens with the **start page** every time, and the **house** icon at the left of the top bar brings you back to it at any time. The start page has three clearly separate blocks:

1. **Your projects**: the projects stored on this device (one project = one garden). The dashed **↩ Continue: project › area** bar above the block is not a project but a shortcut: it opens the area you edited last. Tap a project to open its **project page** (see below). **+ New project** first asks for the project's name (suggesting “My garden 2”, “My garden 3”…, which you can change), and **Create project** takes you to its page. Areas are neither created nor listed on the start page: they always belong to a project.
2. **Example plans**: eleven finished, planted plans for inspiration, each with a small drawing: *Mediterranean garden, Château garden, Country yard, Alpine rock garden, English garden, Japanese garden, Prairie garden, Shade garden, Modern city garden, Round pollinator garden, Curving front-garden bed* (the last one has a free shape). On the start page a tap makes it a **new project** with its planted **Plan A** and design notes; then change it freely. They use built-in species only, at the recommended spacing; a species you deleted from the database comes back.
3. **Templates**: empty areas with ready sizes and elements, no plants:
   - **House-side strip**: a 120 × 1200 cm gravel strip between the house wall and the pavement, for plants up to 50 cm;
   - **Garden with lawn strip**: 500 × 1200 cm, a curved lawn strip in the middle, beds on both sides, a walnut tree next door;
   - and **your own templates** (marked *own*, see [chapter 3](#3-areas)).

   On the first start tick the built-in templates and use **Start with the chosen templates**. Later a tap on a template starts a new project with it.

<img src="img/en/01b-projektoldal.png" width="280" align="right" alt="Project page with its areas">

**Project page**: the project's name (**Rename**), its **Areas** as cards (a small drawing of the plan, size and plant count; tap to open), and below them three ways to a new area: **+ New area** (empty; name, size, facing, sun; a rectangle, a circle or a free shape, see [chapter 3](#3-areas)), **New area from a template** and **New area from an example plan** (here the example becomes a new area of the project). **‹ Projects** takes you back to the project list.

At the bottom of the start page, below the terms of use, you see the **current version number**; tap it to open the **release notes** (what changed in each version).

At the top right of the start page the **?** button opens this guide, and you can switch to Hungarian and to dark mode; later in the **⋯** menu of the top bar (**English / Magyar**, **Dark mode**). When you switch language, the names the app gave also switch (e.g. *Kerítés → Fence*, *Házoldali sáv → House-side strip*, *A terv → Plan A*); names you typed yourself stay as they are. The app starts in English by default; the device remembers the language you choose.

The first time, a short three-step introduction shows the most important buttons. You can see it again with **⋯ → Show the intro again**.

<br clear="right">

## 2. The screen

<img src="img/en/03-terv.png" width="280" align="right" alt="The planner">

**Top bar**

- **House**: back to the start page (projects, example plans, templates).
- **Project name: “…” / Area name ▾**: the project’s name in small type on top, the area’s name below it (on a phone the project’s name leads the data row below instead, as it would not fit here); tap to switch between areas and create new ones here. Below it, on its own row: the size of the area, the number of plants, **Facing: …** (e.g. *Facing: south*) and **Sun: …** (e.g. *Sun: until 13:00* or *Sun: part shade*).
- **↶ / ↷**: undo and redo (up to 100 steps). On a computer **Ctrl+Z** and **Ctrl+Y** work too. After an undo, “*Undone* · **Redo**” shows for a few seconds, so one tap brings the step back.
- **◫ View**: the **Common** switches first (plants, dimensions, grid, warnings, snap, photos, plant size), then, folded, **Advanced: more layers** (background, spacing circles, fixed elements, juglone zone, camera), then the **plan style** (standard or concept plan, see below), **appearance** (automatic, light, dark), **language**; the plant database, fixed elements, idea generator and schedule open from here as well.
- **? Help**: this guide, inside the app, offline too. It opens at the chapter for the tool in use, as a panel: the lower half of a phone screen, the right side on a computer, so the plan stays visible and usable while you read. **Esc** or **×** closes it. At the top, **Search the help** finds text (case and accents do not matter): results are listed by chapter with a short excerpt, a tap jumps there, and the matches are highlighted in yellow in the text. Works offline too.
- **⋯ Project**: save, load, images, print. **⋯ Visualisation**: 3D image and ChatGPT brief (see [chapter 16](#16-visualisation-3d-and-chatgpt)).
- **Round badge**: **⚠ and the number of warnings** (red when there is an error); a green **✓** when all is fine. Tap it for the list.

**Plan style** (*View → Plan style*, or in ⚡ quick actions):

- **Standard**: every plant is a coloured disc with its species code (e.g. purple coneflower = pink disc marked “EC”). The list and the legend use these.
- **Concept plan** (the default for new projects, in every tier): each plant shows the species’ top-view drawing, sized by its mature spread; drifts keep their “code × count” label. Image exports follow it. The season view shows the monthly colours in both styles. If coloured symbols show on a concept plan anyway, the *View and layers* window says why: the Season tool is on, or the plant has no drawing (an own plant, a changed code) – pick one in its *Pictogram* field.

**Quick actions (⚡)**: on the right of the plan, above the zoom buttons. A searchable list of every feature (e.g. “replace”, “image”, “backup”), and the **steps of a first plan** checklist: area, fixed elements, plants, fixing errors, a variant, the list, a backup. The search comes first; tap anywhere on a step’s row to start it. Done steps tick themselves. On a computer **Ctrl+K** opens it too.

**Keyboard shortcuts**: *Menu → Keyboard shortcuts*, or the **?** key on a computer. Hovering over the zoom and undo buttons also shows their key.

**With a screen reader**: the plan’s elements cannot be read one by one, so the app adds a text summary beside the plan (the area’s name, the number of plants and species, the count per species); the full list is in the *List* tool.

**The plan**

- **Zoom**: pinch with two fingers; on a computer use the mouse wheel or the **+ / −** buttons at the bottom right.
- **Move**: drag with one finger on an empty spot, or with two fingers.
- **Fit**: double-tap or the **⤢** button shows the whole area.
- **Rulers**: along the edges, in metres. The area’s extent is shaded on them; the marks outside the area are fainter.
- **Variant button**: top right (e.g. “Plan A ★ ▾”), opens the variants.

**Windows**: settings open in windows. Close one with the **×** in the header, by pulling the header down, or by tapping the dark background. The **?** in the header opens the help chapter for that window.

**Bottom toolbar**

| Tool | What it is for |
|---|---|
| **Select** | select, move and edit elements |
| **Plant** | place single plants |
| **Drift** | fill an area with one species |
| **Row** | plant along a straight line or a curve |
| **Surfaces** | lawn, paving, path/walkway, gravel bed, mulch |
| **Objects** | wall, fence, window, tap, manhole, well, pond, shed, compost bin, rain barrel, raised bed, tree, walnut, bench, other |
| **Season** | the garden’s colours month by month |
| **List** | plant list, ordering, cost, schedule |

<br clear="right">

**On a computer (a window wider than 1100 pixels)** the layout has three columns:

- **on the left** the toolbar, upright, with the names;
- **in the middle** the plan;
- **on the right** a fixed panel that follows the tool: the palette for **Plant**, **Drift** and **Row** (the plant cards in rows), the elements for **Surfaces** and **Objects**, the season buttons and the month slider for **Season**, and for **Select** the selection’s actions (Copy, Split, Replace, Delete) together with its details, without a pop-up window. For a selected fixed element (wall, lawn, tree…) the same place shows its type, label, colour, position and size, with **Delete** and **Done**. With nothing selected the panel shows the warnings.

Windows (View, Project, Warnings, Help…) open in this right-hand column, so they do not cover the plan, and the plan and the tools stay usable beside them; **Esc** or **×** closes them. The **List** uses the whole middle. On a phone and in narrower windows (a tablet held upright, for example) everything stays as described above.

<img src="img/en/03b-asztali.png" width="640" alt="Desktop layout: the tools on the left, the plan in the middle, the selected drift’s actions and details on the right">

## 3. Areas

<img src="img/en/11-teruletek.png" width="280" align="right" alt="Areas">

A project can have several areas (e.g. front garden, side strip, back garden). New areas are always made inside a project: on the project page (see [chapter 1](#1-first-start)) or in the planner. Tap the **area name** to open the list:

- **Tap an area’s name** to switch to it.
- **Edit**: name, size, facing, sun, soil and limits.
- **Edit shape**: drag the corners of the area on the plan.
- **+ Lawn strip**: draw a lawn on this area (see [chapter 4](#4-fixed-elements-lawn-paving-wall-tree)).
- **Save as template**: type the template's name in the field that opens on the card, then **Save template**. The area's size, shape, facing, sun, soil, limits and fixed elements (no plants) are saved as your own template. Own templates stay on this device, are offered in every project, for new areas and new projects; rename or delete them from their ⋯ menu (areas made from them stay).
- **Delete**: undo brings it back.
- **+ New area** or **From a template** (built-in and own): add an area to this project.

**New area details**

- **Name**
- **Shape**:
  - **rectangle**: enter the width and length in cm;
  - **circle / oval**: the width is the diameter; set a different length for an oval. *Edit shape* later turns it into a free shape;
  - **free shape**: you draw it on the plan. Tap the corners one after another, then tap the first point again or press **Done**. While drawing, side lengths show in cm; **Back** removes the last point.
- **Facing and sun**: give the sun as text, e.g. “until 13:00”, “until noon”, “all day”. From this the app works out whether the spot is sunny, part shade or shade; you can override it with *Light for the rules*.
- **Area type**: perennial bed, gravel/rock garden, shade bed, edging, patio with pots. It affects the mulch advice and the idea generator.
- **Soil**: sandy, loam, clay, chalky, acidic, poor. If set, the app tells you when a plant prefers another soil.
- **Detailed conditions** (folded; its header shows how many are set): the *Light for the rules* override, the limits and the notes.
- **Limits**:
  - maximum height;
  - *No thorns*;
  - *Non-toxic only* (for children and pets);
  - maximum number of trees;
  - a limit per species (e.g. “LA: 12”);
  - drip irrigation and bed cover (these affect the care advice).

**Changing a shape**: *Edit shape*. Drag the corners. The dot in the middle of a side adds a corner; **Delete corner** removes the selected one.

<br clear="right">

## 4. Fixed elements: lawn, paving, wall, tree…

<img src="img/en/10-elemek.png" width="280" align="right" alt="Surfaces toolbar, drawing a lawn">

Fixed elements are not plants but part of the plan: the rules and the idea generator take them into account. The bottom toolbar has them in two groups: **Surfaces** and **Objects** each open a row under the plan. (On a phone the buttons read *Surface* and *Object*.)

**Surfaces**

| Element | How you draw it |
|---|---|
| **Lawn strip** | Tap its corners, then *Done*. Plants may go on it (e.g. a tree or bulbs in the grass) without a warning; the lawn does not count towards the bed area. |
| **Paving, Gravel bed, Mulch** | Drag out the rectangle; a tap places one of the default size. |
| **Timber deck, Concrete, Driveway, Grass paver, Artificial turf, Sandpit** | Drag out the rectangle; a tap places one of the default size. |
| **Wildflower meadow, Rock garden, Rain garden** | Drag out the rectangle. These can be planted. |
| **Path, Stepping stones** | Drag along the line; it follows the longer direction. |

**Objects**

| Element | How you draw it |
|---|---|
| **Fence** | Drag along the line; it follows the longer direction. |
| **Pond, Shed, Raised bed, Pergola** | Drag out the rectangle (the pond becomes an oval); a tap places one of the default size. |
| **Tap, Manhole, Well, Compost bin, Rain barrel, Bench, Table and chairs, Fire pit, grill, Garden light, Bird bath, Other** | Tap the plan where it should go. |

**Gravel beds**, **mulch**, **raised beds**, **wildflower meadows**, **rock gardens**, **rain gardens** and the ground under a **pergola** can be planted. A plant on paving, a path, deck, concrete, driveway, grass paver, artificial turf, sandpit, pond, well, shed, compost bin, rain barrel, bench, table, fire pit, light, bird bath, tap or manhole gets a warning, and the idea generator and zone fill leave them free.

**Wall, Window, Tree, Walnut**: since 0.12.0 these are no longer offered for new elements. Older plans, templates and examples keep them: they are drawn, can be edited, and the rules still use them. Plant trees and walnuts **as plants** (e.g. *Juglans regia*).

**After placing**, the app switches to the **Select** tool by itself and the new element stays selected: drag it, resize it, or edit it with **Details**. For another element tap **Surfaces** or **Objects** again. (Likewise after a drift, a row, a curve or a lawn strip, Select is active; after single plants the Plant tool stays, so you can place several in a row.)

**Selecting and changing elements**

- Tap any element to select it. Its name, **Details** and **Delete** appear at the bottom. On a computer, in a wide window, the details open straight away in the right-hand panel instead.
- Small elements (tap, manhole, well, bench, tree…) can be dragged straight away. Large ones (wall, fence, paving, lawn, pond, shed, path, mulch…) **only move once selected**, so scrolling the plan does not shift them by accident.
- Drag the **handle** at the selected element’s corner to resize it (for a tree, its crown radius).
- **Details** sets the type, label, **colour**, position and size to the centimetre. The colour is saved with the plan and shows on the plan, in image exports and in the 3D visualisation; **Default colour** brings back the type's own colour.
- Trees are selected by their trunk, so elements under the crown stay reachable.
- A lawn’s shape can be changed later: *List → lawn strip → Edit the shape on the plan*.
- **List** shows all elements; for a lawn also its area in m², handy for seed or turf.

**Walnut and the juglone zone**

Walnut roots release juglone, which harms many plants. A **walnut planted** on the plan (*Juglans*, e.g. JG) marks the zone itself, and so does a *Walnut* element in an older plan. The zone radius is set in the *Fixed elements* list (15 m by default). Inside the zone the app flags species whose juglone tolerance is undocumented or sensitive.

**Background image**

In the *Fixed elements* list you can also put a **background image** (photo or drawing) under the plan. Set the scale by marking two known points. The opacity can be changed, and it can be hidden under *View → Layers*.

<br clear="right">

## 5. Placing plants

<img src="img/en/02-paletta.png" width="280" align="right" alt="Plant palette">

With the **Plant**, **Drift** and **Row** tools the **plant palette** appears at the bottom:

- **Search** by name, Latin name or code (e.g. “lavender”, “Salvia”, “LA”);
- **Filters** narrows by toxicity, height, spread, light and soil (see [chapter 9](#9-plant-database-and-filters));
- hovering with the mouse, or pressing and holding on a phone, shows the plant’s **info card**;
- the **▾** button collapses the palette.

Every plant has a two-letter **code** and its own colour (e.g. LA = lavender). That is how you recognise it on the plan and in the lists.

**Single plant** (*Plant* tool): tap a plant in the palette, then the plan. You can also drag it up from the palette onto the plan. A card shows the height (↕) and spacing (↔), in metres for trees; when the row’s right edge fades, more plants follow to the side.

**Drift** (*Drift* tool): pick a plant, then draw around the area with your finger. The app fills the drift at the right spacing and shows the count. At the top choose a **staggered** (more natural) or **grid** layout.

**Row** (*Row* tool):

- **Straight**: drag a line, or tap both ends.
- **Curve**: trace the line with your finger.

Plants are placed at even spacing along the line; the count is automatic.

**Snap to grid**: aligns to a 10 cm grid. Its button is at the top, and it can also be switched in the *View* menu.

<br clear="right">

## 6. Selecting, editing, replacing

<img src="img/en/05-kijeloles.png" width="280" align="right" alt="Selection bar">

With the **Select** tool:

- **Tap** a plant or drift to select it.
- **Shift/Ctrl + click**: select several on a computer.
- **Lasso**: switch it on at the top left of the plan and draw around the elements to select; while it is on, a line reminds you what to do.
- **Drag**: moves the selection.
- **Corners of a drift or row**: drag them to reshape it; the count updates as you go.
- **Spread**: a selected single plant shows a dot on its right edge. Drag it to make the crown bigger or smaller (e.g. for an older, larger specimen); the plan shows the diameter while you drag. The size can also be typed in cm under *Details*, and **Back to species size** resets it. It only affects that one plant, not the species; the spacing rule uses the new size.

The bar under the selection:

- **×** (at the start of the bar): clear the selection.
- **Details**: species, status (*needed, ordered, have it, planted*), note. For drifts and rows the **spacing** and the desired **count** can be set here too; from a count the app works out the spacing.
- **Copy**: a slightly shifted copy of the selection.
- **Split** (drifts and rows): splits the drift or row into single plants. They stay in place but can then be moved, deleted or replaced one by one. By default every drift and row stays in one piece; split only when you want to handle plants individually.
- **Replace**: replace all of this species with another (see below).
- **Delete** (at the end, set apart from the others): after deleting, “*N items deleted* · **Undo**” shows for a few seconds; one tap brings them back. The **Delete** key works the same way.

### Replacing a species everywhere

If you don’t like a species (e.g. the one chosen for the hedge), replace it with another in one step. Available from the **Replace** button of the selection bar, from *Details*, or from the variants with **⇄ Replace plants**.

1. **Replace this**: the species to replace (pre-selected when started from a selection).
2. **Replace with (one or more plants)**:
   - tap one or more species; tap again to remove;
   - **similar types** come first (a hedge for a hedge, a shrub for a shrub), similar heights first among them;
   - a ⚠ shows why a species does not suit the area.
3. **With several plants** the app mixes them at random:
   - **share**: set for each chosen species (e.g. 2 : 1). Counts follow it exactly, only the order is random;
   - **per plant**: drifts and rows are split into single plants, and each spot gets one of the species at random. For example, 100 cherry laurels become 50 red-tip photinias and 50 forsythias, mixed. Plants keep their old spots; if the new ones are bigger, warnings show where it gets too dense;
   - **per item**: a whole drift or row gets one species.
4. **Where**: only in the edited variant, in every variant of the area, or in the whole project.
5. **Spacing**: by default the remaining drifts and rows take the new plant’s spacing, and the count is recalculated.
6. The preview shows the result; **Replace** does it. Undo brings everything back.

<br clear="right">

## 7. Plant info and photo

<img src="img/en/04-infokartya.png" width="280" align="right" alt="Info card">

Hover over a plant on the plan or in the palette, or hold your finger on it for half a second on a phone. The **info card** appears (on a phone at the top of the plan, so your finger does not cover it; the next tap closes it):

- photo;
- common and Latin name;
- height, spread, spacing;
- light, water and soil needs;
- flowering time and colour, foliage colour, winter interest;
- toxicity, thorns, juglone tolerance;
- on the plan also how many plants are in that drift or row, and their status.

**Photos**

- **Turning them on**: they are off by default, because Wikimedia sees your IP address when the app looks them up. Turn them on under *View → Plant photos from Wikipedia*, or with **Turn on Wikipedia photos** on a plant’s page.
- **Source**: the app downloads them from Wikipedia/Wikimedia Commons by the Latin name. The author and the licence are shown under the image.
- **Offline**: after the first load the photo is stored on the device and shows without internet.
- **Species, not cultivar**: Wikipedia usually has a photo of the species rather than the exact cultivar.
- **Own photo**: for a different picture, upload your own or give an image link on the plant’s page.
- **Turning it off**: in the same place, *View → Plant photos from Wikipedia*.

**“To check” data**

If the card shows this label, some of the plant’s data (e.g. toxicity, juglone tolerance, price) comes from an uncertain source. Check it before buying.

<br clear="right">

## 8. Warnings

<img src="img/en/06-figyelmeztetesek.png" width="280" align="right" alt="Warnings">

The app checks the plan all the time and marks problems on the plan with ⚠. It watches:

- **height**: the plant is taller than the area allows;
- **thorns, toxic**: if the area asks for no thorns or non-toxic plants;
- **juglone**: a sensitive or undocumented species in the walnut zone;
- **spacing**: a drift or row that is too dense, or plants overlapping;
- **outside the area**: the plant is outside the area;
- **lawn**: a plant on the lawn strip;
- **tap, manhole, paving**: the plant covers it; **window**: a tall plant in front of a window;
- **species limit, number of trees**;
- **light, water and soil needs**: unsuitable for the spot, or plants with different water needs side by side.

Tap the round number in the top bar to open the **list**. Tapping a warning jumps to it and selects the plant. If something is a deliberate exception, **Mute** it; muted warnings stay visible at the bottom of the list.

<br clear="right">

## 9. Plant database and filters

The database has 215 species: perennials, grasses, ground covers, shrubs, hedge plants, spreading evergreens, trees, fruit, vegetables, herbs, bulbs and Mediterranean container plants. Open it with *View → Plant database*, or the **Database** button in the palette.

- **Pictograms**: all 215 built-in species have a side-view and a top-view drawing. The side view shows in the palette, the database, the pickers and the info card (with the code), the top view on the plan in concept plan mode. An own plant can use a similar species’ drawing (*Pictogram* field).
- **Edit**: tap a plant to change any of its data: name, code, size, spacing, needs, flowering, colours, price, pot size, photo, pictogram, notes. Tap the “to check ✓” label to mark that you have checked it. Each plant has an English and a Hungarian name and texts; the other language is in the box at the bottom.
- **+ New plant**: add your own plant; the code is suggested from the name.
- **Data check**: on a plant’s form you can give the **data source** and the **last checked** date; *All checked* clears every “to check” mark. **List of values to check (CSV)** collects the values still to check, per species and field, with an empty “correct value” column for an expert review.
- **Toxicity**: for information only, not medical or veterinary advice; check it in a reliable source before planting near children or pets. The filter, the info card and the area’s “Non-toxic only” limit say so too.
- **Import and export**: JSON and CSV. Texts starting with `=`, `+`, `-` or `@` get a leading apostrophe so Excel does not run them as formulas; it is removed again on import. The CSV can be edited in Excel or Google Sheets and loaded back.

**Filters** (shared by the palette and the database):

- **toxic**: non-toxic / toxic / unknown;
- **height** and **spread**: from cm to cm;
- **light**: sunny, part shade, shade;
- **soil**;
- **thorns**, **juglone tolerance**, **flower colour**.

## 10. Variants

<img src="img/en/14-valtozatok.png" width="280" align="right" alt="Variant tree">

An area can have several plans (Plan A, Plan B, ideas) that you can compare. The **variant button** at the top right of the plan opens the variant **tree**.

**The variant on the plan is the chosen one (★)**: the plant list, schedule, printout and shared link come from it. **Opening** another variant chooses it.

**Working with the tree**

- **Open**: edit that variant.
- **⋯** at the end of a row: *Copy*, *Rename*, *Move*, *Delete*.
- **Copy**: the copy goes under its original.
- **+ Folder**: group variants. **Move** puts an item under any folder or variant, or at the top level.
- **▾ / ▸**: collapse branches; when collapsed it shows how many variants are inside.
- Deleting a folder or variant moves what is below it up one level.
- **Compare**: two variants side by side with the difference in plants, cost and warnings.

<br clear="right">

## 11. Idea generator

<img src="img/en/12-otletgenerator.png" width="280" align="right" alt="Idea generator">

Not sure where to begin? Ask for an idea. Open it from the variants with **✦ Generate an idea**, or *View → Idea generator*. There are two modes at the top:

- **Whole area → new variant**: the app picks species that suit the area (see below);
- **Selected region, my own list**: you give the plants and they go into a region you mark on the plan (see [Filling a selected region from your own list](#filling-a-selected-region-from-your-own-list)).

### Whole area → new variant

0. **Preferred plants** (optional): search and tap species from the catalogue. The list shows the first few matches; **More** loads further ones. With a choice, the idea is made **from these only** (taller ones at the back, lower in front); the colour scheme and the kinds do not apply then. If a species is left out (e.g. not advised in the walnut’s juglone zone, or it does not fit), the idea’s notes name it.
1. **Colour scheme**: *Surprise me*, or purple–silver, warm yellow–burgundy, white–blue–green, pink–purple.
2. **Detailed conditions: kinds, density** (folded; its header shows how many you changed): **Which kinds of plants** (see the table), and the **Variety and density** part:
   - **Mixed planting**: species alternate plant by plant instead of drifts, and no two of the same plant go side by side;
   - **Extra distance between plants (cm)**: added to the recommended spacing, so plants go further apart (0 = the recommended spacing).

   Kinds:

   | Kind | Where it goes |
   |---|---|
   | Perennials, Grasses, Ground covers | in repeated drifts, lower ones in front |
   | Shrubs | one by one, in rhythm |
   | Hedge | in a row along the back edge (wall or fence side) |
   | Trees | evenly spread, with free space around them |

   The number next to each kind shows how many species qualify for this area. Kinds with none can’t be chosen (e.g. a hedge in a strip limited to 50 cm).
3. **Generate an idea**: the composition goes into a new variant (*Ideas* folder); the existing plan does not change.
4. **Again**: draws a new one into the same variant. **New idea in a new variant**: makes another one next to the old one.

**What the generator takes care of**

- only species that suit the area’s light, limits and soil;
- it avoids the lawn and paving;
- it chooses juglone-tolerant species in the walnut zone;
- flowering from spring to autumn and something for winter.

The rule engine checks the result straight away. After that you can edit the variant like any other.

<br clear="right">

<img src="img/en/13-otlet-terv.png" width="280" alt="A generated idea in the garden with the lawn strip">

### Filling a selected region from your own list

1. In the idea generator choose the **Selected region, my own list** tab.
2. **From these plants**: search and tap species (up to 12). Each can get a **share**.
3. **Layout**:
   - **mixed**: species mix plant by plant at random, like a natural bed or meadow;
   - **in small groups**: 5–9 plants of one species together, groups alternating at random.
4. **Density**: *denser*, *by spacing* or *looser*.
   - **No two of the same plant side by side** (mixed layout only): if the species drawn is already next door, another one is used.
   - **Extra distance between plants (cm)**: for sparser planting.
5. **Remove the plants in the region first**: if ticked, the new filling replaces the old plants; otherwise the app avoids what is already planted.
6. **Mark the region on the plan**: tap its corners, then **Done**. The app fills it right away.

Plants are placed keeping their spacing; they avoid the lawn, paving, taps and manholes, and stay inside the area. The result goes into the **edited variant**, and the count per species is shown.

- **Again, same place**: refills the same region with a new random layout; the previous filling disappears.
- **Undo**: every filling can be undone in one step.
- **Warnings**: your own list is not filtered by the area’s conditions, so if a species does not suit the spot (e.g. too tall, not for sun), the warnings say so.

## 12. Season view

<img src="img/en/09-negy-evszak.png" width="280" align="right" alt="Four seasons side by side">

With the **Season** tool the plan shows the plants’ real colours:

- **Spring, Summer, Autumn, Winter** buttons or the month slider: see what flowers, what the foliage looks like, what stays in winter. In winter the faded, smaller marks are plants with no leaves or cut back; the line under the plan names them;
- **4 seasons side by side**: all four seasons at once, to compare.

An image (PNG/SVG) made from the season view uses that month’s colours.

<br clear="right">

## 13. Plant list, ordering, cost

<img src="img/en/07-lista.png" width="280" align="right" alt="Plant list">

The **List** tool totals **the plan on screen** (which is also the chosen variant; the header shows its name). *Combined* adds up the plan on screen of every area.

- **Planting**: how many plants go in the ground.
- **Order**: how many to order, with a **spare**. The spare % can be set (that much more to replace plants that fail); trees get none.
- **Estimated cost**: hidden by default. Switch prices on with **Show prices** at the top of the list (or in *Menu → View and layers → Show prices*); then the list, the totals, the exports and the print show them. Prices marked “est.” are estimates, “shop” ones come from real offers. The browser remembers the setting.
- **Sorting and filtering**: tap any column header for ascending order, again for descending. The status filter (*all, needed, ordered, have it, planted*) is in the **Status** column header. On a phone two drop-downs sit above the cards: **Sort** and **Status filter**. At the top: *Combined* or per area.
- **Status**: can be set for a whole species at once in the table.
- **Copy as text**: for messages and e-mail.
- **Export** button: it holds **Copy as table (Excel)** (pastes into the right columns), **CSV**, **XLSX** (download a file) and **Share** (the share menu on phones).
- **On a phone** each row of the table shows as a card, so there is no sideways scrolling.
- **← Back to the plan**: in the list header; takes you to the plan (Select tool), the plan does not change.

<br clear="right">

## 14. Planting schedule and care

Open it with **Planting schedule and care →** at the top of the *List* (or *View → Schedule and care*).

- **Schedule**: made for the next autumn planting period (20 October – 3 November), no dates to enter; a period saved by an older version and its ticks are kept. The app splits the work into days based on the area:
  - soil preparation;
  - drip line and fabric, if ticked for the area;
  - trees first, then perennials by species;
  - mulching, watering in;
  - a spare day for rain or late delivery.

  Tasks can be ticked off; **Copy the schedule as text** gives a text ready to share.
- **Care calendar** for the Hungarian climate (national average; the frost notes use it too, about 15 April and 25 October): month by month, the tasks for the species in the plan (e.g. cutting back lavender, combing out grasses, watering young trees in drought).
- **Mulch advice**: light 4–8 mm gravel around drought-tolerant plants, bark elsewhere, with the recommended depth.

## 15. Saving, printing, images

<img src="img/en/16-projekt.png" width="280" align="right" alt="Project menu">

**Automatic saving**: your work is saved on the device after every change; there is no “Save” button.

The **⋯** (Menu) button in the top bar → **Project: save, print**:

- **Project name**
- **Full backup (JSON)**: the whole project in one file. Use it to move to another device; it is also your backup. On a computer (Chrome, Edge) you can pick the folder too. Above it you see when you last backed up and whether the browser keeps the plan permanently. **Load from JSON** restores it (it replaces the current plan); the file is checked first, and a broken or oversized backup is refused.
- **Backup reminder**: once there is something to lose and you have not backed up for a week (or ever), a bar below the top bar and on the start page says so. **Save to file** or **Later** (quiet for 3 days). In the *Project* sheet **Save and restore** comes first; when the plan is at risk, the backup status is highlighted with ⚠.
- **About**: version, author, **Legal information and privacy** (terms of use, privacy notice, data sources) and the **open-source licences**.
- **Print and export** (one block):
  - **Image of the plan**: **PNG** or **SVG**, optionally **with a legend** (code → plant name, Latin name, count).
  - **Print / save as PDF**: A4, portrait or landscape. One page per area: plan view, four seasons, plant list, warnings, with a summary at the end. Save as PDF from the browser’s print dialog (“Save as PDF”).
- **Show the intro again**

<br clear="right">

## 16. Visualisation (3D and ChatGPT)

<img src="img/en/18-latvanyterv-3d.png" width="280" align="right" alt="3D visualisation from the plan">

The **Visualisation** window makes two kinds of visualisation:

- **3D visualisation from the plan**: **Make the visualisation** draws the variant on the plan as an aerial view computed from the plan data (not a photo, not an AI image): every plant in its place, each species with its own form (tree, conifer, grass, flower spike, cushion, shrub) and colour, a fence along the edge, dimension lines and a title block. It works for free-shape areas too. Download it as **PNG** (2400 px wide), **PDF** (A4 landscape: the image, the species summary and the full plant list with id, species and coordinates) and **manifest.json** (per plant: id, species, required and actually created position). It works on phones and offline.
- **Visualisation with ChatGPT**: the app writes a detailed description and a plan from which an image AI can draw a realistic picture (see below).

<br clear="right">

<img src="img/en/17-chatgpt.png" width="280" align="right" alt="Visualisation with ChatGPT">

**Opening it**: **⋯ → 🖼 Visualisation** in the top bar, or the **🖼 Visualisation** button in the **Variants** window. It is made for the variant being edited on the plan. The ChatGPT part is a single block (*Image with ChatGPT*) with three subheadings: **1. Viewpoint**, **2. Style and mood**, **3. Finished images**.

1. **Viewpoint on the plan**: place the camera with **📷 Viewpoint on the plan**. Press where you stand (e.g. on the terrace) and drag towards where you look. The orange view cone shows what will be in the picture. It can be moved or removed later. On the plan the camera only shows while you place it and while the Visualisation window is open; otherwise turn it on with *View → Layers → Visualisation viewpoint (camera)*.
2. **Image**: from the camera (eye level), bird’s-eye, both (two images), or a generic view from the bottom edge.
3. **Style and mood**: photorealistic, watercolour or design sketch; season; time of day (morning, afternoon, sunset); weather (sunny, overcast); language of the brief; mature or freshly planted.
4. **Send to ChatGPT**:
   - **on a phone** the share sheet opens: pick ChatGPT and the description arrives with the plan (the description also goes to the clipboard, in case the app only takes the picture);
   - **on a computer** the description goes to the clipboard, the plan downloads and chatgpt.com opens in a new tab: paste the text and drop the image next to it.
5. **Copy description** and **Plan as PNG** do the two steps separately too.

The description has these parts: **1. role and goal**, **2. site** (outline coordinates, size, aspect, fence, paving), **3. plant table** (one row per plant: id, species, x and y in metres, height, spread – the same ids as in the 3D manifest), **4. species** (look in the season, drifts and rows), **5. style**, **6. camera and light**, **7. do not** (no plants added or left out), **8. verification** (the approved verification block, with the plan's real plant count). An image generator measures no coordinates, so there the verification is “NOT VERIFIED” without running code; the 3D visualisation does the real check.

The description has the sizes, the elements, every drift’s position in metres, each species’ colour, form and height in that season, and what the camera sees as foreground, middle ground and background (left, centre, right). The PNG shows the camera and its view cone too.

**Keeping the finished image**: save the image ChatGPT made, then use **Upload image** under **Finished images** to put it next to the variant. Images stay on the device (they are in the backup, not in a shared link). In the **Variants** window the 🖼 number shows how many images a variant has, and **Compare** shows the images side by side.

The description asks the AI not to add any other plants or objects. The result is still an illustration; the exact plan is the drawing and the list.

<br clear="right">

## 17. Installing on the phone, offline use

The app can be installed on the home screen like a mobile app:

- **Android (Chrome)**: ⋮ menu → *Install app* or *Add to Home screen*.
- **iPhone (Safari)**: Share button → *Add to Home Screen*.
- **Computer (Chrome, Edge)**: the install icon at the end of the address bar.

After the first visit it **works offline**, and your work is saved on the device. Internet is only needed for the first download of photos.

**Updates:** the app looks for a new version on start, when it comes back to the foreground and every half hour, and reloads itself when there is one. **⋯ Project → About** shows which version runs (version and build time). If the phone still shows the old one, close the app (or the browser tab) completely and open it again.

**If something breaks:** if the saved plan is damaged or the app hits an error, the “Something went wrong” screen appears. First **download the plan (JSON)**, then try **Reload**, and only if needed **Start over** (this removes the broken plan from the device).

**Important:** the data is stored in the browser. If you clear the browser data or switch device, the plan does not follow by itself. Make a **Full backup (JSON)** now and then.

## 18. Tips and FAQ

**I see “A new version is available”. Is my plan lost?**
No. It shows when Planterra was updated meanwhile and the tab still runs the old version (the app first reloads once by itself). Press **Reload**; if that does not help, close every Planterra tab and open it again. Without internet it says “No internet connection”: reload once you are back online.

**Which tool plants many plants fast?**
Drifts and rows: one gesture, and the count is automatic. Single plants are best for specimens, trees and accents.

**How do I plan a brand-new garden?**
1. Create an area (rectangle or drawn shape) and set the facing, sun, soil and limits.
2. With the **Surfaces** tool draw the lawn and paving, with **Objects** the wall, fence and existing trees.
3. Ask the **idea generator** for an idea or two, or plant by hand.
4. Fix or mute the warnings.
5. Mark the best variant as **★ chosen**.
6. Check the **List** and the **Schedule**, and print a PDF.

**I don’t like a species, but it is already in many places. What now?**
Use **Replace** ([chapter 6](#replacing-a-species-everywhere)); it replaces every one of them in one step, even with a random mix of several species.

**I want to plant part of a bed quickly with a few favourites.**
Idea generator → **Selected region, my own list**: pick the plants, mark the region, and the app plants it at random ([chapter 11](#filling-a-selected-region-from-your-own-list)).

**Why does it flag a plant I think is fine there?**
The rules work from the limits you set and the plant’s data. If the plant data is wrong, fix it in the database; if it is a deliberate exception, use **Mute**.

**I can’t see a window’s × on my phone.**
Windows fit the visible part of the screen, so Safari’s address bar doesn’t cover the header. If it still happens, pull the window’s header down or tap the dark background above it.

**Can I switch to Hungarian?**
Yes: *View → Language → Magyar*. The interface, warnings, lists and exports switch language; plants have names in both. Your plans don’t change, and you can switch back any time.

**I made a mistake.**
**↶ Undo**, up to 100 steps. Deleted areas, variants and replacements come back too.

**How can someone else look at my plan?**
Send the **Full backup (JSON)** file (*⋯ Project*); they open it with *Load from JSON*. The list can also be sent with *List → Export → Share*. Since 0.12.0 the app no longer makes read-only links, but links sent earlier still open.

**Is the plant data accurate?**
The starting list is built from general horticultural data. Uncertain data (especially toxicity, juglone tolerance and estimated prices) is marked **to check**; look it up before buying and correct it in the database.


## 19. Projects, tiers, simple mode

**Several projects**: on the start page **Your projects** lists the plans stored on this device (open, copy, rename, delete). The **Continue** button (filled, as it is the main step) opens the area you edited last. After an update a short bar names the new version once; **What’s new?** shows the changes, **OK** hides it. Start a new project with **+ New project**: first give its name (the suggested “My garden 2”, “My garden 3”… can be changed) and whether it starts **empty** or with a **template** (with a template you go straight to the planner); later rename it from the ⋯ menu. Tap a project to open its page, where its areas are and where you make new ones (see [chapter 1](#1-first-start)). Images (background, own photos, visualisations) are stored separately, once each, so saving stays quick.

**Menu**: the **⋯** button in the top bar holds **Project: save, print**, **🖼 Visualisation**, **Dark mode**, the language switch (**English / Magyar**), **Quick actions**, **Keyboard shortcuts** and **Feedback**.

**Tiers** (*Project* window → **Tier**, tap to open): one app, three levels. There are no payments yet: choose freely; no plan is lost when you switch.

- **Basic**: about 40 common, easy species, 1 project, 2 areas, plants and drifts. Starts in simple mode.
- **Advanced** (default): the full app with the whole plant list – variants, visualisation, exports, schedule.
- **Pro**: Advanced plus a nursery catalogue with prices (see chapter 20), PDFs with your own header and quote requests.

A locked feature stays visible with a lock; tap it to see which tier has it.

**Simple mode and larger text** (*View and layers*): simple mode shows only the main tools (select, plant, drift, list, idea); the rest is under **More**. **Larger text** makes the whole interface easier to read.

**Tree crowns** (*View and layers*): outline (default), transparent or filled – with the outline you can see the planting under a tree.

**Example plans in your own size**: when you open an example plan you can give the size of your garden; the plan is scaled and the plant counts follow the area.

**Edible garden**: the plant list also has roses, fruit, vegetables and herbs (filters: *Group*, and *Only edible / native / bee-friendly*). The care calendar shows sowing, planting out and harvest for them. The idea generator only uses edible plants when you ask for them.

**Guide prices**: prices are guide prices for the month shown (e.g. 2026-10) and vary from shop to shop. The list shows which price is a guide price, which an estimate and which the nursery’s own price.

**Feedback** (*Menu* → **Feedback**): send a bug report or an idea by e-mail. When the planner is connected to a nursery server, feedback goes there.

**Anonymous statistics**: at first start the app asks whether it may send anonymous usage statistics (e.g. how many areas were made, whether the idea generator was used). It never sends plans, plant names or locations. You can switch it off any time in *View and layers*.

## 20. Nursery catalogue (Pro)

With the Pro tier a planner can work from a nursery’s own catalogue: its species, pot sizes, prices and stock go into the plant list, and the order list uses the nursery’s prices.

**Connecting** (*Project* window → **Nursery catalogue**): enter the nursery id (e.g. *zoldkert*) and tap **Connect**. Under **Server** you can give another server (https only). Then:

- the catalogue is stored on the device, so it also works **offline**; at start and with **Update** the app downloads only the changes since its copy;
- plants in your list get the nursery’s price and stock (the offer in the plant’s pot size, or the cheapest one); the nursery price overrides the guide price;
- the nursery’s own species are added to the list as new plants (missing data is marked *to check*);
- when the nursery no longer offers a species your plan uses, the panel warns you and says how many plants it affects – replace them (*Replace*) or ask the nursery. A sync never deletes a plant.

**Disconnect**: ends the connection and deletes the catalogue copy; prices already in the list stay until you change them.

### The nursery’s admin page

Nursery staff manage the catalogue on **…/admin.html** (on the same server):

- **Sign in**: nursery id and e-mail address → a 6-digit code valid for 10 minutes arrives by e-mail. Two-step sign-in (authenticator app) is switched on in the **Account** tab.
- **Species**: search, new species, edit (names, size, notes), price and stock per pot size. A star (*) marks changes not yet published.
- **Import price list**: a CSV or XLSX file, the first row is the header (code, pot, price, and if you have them: stock, Hungarian and Latin name). Columns are recognised, or map them by hand. The preview shows per row what is new, what changes, what stays and what is wrong; rows with errors are skipped.
- **Publish**: the draft’s changes (new, changed, removed) become a new numbered version for the planners.
- **Users** (owner): add staff with a role (*owner*, *editor*, *viewer*), disable, delete. **Log** (owner): sign-ins, failed attempts, changes, imports, publications.

Installing and running the server: [docs/SZERVER.md](SZERVER.md) (in Hungarian).

---

*Planterra · Created by Kiss-Mihály István · © 2026 Kiss-Mihály István. All rights reserved.*
