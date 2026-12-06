// One short note after an update: "Updated to x.y.z · What's new?" with the newest release notes inline.
import { lazy, Suspense, useState } from 'react';
import { t } from '../i18n';
import { markSeen, updatedFrom } from './versionSeen';

const ReleaseNotes = lazy(() => import('./ReleaseNotes').then((m) => ({ default: m.ReleaseNotes })));

// Read once per page load, so the planner and the start page agree and the note survives switching between them.
let pending = typeof window !== 'undefined' ? updatedFrom() != null : false;

export function WhatsNew() {
  const [show, setShow] = useState(pending);
  const [open, setOpen] = useState(false);
  if (!show) return null;
  const done = () => {
    markSeen();
    pending = false;
    setShow(false);
  };
  return (
    <div className="whats-new" role="status">
      <div className="whats-new-row">
        <span>{t(`Frissült a Planterra: ${__APP_VERSION__}.`, `Planterra was updated to ${__APP_VERSION__}.`)}</span>
        <button type="button" className="btn btn-small" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          {open ? t('Bezárás', 'Close') : t('Mi változott?', "What's new?")}
        </button>
        <button type="button" className="btn btn-small btn-primary" onClick={done}>
          {t('Rendben', 'OK')}
        </button>
      </div>
      {open && (
        <Suspense fallback={<p className="mono muted">{t('Betöltés…', 'Loading…')}</p>}>
          <div className="whats-new-notes">
            <ReleaseNotes latest />
          </div>
        </Suspense>
      )}
    </div>
  );
}
