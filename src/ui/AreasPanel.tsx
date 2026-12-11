import { saveAreaAsTemplate } from '../model/userTemplates';
import { TemplateCards } from './TemplateCards';
import { useState } from 'react';
import { track } from '../engine/analytics';
import { roomForArea } from './Locked';
import { SOIL_LABEL } from '../model/plants';
import { AREA_KIND_LABEL, type Area } from '../model/types';
import { facingLabel, sunLabel } from '../engine/areaMeta';
import { useProject } from '../store/projectStore';
import { AreaForm } from './AreaForm';
import { startLawnEdit, startShapeEdit } from './ShapeEditBar';
import { useUi } from '../store/uiStore';
import { localName } from '../i18n/names';
import { t } from '../i18n';

type Mode = { kind: 'list' } | { kind: 'new' } | { kind: 'edit'; id: string };

/** Area list with add / edit / delete, shown inside a sheet. */
export function AreasPanel({ onDone, startNew = false }: { onDone: () => void; startNew?: boolean }) {
  const project = useProject((s) => s.project)!;
  const currentAreaId = useProject((s) => s.currentAreaId);
  const { addArea, updateArea, deleteArea, selectArea } = useProject.getState();
  const [mode, setMode] = useState<Mode>(startNew ? { kind: 'new' } : { kind: 'list' });
  const [saved, setSaved] = useState('');

  if (mode.kind === 'new') {
    return (
      <AreaForm
        submitLabel={t('Terület létrehozása', 'Create area')}
        onCancel={() => setMode({ kind: 'list' })}
        onSubmit={({ freeShape, round, ...d }) => {
          if (!roomForArea()) return;
          const id = addArea({ ...d, round: round && !freeShape });
          track('area_created', { source: 'empty', shape: freeShape ? 'free' : round ? 'round' : 'rect' });
          if (freeShape) {
            useUi.getState().setTool('select');
            useUi.getState().setShapeEdit({ areaId: id, mode: 'draw', points: [], selected: null });
          }
          onDone();
        }}
      />
    );
  }
  if (mode.kind === 'edit') {
    const area = project.areas.find((a) => a.id === mode.id);
    if (area)
      return (
        <AreaForm
          initial={area}
          submitLabel={t('Mentés', 'Save')}
          onCancel={() => setMode({ kind: 'list' })}
          onSubmit={(d) => {
            updateArea(area.id, d);
            setMode({ kind: 'list' });
          }}
        />
      );
  }

  return (
    <div className="areas">
      {project.areas.length === 0 && (
        <p className="empty">{t('Még nincs területed. Hozz létre egyet, vagy indulj egy sablonból.', 'You have no area yet. Create one, or start from a template.')}</p>
      )}
      <ul className="area-list">
        {project.areas.map((a) => (
          <AreaCard
            key={a.id}
            a={a}
            current={a.id === currentAreaId}
            onOpen={() => {
              selectArea(a.id);
              onDone();
            }}
            onEdit={() => setMode({ kind: 'edit', id: a.id })}
            onShape={() => {
              selectArea(a.id);
              startShapeEdit(a);
              onDone();
            }}
            onLawn={() => {
              selectArea(a.id);
              startLawnEdit(a);
              onDone();
            }}
            onTemplate={(name) => {
              const tpl = saveAreaAsTemplate(a, name);
              setSaved(
                t(
                  `Sablon mentve: „${tpl.name}” (méret, alak, elemek, korlátok; növények nélkül). Új területnél és új projektnél is választható.`,
                  `Template saved: “${tpl.name}” (size, shape, elements, limits; no plants). Available for new areas and new projects.`,
                ),
              );
            }}
            onDelete={() => {
              if (
                confirm(t(`Biztosan törlöd a(z) „${localName(a.name)}” területet? Visszavonással visszahozható.`, `Delete the area “${localName(a.name)}”? Undo brings it back.`))
              )
                deleteArea(a.id);
            }}
          />
        ))}
      </ul>
      <div className="form-actions">
        <button type="button" className="btn btn-primary" onClick={() => setMode({ kind: 'new' })}>
          {t('+ Új terület', '+ New area')}
        </button>
      </div>
      {saved && (
        <p className="mono" role="status">
          {saved}
        </p>
      )}
      <h3 className="sub-h">{t('Sablonból', 'From a template')}</h3>
      <TemplateCards
        target="project"
        onDone={(id) => {
          selectArea(id);
          onDone();
        }}
      />
    </div>
  );
}

