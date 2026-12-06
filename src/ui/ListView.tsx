import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { band, track } from '../engine/analytics';
import { FeatureButton } from './Locked';
import { setShowPrices, useShowPrices } from '../model/prices';
import { bomTable, buildBom, fmtFt, fmtInt, STATUSES, toCsv, toHtmlTable, toText, toTsv } from '../engine/bom';
import { buildXlsx } from '../engine/xlsx';
import { JUGLONE_LABEL, plantName, WATER_LABEL, plantPrice, priceKind } from '../model/plants';
import type { ItemStatus } from '../model/types';
import { activeVariant, selectCurrentArea, useProject } from '../store/projectStore';
import { useUi } from '../store/uiStore';
import { downloadBlob, downloadText } from './download';
import { PlantChip } from './PlantChip';
import { STATUS_LABEL } from './Selection';
import { copy } from './clipboard';
import { localName } from '../i18n/names';
import { t } from '../i18n';

type Scope = 'all' | string;

/** Plant list and shopping (SPEC §4.6). */
export function ListView() {
  useEffect(() => {
    track('list_opened', { plants: band(useProject.getState().project ? buildBom(useProject.getState().project!).planted : 0) });
  }, []);
  const project = useProject((s) => s.project)!;
  const current = useProject(selectCurrentArea);
  // Default: the plan on screen – the current area's shown variant.
  const [scope, setScope] = useState<Scope>(current?.id ?? 'all');
  const [status, setStatus] = useState<ItemStatus | null>(null);
  const [toast, setToast] = useState('');
  const [fallback, setFallback] = useState('');
  // The fallback text box only shows once copying has failed (it stays in the page for the execCommand copy).
  const [copyFailed, setCopyFailed] = useState(false);
  const taRef = useRef<HTMLTextAreaElement>(null);

  const areaIds = scope === 'all' ? project.areas.map((a) => a.id) : [scope];
  const bom = useMemo(() => buildBom(project, scope === 'all' ? project.areas.map((a) => a.id) : [scope], status), [project, scope, status]);
  const prices = useShowPrices();
  const table = useMemo(() => bomTable(bom, prices), [bom, prices]);
  const title = scope === 'all' ? localName(project.name) : localName(project.areas.find((a) => a.id === scope)?.name);
  const fileBase = `${t('novenylista', 'plant-list')}-${title
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .toLowerCase()}`;

  const say = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((x) => (x === msg ? '' : x)), 3000);
  };
  const doCopy = async (text: string, label: string, html?: string) => {
    setFallback(text);
    const ok = await copy(text, taRef.current, html);
    if (!ok) setCopyFailed(true);
    say(
      ok
        ? t(`${label} kimásolva.`, `${label} copied.`)
        : t('A másolás itt nem működik: jelöld ki a lenti mezőt, és másold kézzel.', 'Copying does not work here: select the box below and copy by hand.'),
    );
  };

  const xlsx = () => {
    track('export', { format: 'xlsx' });
    const sheets = [{ name: scope === 'all' ? t('Összesen', 'Total') : title, rows: table }];
    if (scope === 'all' && project.areas.length > 1)
      for (const a of project.areas) sheets.push({ name: localName(a.name), rows: bomTable(buildBom(project, [a.id], status), prices) });
    downloadBlob(`${fileBase}.xlsx`, buildXlsx(sheets), 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  };

  const canShare = typeof navigator !== 'undefined' && !!navigator.share;
  const share = async () => {
    const text = toText(bom, title, prices);
    try {
      const file = new File(['﻿' + toCsv(table)], `${fileBase}.csv`, { type: 'text/csv' });
      if (navigator.canShare?.({ files: [file] })) await navigator.share({ title: t(`${title} – növénylista`, `${title} – plant list`), text, files: [file] });
      else await navigator.share({ title: t(`${title} – növénylista`, `${title} – plant list`), text });
    } catch (e) {
      if ((e as Error)?.name !== 'AbortError') say(t('A megosztás nem sikerült.', 'Sharing failed.'));
    }
  };

  const perArea = bom.areas.length > 1;
  const scoped = scope === 'all' ? null : project.areas.find((a) => a.id === scope);
  const eyebrow = scoped
    ? t(`Növénylista · látható terv: ${localName(activeVariant(scoped).name)}`, `Plant list · plan on screen: ${localName(activeVariant(scoped).name)}`)
    : t('Növénylista · a látható tervekből', 'Plant list · from the plans on screen');

  return (
    <div className="listview">
      <header className="lv-head">
        <h2 className="eyebrow">{eyebrow}</h2>
        <FeatureButton feature="schedule" onClick={() => useUi.getState().setPage('schedule')}>
          {t('Ültetési menetrend és gondozás →', 'Planting schedule and care →')}
        </FeatureButton>
        <div className="seg" role="group" aria-label={t('Terület', 'Area')}>
          <ScopeChip on={scope === 'all'} onClick={() => setScope('all')}>
            {t('Összesítve', 'Combined')}
          </ScopeChip>
          {project.areas.map((a) => (
            <ScopeChip key={a.id} on={scope === a.id} onClick={() => setScope(a.id)}>
              {localName(a.name)}
            </ScopeChip>
          ))}
        </div>
        <div className="seg" role="group" aria-label={t('Státusz szűrő', 'Status filter')}>
          <ScopeChip on={!status} onClick={() => setStatus(null)}>
            {t('mind', 'all')}
          </ScopeChip>
          {STATUSES.map((s) => (
            <ScopeChip key={s} on={status === s} onClick={() => setStatus(s)}>
              {STATUS_LABEL[s]}
            </ScopeChip>
          ))}
        </div>
      </header>

      <div className="lv-sum">
        <div>
          <span className="k">{t('Ültetés', 'Planting')}</span>
          <span className="v">{t(`${fmtInt(bom.planted)} tő`, `${fmtInt(bom.planted)} plants`)}</span>
        </div>
        <div>
          <span className="k">{t('Rendelés', 'Order')}</span>
          <span className="v">{t(`${fmtInt(bom.order)} db`, `${fmtInt(bom.order)}`)}</span>
          <label className="reserve">
            {t('tartalék', 'spare')}
            <input
              type="number"
              inputMode="numeric"
              min={0}
              max={100}
              value={project.settings.reservePct}
              onChange={(e) => {
                const v = Math.max(0, Math.min(100, Math.round(+e.target.value || 0)));
                useProject.getState().updateSettings({ reservePct: v });
              }}
              aria-label={t('Rendelési tartalék százalékban', 'Spare for ordering, in percent')}
            />
            %
          </label>
          <small className="reserve-hint">
            {t(`+${project.settings.reservePct}% pótlásra, ha egy tő nem ered meg; a fák nélkül`, `+${project.settings.reservePct}% to replace plants that fail; trees excluded`)}
          </small>
        </div>
        {prices && (
          <div>
            <span className="k">{t('Becsült költség', 'Estimated cost')}</span>
            <span className="v">{fmtFt(bom.total)}</span>
            <small className="mono muted price-note">
              {t('Irányárak', 'Guide prices')}
              {bom.priceDate ? ` (${bom.priceDate.replace('-', '. ')}.)` : ''}
              {t(': a tényleges ár boltonként és kertészetenként eltér.', ': actual prices differ between shops and nurseries.')}
            </small>
            {bom.estimated > 0 && <small className="mono muted">{t(`${bom.estimated} tétel ára becslés`, `${bom.estimated} prices are estimates`)}</small>}
            {bom.unpriced > 0 && <small className="mono warn-text">{t(`${bom.unpriced} tételnek nincs ára`, `${bom.unpriced} items have no price`)}</small>}
          </div>
        )}
        <div>
          {/* The switch sits where the prices show (also in View and layers). */}
          <label className={`check prices-toggle${prices ? '' : ' prices-off'}`}>
            <input type="checkbox" checked={prices} onChange={(e) => setShowPrices(e.target.checked)} />
            <span>{t('Árak megjelenítése', 'Show prices')}</span>
          </label>
        </div>
      </div>

      <div className="lv-tools">
        <button type="button" className="btn btn-primary btn-small" onClick={() => doCopy(toText(bom, title, prices), t('A lista', 'The list'))}>
          {t('Másolás szövegként', 'Copy as text')}
        </button>
        <details className="lv-export">
          <summary className="btn btn-small">{t('Exportálás', 'Export')}</summary>
          <div className="lv-export-list">
            <button type="button" className="btn btn-small" onClick={() => doCopy(toTsv(table), t('A táblázat', 'The table'), toHtmlTable(table))}>
              {t('Másolás táblázatként (Excel)', 'Copy as table (Excel)')}
            </button>
            <FeatureButton
              feature="dataExport"
              onClick={() => {
                track('export', { format: 'csv' });
                downloadText(`${fileBase}.csv`, toCsv(table), 'text/csv;charset=utf-8');
              }}
            >
              CSV
            </FeatureButton>
            <FeatureButton feature="dataExport" onClick={xlsx}>
              XLSX
            </FeatureButton>
            {canShare && (
              <button type="button" className="btn btn-small" onClick={share}>
                {t('Megosztás', 'Share')}
              </button>
            )}
          </div>
        </details>
        <span className="toast" role="status">
          {toast}
        </span>
      </div>

      {bom.rows.length === 0 ? (
        <p className="empty lv-empty">
          {status
            ? t(`Nincs „${STATUS_LABEL[status]}” státuszú tő.`, `No plants with status “${STATUS_LABEL[status]}”.`)
            : t('Még nincs növény a tervben. Helyezz el néhányat a Növény, Folt vagy Sor eszközzel.', 'No plants in the plan yet. Place some with the Plant, Drift or Row tool.')}
        </p>
      ) : (
        <div className="tw">
          <table className="bom">
            <thead>
              <tr>
                <th>{t('Növény', 'Plant')}</th>
                {perArea &&
                  bom.areas.map((a) => (
                    <th key={a.id} className="m">
                      {localName(a.name)}
                    </th>
                  ))}
                <th className="m">{t('Ültetés', 'Plant')}</th>
                <th className="m">{t('Rendelés', 'Order')}</th>
                <th>{t('Kiszerelés', 'Pot size')}</th>
                <th className="m">Max.</th>
                <th className="m">{t('Tőtáv', 'Spacing')}</th>
                <th>{t('Víz', 'Water')}</th>
                <th>Juglone</th>
                {prices && <th className="m">{t('Egységár', 'Unit price')}</th>}
                {prices && <th className="m">{t('Részösszeg', 'Subtotal')}</th>}
                <th>{t('Státusz', 'Status')}</th>
              </tr>
            </thead>
            <tbody>
              {bom.rows.map((r) => (
                <tr key={r.plant.code}>
                  <td className="bom-plant">
                    <span className="bom-name">
                      <PlantChip p={r.plant} size={28} />
                      <span>
                        {plantName(r.plant)}
                        {r.plant.isTree ? t(' (fa)', ' (tree)') : ''}
                        <small>{r.plant.nameLat}</small>
                      </span>
                    </span>
                  </td>
                  {perArea &&
                    bom.areas.map((a) => (
                      <td key={a.id} className="m" data-label={localName(a.name)}>
                        {r.byArea[a.id] ?? '–'}
                      </td>
                    ))}
                  <td className="m" data-label={t('Ültetés', 'Plant')}>
                    {r.planted}
                  </td>
                  <td className="m" data-label={t('Rendelés', 'Order')}>
                    <b>{r.order}</b>
                  </td>
                  <td className="m" data-label={t('Kiszerelés', 'Pot size')}>
                    {r.plant.pot}
                  </td>
                  <td className="m" data-label="Max.">
                    {r.plant.maxHeightCm} cm
                  </td>
                  <td className="m" data-label={t('Tőtáv', 'Spacing')}>
                    {r.plant.spacingCm} cm
                  </td>
                  <td data-label={t('Víz', 'Water')}>{WATER_LABEL[r.plant.water]}</td>
                  <td data-label="Juglone">{JUGLONE_LABEL[r.plant.juglone]}</td>
                  {prices && (
                    <td className="m" data-label={t('Egységár', 'Unit price')}>
                      {plantPrice(r.plant) ? fmtInt(plantPrice(r.plant)) : '–'}
                      <span className={`tag${priceKind(r.plant) !== 'estimate' ? ' s' : ''}`}>
                        {{ nursery: t('kertészet', 'nursery'), shop: t('irányár', 'guide'), estimate: t('becsl.', 'est.') }[priceKind(r.plant)]}
                      </span>
                    </td>
                  )}
                  {prices && (
                    <td className="m" data-label={t('Részösszeg', 'Subtotal')}>
                      {fmtInt(r.subtotal)}
                    </td>
                  )}
                  <td data-label={t('Státusz', 'Status')}>
                    <StatusCell counts={r.byStatus} onSet={(s) => useProject.getState().setSpeciesStatus(r.plant.code, s, areaIds, status)} label={plantName(r.plant)} />
                  </td>
                </tr>
              ))}
              <tr className="tot">
                <td>{t('Összesen', 'Total')}</td>
                {perArea &&
                  bom.areas.map((a) => (
                    <td key={a.id} className="m">
                      {bom.rows.reduce((s, r) => s + (r.byArea[a.id] ?? 0), 0)}
                    </td>
                  ))}
                <td className="m" data-label={t('Ültetés', 'Plant')}>
                  {bom.planted}
                </td>
                <td className="m" data-label={t('Rendelés', 'Order')}>
                  {bom.order}
                </td>
                <td colSpan={5} />
                {prices && <td />}
                {prices && (
                  <td className="m" data-label={t('Részösszeg', 'Subtotal')}>
                    {fmtInt(bom.total)}
                  </td>
                )}
                <td />
              </tr>
            </tbody>
          </table>
        </div>
      )}

      <label className={`field lv-fallback${copyFailed ? '' : ' is-quiet'}`}>
        <span>
          {t('Tartalék szövegmező: ha a másolás gomb nem működik, jelöld ki és másold innen', 'Fallback text box: if the copy button does not work, select and copy from here')}
        </span>
        <textarea ref={taRef} readOnly rows={6} value={fallback || toText(bom, title, prices)} onFocus={(e) => e.currentTarget.select()} spellCheck={false} />
      </label>
      <p className="mono muted lv-note">
        {t(
          `A rendelendő mennyiség az ültetett darabszám + ${bom.reservePct}%, felfelé kerekítve; a fáknál nincs tartalék. Az árak bruttó becslések (K-08), vásárlás előtt ellenőrizd.`,
          `The order is the planted count + ${bom.reservePct}%, rounded up; trees get no spare. Prices are gross estimates (K-08) – check them before buying.`,
        )}
      </p>
    </div>
  );
}

function ScopeChip({ on, onClick, children }: { on: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" className="chip-btn" aria-pressed={on} onClick={onClick}>
      {children}
    </button>
  );
}

function StatusCell({ counts, onSet, label }: { counts: Record<ItemStatus, number>; onSet: (s: ItemStatus) => void; label: string }) {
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
