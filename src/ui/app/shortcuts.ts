// Keyboard shortcuts, in one list: the Shortcuts sheet shows it and the button tooltips name the same keys.
import { t } from '../../i18n';

export interface Shortcut {
  keys: string;
  what: string;
}

/** Ctrl on Windows/Linux, ⌘ on a Mac. */
export const MOD = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent) ? '⌘' : 'Ctrl';

export function shortcuts(): { group: string; items: Shortcut[] }[] {
  return [
    {
      group: t('Általános', 'General'),
      items: [
        { keys: `${MOD}+Z`, what: t('Visszavonás', 'Undo') },
        { keys: `${MOD}+Y`, what: t(`Újra (vagy ${MOD}+Shift+Z)`, `Redo (or ${MOD}+Shift+Z)`) },
        { keys: `${MOD}+K`, what: t('Gyors műveletek', 'Quick actions') },
        { keys: '?', what: t('Ez a lista', 'This list') },
      ],
    },
    {
      group: t('A rajzon (kattints rá előbb)', 'On the plan (click it first)'),
      items: [
        { keys: '+ / −', what: t('Nagyítás, kicsinyítés', 'Zoom in, zoom out') },
        { keys: '0', what: t('Teljes terület', 'Fit the whole area') },
        { keys: '← ↑ → ↓', what: t('Nézet mozgatása; kijelölésnél a kijelölt elemek 1 cm-rel', 'Move the view; with a selection, move it by 1 cm') },
        { keys: 'Shift + ← ↑ → ↓', what: t('A kijelölt elemek 10 cm-rel', 'Move the selection by 10 cm') },
        { keys: `${MOD}+A`, what: t('Mindent kijelöl', 'Select all') },
        { keys: `${MOD}+D`, what: t('Kijelöltek másolása', 'Duplicate the selection') },
        { keys: 'Delete', what: t('Kijelöltek törlése', 'Delete the selection') },
        { keys: 'Esc', what: t('Kijelölés megszüntetése', 'Clear the selection') },
        { keys: t('Shift + kattintás', 'Shift + click'), what: t('Kijelöléshez hozzáad', 'Add to the selection') },
      ],
    },
  ];
}
