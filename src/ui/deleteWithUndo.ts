// Deleting from the plan (selection bar, Delete key) leaves a short note with an Undo button; undoing leaves one
// with Redo, so both are one tap away without another button in the top bar.
import { t } from '../i18n';
import { useProject } from '../store/projectStore';
import { useUi } from '../store/uiStore';

/** Deletes the items and offers Undo for a few seconds. */
export function deleteWithUndo(ids: string[]) {
  if (!ids.length) return;
  useProject.getState().deleteItems(ids);
  useUi.getState().setUndoNote({ text: t(`${ids.length} elem törölve`, ids.length === 1 ? '1 item deleted' : `${ids.length} items deleted`), action: 'undo' });
}

/** Undo one step and offer Redo. */
export function undoWithNote() {
  const st = useProject.getState();
  if (!st.past.length) return;
  st.undo();
  useUi.getState().setUndoNote({ text: t('Visszavonva', 'Undone'), action: 'redo' });
}

/** Redo one step and offer Undo again. */
export function redoWithNote() {
  const st = useProject.getState();
  if (!st.future.length) return;
  st.redo();
  useUi.getState().setUndoNote({ text: t('Újra elvégezve', 'Redone'), action: 'undo' });
}
