// Deleting from the plan (selection bar, Delete key) leaves a short note with an Undo button.
import { t } from '../i18n';
import { useProject } from '../store/projectStore';
import { useUi } from '../store/uiStore';

/** Deletes the items and offers Undo for a few seconds. */
export function deleteWithUndo(ids: string[]) {
  if (!ids.length) return;
  useProject.getState().deleteItems(ids);
  useUi.getState().setUndoNote(t(`${ids.length} elem törölve`, ids.length === 1 ? '1 item deleted' : `${ids.length} items deleted`));
}
