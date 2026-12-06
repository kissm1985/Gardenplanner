import { useContext, useEffect, useRef, type ReactNode } from 'react';
import { t } from '../i18n';
import { SheetsInPanel } from './app/wide';

const SWIPE_CLOSE_PX = 80;

/** Bottom sheet on phones, centred dialog on wider screens. Uses <dialog> for focus trapping and Esc.
 *  `panel`: not modal; the lower half of a phone screen or a column on the right of a wide one, so the plan
 *  stays visible and usable behind it (the help). In the desktop planner every sheet but the wide ones is a
 *  panel, laid over the right-hand column (audit #32). */
export function Sheet({
  open,
  title,
  onClose,
  children,
  wide,
  panel: panelProp,
  onHelp,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  wide?: boolean;
  panel?: boolean;
  /** Shows a "?" that opens the guide at this window's chapter. */
  onHelp?: () => void;
}) {
  const inPanel = useContext(SheetsInPanel);
  const panel = panelProp || (inPanel && !wide);
  const ref = useRef<HTMLDialogElement>(null);
  const drag = useRef<{ id: number; y: number } | null>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      if (panel) d.show();
      else d.showModal();
    }
    if (!open && d.open) d.close();
    // The window crossed the desktop width while open: reopen in the other mode.
    if (open && d.open && d.matches(':modal') === !!panel) {
      d.close();
      if (panel) d.show();
      else d.showModal();
    }
  }, [open, panel]);
  // A panel is not modal, so the browser does not close it on Esc; do it here.
  useEffect(() => {
    if (!open || !panel) return;
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [open, panel, onClose]);
  return (
    <dialog
      ref={ref}
      className={`sheet${wide ? ' sheet-wide' : ''}${panel ? ' sheet-panel' : ''}`}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose(); // backdrop tap
      }}
    >
      <div
        className="sheet-head"
        onPointerDown={(e) => {
          if ((e.target as Element).closest('button')) return;
          drag.current = { id: e.pointerId, y: e.clientY };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d || d.id !== e.pointerId || !ref.current) return;
          ref.current.style.transform = `translateY(${Math.max(0, e.clientY - d.y)}px)`;
        }}
        onPointerUp={(e) => {
          const d = drag.current;
          drag.current = null;
          if (ref.current) ref.current.style.transform = '';
          // Pull the header down to close the sheet (phones).
          if (d && d.id === e.pointerId && e.clientY - d.y > SWIPE_CLOSE_PX) onClose();
        }}
        onPointerCancel={() => {
          drag.current = null;
          if (ref.current) ref.current.style.transform = '';
        }}
      >
        <span className="sheet-grip" aria-hidden="true" />
        <h2>{title}</h2>
        {onHelp && (
          <button type="button" className="icon-btn sheet-help" onClick={onHelp} aria-label={t(`Súgó: ${title}`, `Help: ${title}`)}>
            ?
          </button>
        )}
        <button type="button" className="icon-btn" onClick={onClose} aria-label={t('Bezárás', 'Close')}>
          ×
        </button>
      </div>
      <div className="sheet-body">{open && children}</div>
    </dialog>
  );
}
