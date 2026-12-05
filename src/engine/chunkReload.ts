// After a new version is uploaded, an app that is still running the old one asks for code chunks by their old
// names, which are gone from the server ("Failed to fetch dynamically imported module …"). That is not a broken
// plan: reloading once fetches the new version. A second failure within a minute is not retried (no reload loop);
// the screen then says what is wrong (offline, or a new version that needs a manual reload).
import { autosave } from '../store/persist';

const KEY = 'kerttervezo.chunk-reload';
const WINDOW_MS = 60_000;

/** A failed dynamic import / chunk load, in the wording of Chromium, Firefox, Safari and Vite. */
export function isChunkError(e: unknown): boolean {
  const msg = e instanceof Error ? `${e.name} ${e.message}` : String(e ?? '');
  return /Failed to fetch dynamically imported module|error loading dynamically imported module|Importing a module script failed|Unable to preload CSS|ChunkLoadError|Loading (CSS )?chunk \S+ failed/i.test(
    msg,
  );
}

function lastReload(): number {
  try {
    return Number(sessionStorage.getItem(KEY) ?? 0);
  } catch {
    return 0;
  }
}

/** Reloads the page once (after saving the plan); false if it already did so in the last minute. */
export function reloadOnceForNewVersion(now = Date.now()): boolean {
  if (now - lastReload() < WINDOW_MS) return false;
  try {
    sessionStorage.setItem(KEY, String(now));
  } catch {
    // Without session storage there is no loop guard: show the screen instead of reloading.
    return false;
  }
  void Promise.resolve(autosave.flush())
    .catch(() => {})
    .finally(() => location.reload());
  return true;
}

/** Catches chunk failures that do not reach a React error boundary (preloads, imports inside event handlers). */
export function installChunkReload() {
  window.addEventListener('vite:preloadError', (e) => {
    if (reloadOnceForNewVersion()) e.preventDefault();
  });
  window.addEventListener('unhandledrejection', (e) => {
    if (isChunkError(e.reason) && reloadOnceForNewVersion()) e.preventDefault();
  });
}
