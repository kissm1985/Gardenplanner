import { Component, type ReactNode } from 'react';
import { t } from '../i18n';
import { useProject } from '../store/projectStore';
import { clearProject } from '../store/persist';
import { downloadText } from './download';
import { isChunkError, reloadOnceForNewVersion } from '../engine/chunkReload';

const stamp = () => new Date().toISOString().slice(0, 10);

/**
 * Shown when the saved plan cannot be read, or the app hit an error while drawing.
 * The plan can always be downloaded first; starting over is a separate, confirmed step.
 */
export function RecoveryScreen({ message, data, onRetry }: { message: string; data: unknown; onRetry?: () => void }) {
  const save = () => downloadText(`planterra-mentes-${stamp()}.json`, JSON.stringify(data ?? null, null, 2), 'application/json');
  return (
    <main className="welcome recovery" role="alert">
      <h1>{t('Valami elromlott', 'Something went wrong')}</h1>
      <p className="lead">
        {t(
          'A terv nem jeleníthető meg. Először töltsd le a mentést: abból később is visszaállítható, vagy elküldheted hibajelentésként.',
          'The plan cannot be shown. Download the backup first: it can be restored later, or sent along with a bug report.',
        )}
      </p>
      <p className="mono muted recovery-msg">{message}</p>
      <div className="form-actions form-actions-start">
        <button type="button" className="btn btn-primary" onClick={save} disabled={!data}>
          {t('Terv letöltése (JSON)', 'Download the plan (JSON)')}
        </button>
        {onRetry && (
          <button type="button" className="btn" onClick={onRetry}>
            {t('Utolsó lépés visszavonása', 'Undo the last step')}
          </button>
        )}
        <button type="button" className="btn" onClick={() => location.reload()}>
          {t('Újratöltés', 'Reload')}
        </button>
      </div>
      <p className="mono muted">
        {t(
          'Ha az újratöltés sem segít: a letöltött mentés után kezdhetsz tiszta lappal. A hibás terv ilyenkor törlődik erről a készülékről.',
          'If reloading does not help: after downloading the backup you can start over. The broken plan is then removed from this device.',
        )}
      </p>
      <div className="form-actions form-actions-start">
        <button
          type="button"
          className="btn btn-danger"
          onClick={async () => {
            if (!confirm(t('Biztosan törlöd a tervet erről a készülékről? Letöltötted a mentést?', 'Remove the plan from this device? Did you download the backup?'))) return;
            await clearProject().catch(() => {});
            location.reload();
          }}
        >
          {t('Tiszta lap (terv törlése)', 'Start over (remove the plan)')}
        </button>
      </div>
    </main>
  );
}

/**
 * A part of the app could not be loaded (a new version was uploaded meanwhile, or there is no internet). The plan is
 * fine, so there is no "start over" here; the backup download stays for peace of mind.
 */
export function UpdateScreen({ data }: { data: unknown }) {
  const offline = typeof navigator !== 'undefined' && navigator.onLine === false;
  const save = () => downloadText(`planterra-mentes-${stamp()}.json`, JSON.stringify(data ?? null, null, 2), 'application/json');
  return (
    <main className="welcome recovery recovery-update" role="alert">
      <h1>{offline ? t('Nincs internetkapcsolat', 'No internet connection') : t('Új verzió érhető el', 'A new version is available')}</h1>
      <p className="lead">
        {offline
          ? t(
              'Az alkalmazás egy része nem töltődött be, mert nincs internet. A terved megvan; ha újra van kapcsolat, töltsd újra az oldalt.',
              'Part of the app could not load because there is no internet. Your plan is safe; reload the page once you are back online.',
            )
          : t(
              'Közben frissült a Planterra, és ez a lap még a régi verziót futtatja. A terved megvan: töltsd újra az oldalt az új verzióhoz.',
              'Planterra was updated meanwhile and this tab still runs the old version. Your plan is safe: reload the page for the new version.',
            )}
      </p>
      <div className="form-actions form-actions-start">
        <button type="button" className="btn btn-primary" onClick={() => location.reload()}>
          {t('Újratöltés', 'Reload')}
        </button>
        <button type="button" className="btn" onClick={save} disabled={!data}>
          {t('Terv letöltése (JSON)', 'Download the plan (JSON)')}
        </button>
      </div>
      <p className="mono muted">
        {t(
          'Ha újratöltés után is ez jelenik meg: zárd be az összes Planterra-lapot, és nyisd meg újra.',
          'If this still shows after a reload: close every Planterra tab and open it again.',
        )}
      </p>
    </main>
  );
}

/** Catches render errors so a broken plan shows the recovery screen instead of a blank page. */
export class ErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  componentDidCatch(error: Error) {
    // Old version asking for a chunk that is gone: reload once to get the new one.
    if (isChunkError(error)) reloadOnceForNewVersion();
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    const st = useProject.getState();
    if (isChunkError(error)) return <UpdateScreen data={st.project} />;
    return (
      <RecoveryScreen
        message={error.message}
        data={st.project}
        onRetry={
          st.past.length
            ? () => {
                useProject.getState().undo();
                this.setState({ error: null });
              }
            : undefined
        }
      />
    );
  }
}
