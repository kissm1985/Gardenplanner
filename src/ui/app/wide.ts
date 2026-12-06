import { createContext, useSyncExternalStore } from 'react';

/** From this width the planner uses the desktop layout (audit #32): tools on the left, the plan in the
 *  middle and a fixed panel on the right. Narrower screens keep the phone layout unchanged. */
export const WIDE_QUERY = '(min-width: 1100px)';

const media = () => (typeof window !== 'undefined' && typeof window.matchMedia === 'function' ? window.matchMedia(WIDE_QUERY) : null);

function subscribe(cb: () => void) {
  const m = media();
  m?.addEventListener('change', cb);
  return () => m?.removeEventListener('change', cb);
}

/** True while the window is wide enough for the desktop layout. */
export function useWide(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => media()?.matches ?? false,
    () => false,
  );
}

/** Set by the planner on wide screens: its sheets open in the right-hand panel instead of over the plan. */
export const SheetsInPanel = createContext(false);
