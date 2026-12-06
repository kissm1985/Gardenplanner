// After an update, one short "what's new" note. The version last seen is kept per device; a first visit
// only records it (a new user has nothing to compare), so the note shows from the next update on.
const KEY = 'kerttervezo:seen-version';

function read(): string | null {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

function write(v: string) {
  try {
    localStorage.setItem(KEY, v);
  } catch {
    /* private mode: the note may show again next time */
  }
}

/** The version the device saw before this one, when it differs; null otherwise. Records a first visit. */
export function updatedFrom(current: string = __APP_VERSION__): string | null {
  const seen = read();
  if (seen == null) {
    write(current);
    return null;
  }
  return seen === current ? null : seen;
}

export function markSeen(current: string = __APP_VERSION__) {
  write(current);
}

/** The newest section of the release notes (from the first "## " heading to the next one). */
export function latestSection(md: string): string {
  const start = md.indexOf('\n## ');
  if (start < 0) return '';
  const next = md.indexOf('\n## ', start + 4);
  return md.slice(start + 1, next < 0 ? undefined : next).trim();
}
