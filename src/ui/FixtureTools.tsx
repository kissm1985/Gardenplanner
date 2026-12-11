import { DRAG_DRAWN, FIXTURE_LABEL, groupOf } from '../model/fixtures';
import { useWide } from './app/wide';
import type { FixtureType } from '../model/types';
import { selectCurrentArea, useProject } from '../store/projectStore';
import { useUi } from '../store/uiStore';
import { t } from '../i18n';
import { startLawnEdit } from './ShapeEditBar';

const ITEMS: { type: FixtureType | 'lawn-draw'; icon: string }[] = [
  // Felületek (surfaces)
  { type: 'lawn-draw', icon: '▱' },
  { type: 'paving', icon: '▦' },
  { type: 'path', icon: '⋮' },
  { type: 'gravel', icon: '⁘' },
  { type: 'mulch', icon: '⣿' },
  { type: 'deck', icon: '▤' },
  { type: 'steppingStones', icon: '⁚' },
  { type: 'concrete', icon: '▩' },
  { type: 'driveway', icon: '⊞' },
  { type: 'grassPaver', icon: '⊡' },
  { type: 'turf', icon: '▒' },
  { type: 'sandpit', icon: '▢' },
  { type: 'meadow', icon: '✿' },
  { type: 'rockGarden', icon: '◆' },
  { type: 'rainGarden', icon: '◌' },
  // Objektumok (objects); the wall, window, tree and walnut are no longer offered (RETIRED_TYPES)
  { type: 'fence', icon: '┆' },
  { type: 'tap', icon: '◉' },
  { type: 'manhole', icon: '◍' },
  { type: 'well', icon: '◎' },
  { type: 'pond', icon: '◒' },
  { type: 'shed', icon: '⌂' },
  { type: 'compost', icon: '▤' },
  { type: 'rainBarrel', icon: '◙' },
  { type: 'raisedBed', icon: '▣' },
  { type: 'bench', icon: '▬' },
  { type: 'pergola', icon: '⌗' },
  { type: 'tableSet', icon: '⊕' },
  { type: 'firePit', icon: '◈' },
  { type: 'lamp', icon: '✦' },
  { type: 'birdBath', icon: '◡' },
  { type: 'other', icon: '□' },
];

/** Docked toolbar of the Felületek / Objektumok tools: pick a fixed element, then tap or drag on the plan. */
export function FixtureTools({ onList }: { onList: () => void }) {
  const armed = useUi((s) => s.fixtureTool);
  const group = useUi((s) => s.fixtureGroup);
  const items = ITEMS.filter((it) => (it.type === 'lawn-draw' ? 'surfaces' : groupOf(it.type)) === group);
  const groupName = group === 'surfaces' ? t('Felületek', 'Surfaces') : t('Objektumok', 'Objects');
  const area = useProject(selectCurrentArea);
  const ui = useUi.getState();
  const wide = useWide();
  const hint = !armed
    ? wide
      ? t(
          'Válassz elemet, majd kattints vagy húzz a rajzon; utána a Kijelölés eszköz lesz aktív. Egy meglévő elemre kattintva kijelölöd: húzd, a sarkánál méretezd, az adatait (színt is) itt, a panelben szerkeszted.',
          'Pick an element, then click or drag on the plan; afterwards the Select tool is active. Click an existing element to select it: drag it, resize it at its corner, and edit its details (colour too) here in the panel.',
        )
      : t(
          'Válassz elemet, majd koppints vagy húzz a rajzon; utána a Kijelölés eszköz lesz aktív. Egy meglévő elemre koppintva kijelölöd: húzd, a sarkánál méretezd, az Adatok gombbal szerkeszd (színt is).',
          'Pick an element, then tap or drag on the plan; afterwards the Select tool is active. Tap an existing element to select it: drag it, resize it at its corner, edit it with Details (colour too).',
        )
    : DRAG_DRAWN.has(armed)
      ? t(`${FIXTURE_LABEL[armed]}: húzd végig a rajzon (koppintásra alapméretű lesz).`, `${FIXTURE_LABEL[armed]}: drag it out on the plan (a tap gives the default size).`)
      : t(`${FIXTURE_LABEL[armed]}: koppints a rajzra, ahová kerüljön.`, `${FIXTURE_LABEL[armed]}: tap the plan where it should go.`);
  return (
    <section className="palette fx-tools" aria-label={t(`${groupName} eszköztára`, `${groupName} toolbar`)}>
      <div className="palette-head">
        <p className="palette-hint" role="status">
          {hint}
        </p>
        <button type="button" className="btn btn-small" onClick={onList}>
          {t('Lista', 'List')}
        </button>
      </div>
      <div className="palette-strip" role="toolbar" aria-label={groupName}>
        {items.map((it) => (
          <button
            key={it.type}
            type="button"
            className="palette-item fx-tool"
            aria-pressed={it.type !== 'lawn-draw' && armed === it.type}
            onClick={() => {
              if (it.type === 'lawn-draw') {
                if (area) startLawnEdit(area);
                ui.setTool('fixtures');
                ui.setFixtureTool(null);
              } else ui.setFixtureTool(armed === it.type ? null : it.type);
            }}
          >
            <span className={`fx-tool-icon fx-tool-${it.type}`} aria-hidden="true">
              {it.icon}
            </span>
            <span className="palette-name">{it.type === 'lawn-draw' ? t('Gyepsáv', 'Lawn strip') : FIXTURE_LABEL[it.type]}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
