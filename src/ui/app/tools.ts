// Toolbar tools, their help chapters and the view layers.
import { type Layers, type Tool } from '../../store/uiStore';
import { type HelpKey } from '../helpSections';
import { labels } from '../../i18n';

// Tools arrive phase by phase (SPEC §7); unavailable ones are shown but disabled.
export const TOOL_LABEL = labels<Tool>({
  select: ['Kijelölés', 'Select'],
  plant: ['Növény', 'Plant'],
  drift: ['Folt', 'Drift'],
  row: ['Sor', 'Row'],
  fixtures: ['Elemek', 'Elements'],
  season: ['Évszak', 'Season'],
  list: ['Lista', 'List'],
});
/** The two element tools share the 'fixtures' tool and differ by group (spec #8: Felületek / Objektumok). */
export const GROUP_LABEL = labels<'surfaces' | 'objects'>({
  surfaces: ['Felületek', 'Surfaces'],
  objects: ['Objektumok', 'Objects'],
});
/** Short names for narrow screens, where eight tools share the bar. */
export const GROUP_SHORT_LABEL = labels<'surfaces' | 'objects'>({
  surfaces: ['Felület', 'Surface'],
  objects: ['Objektum', 'Object'],
});
export const TOOLS: { id: Tool; icon: string; ready: boolean; group?: 'surfaces' | 'objects' }[] = [
  { id: 'select', icon: '↖', ready: true },
  { id: 'plant', icon: '✿', ready: true },
  { id: 'drift', icon: '⬭', ready: true },
  { id: 'row', icon: '⋯', ready: true },
  { id: 'fixtures', icon: '▦', ready: true, group: 'surfaces' },
  { id: 'fixtures', icon: '⌂', ready: true, group: 'objects' },
  { id: 'season', icon: '◐', ready: true },
  { id: 'list', icon: '☰', ready: true },
];

/** Which chapter of the guide the help opens at, by the active tool. */
export const HELP_SECTION: Partial<Record<Tool, HelpKey>> = {
  plant: 'placing',
  drift: 'placing',
  row: 'placing',
  fixtures: 'fixtures',
  season: 'season',
  list: 'list',
};

/** The layers people switch most; the View sheet shows these first and folds the rest under Advanced. */
export const COMMON_LAYERS: (keyof Layers)[] = ['plants', 'dimensions', 'grid', 'warnings'];
export const LAYER_LABELS: Record<keyof Layers, string> = labels({
  background: ['Háttérkép', 'Background image'],
  warnings: ['Figyelmeztetések', 'Warnings'],
  plants: ['Növények', 'Plants'],
  spacing: ['Tőtáv-körök', 'Spacing circles'],
  grid: ['Rácsháló', 'Grid'],
  fixtures: ['Rögzített elemek', 'Fixed elements'],
  zones: ['Juglone-zóna', 'Juglone zone'],
  dimensions: ['Méretvonalak', 'Dimensions'],
  camera: ['Látványterv nézőpontja (kamera)', 'Visualisation viewpoint (camera)'],
});