function AreaCard({
  a,
  current,
  onOpen,
  onEdit,
  onShape,
  onLawn,
  onTemplate,
  onDelete,
}: {
  a: Area;
  current: boolean;
  onOpen: () => void;
  onEdit: () => void;
  onShape: () => void;
  onLawn: () => void;
  onTemplate: (name: string) => void;
  onDelete: () => void;
}) {
  const [naming, setNaming] = useState(false);
  const c = a.constraints;
  const tags = [
    c.maxHeightCm != null && `max. ${c.maxHeightCm} cm`,
    c.maxTrees != null && t(`max. ${c.maxTrees} fa`, `max. ${c.maxTrees} trees`),
    a.soil && t(`talaj: ${SOIL_LABEL[a.soil]}`, `soil: ${SOIL_LABEL[a.soil]}`),
    a.kind && AREA_KIND_LABEL[a.kind],
    a.shape.kind === 'polygon' && t('szabad alak', 'free shape'),
    a.shape.kind === 'ellipse' && (a.widthCm === a.lengthCm ? t('kör alakú', 'round') : t('ellipszis alakú', 'oval')),
    c.noThorns && t('tüskementes', 'no thorns'),
    c.nonToxic && t('nem mérgező', 'non-toxic'),
    c.drip && t('csepegtető', 'drip irrigation'),
    c.mulchCover && t('agrotextil + mulcs', 'fabric + mulch'),
  ].filter(Boolean) as string[];
  return (
    <li className={`area-card${current ? ' is-current' : ''}`}>
      <button type="button" className="area-open" onClick={onOpen}>
        <b>{localName(a.name)}</b>
        <span className="mono">
          {a.widthCm} × {a.lengthCm} cm · {facingLabel(a)} · {sunLabel(a)}
          {a.sunUntil && t(` · napos ${a.sunUntil}`, ` · sun ${a.sunUntil}`)}
        </span>
      </button>
      {tags.length > 0 && (
        <ul className="chips">
          {tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      )}
      <div className="card-actions">
        <button type="button" className="btn btn-small" onClick={onEdit}>
          {t('Szerkesztés', 'Edit')}
        </button>
        <button type="button" className="btn btn-small" onClick={onShape}>
          {t('Alak szerkesztése', 'Edit shape')}
        </button>
        <button type="button" className="btn btn-small" onClick={onLawn}>
          {t('+ Gyepsáv', '+ Lawn strip')}
        </button>
        <button type="button" className="btn btn-small" aria-expanded={naming} onClick={() => setNaming((v) => !v)}>
          {t('Mentés sablonként', 'Save as template')}
        </button>
        <button type="button" className="btn btn-small btn-danger" onClick={onDelete}>
          {t('Törlés', 'Delete')}
        </button>
      </div>
      {naming && (
        <form
          className="template-name-form"
          onSubmit={(e) => {
            e.preventDefault();
            const name = String(new FormData(e.currentTarget).get('name') ?? '').trim();
            if (!name) return;
            onTemplate(name);
            setNaming(false);
          }}
        >
          <label className="field">
            <span>{t('A sablon neve', 'Template name')}</span>
            <input name="name" defaultValue={localName(a.name)} required autoFocus />
          </label>
          <small className="muted">{t('Méret, alak, elemek és korlátok kerülnek bele, növények nem.', 'Size, shape, elements and limits go in; plants do not.')}</small>
          <div className="form-actions form-actions-start">
            <button type="submit" className="btn btn-small btn-primary">
              {t('Sablon mentése', 'Save template')}
            </button>
            <button type="button" className="btn btn-small" onClick={() => setNaming(false)}>
              {t('Mégse', 'Cancel')}
            </button>
          </div>
        </form>
      )}
    </li>
  );
}
