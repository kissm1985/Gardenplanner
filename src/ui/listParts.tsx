// Small parts of the plant list table (split from ListView.tsx in 0.13.0).
import type { ReactNode } from 'react';
import { STATUSES } from '../engine/bom';
import type { ItemStatus } from '../model/types';
import { STATUS_LABEL } from './Selection';
import { t } from '../i18n';

export function ScopeChip({ on, onClick, children }: { on: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" className="chip-btn" aria-pressed={on} onClick={onClick}>
      {children}
    </button>
  );
}

export function StatusCell({ counts, onSet, label }: { counts: Record<ItemStatus, number>; onSet: (s: ItemStatus) => void; label: string }) {
  const parts = STATUSES.filter((s) => counts[s]).map((s) => `${STATUS_LABEL[s]}: ${counts[s]}`);
  return (
    <span className="status-cell">
      <span className="mono">{parts.join(' · ')}</span>
      <select value="" onChange={(e) => e.target.value && onSet(e.target.value as ItemStatus)} aria-label={t(`${label} státusza`, `${label} status`)}>
        <option value="">{t('mind →', 'all →')}</option>
        {STATUSES.map((s) => (
          <option key={s} value={s}>
            {STATUS_LABEL[s]}
          </option>
        ))}
      </select>
    </span>
  );
}
