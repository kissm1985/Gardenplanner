// Templates (built-in and own) as cards: on the start page each one starts a new project, on the project page it adds a
// new area to the project. Own templates can be renamed and deleted here.
import { useState } from 'react';
import { AREA_TEMPLATES } from '../data/templates';
import { t } from '../i18n';
import { localName } from '../i18n/names';
import { areaFromTemplate, deleteUserTemplate, renameUserTemplate, useUserTemplates, type UserTemplate } from '../model/userTemplates';
import { useProject } from '../store/projectStore';
import { newProject, useProjects } from '../store/projects';
import { roomForArea, roomForProject } from './Locked';

const summaryOf = (tp: UserTemplate) =>
  `${tp.widthCm} × ${tp.lengthCm} cm · ${tp.fixtures.length ? t(`${tp.fixtures.length} elem`, `${tp.fixtures.length} elements`) : t('elemek nélkül', 'no elements')}`;

export function TemplateCards({ target, onDone }: { target: 'newProject' | 'project'; onDone: (areaId: string) => void }) {
  const own = useUserTemplates();
  const [menu, setMenu] = useState<string | null>(null);
  const [editing, setEditing] = useState<string | null>(null);
  const st = useProject.getState;

  const pickBuiltIn = async (key: string) => {
    if (target === 'project') {
      if (!roomForArea()) return;
      const id = st().addTemplateArea(key);
      if (id) onDone(id);
      return;
    }
    if (!roomForProject(useProjects.getState().list.length)) return;
    await newProject([key]);
    const id = st().project?.areas[0]?.id;
    if (id) onDone(id);
  };
  const pickOwn = async (tp: UserTemplate) => {
    if (target === 'project') {
      if (!roomForArea()) return;
    } else {
      if (!roomForProject(useProjects.getState().list.length)) return;
      await newProject([]);
    }
    onDone(st().addAreaWithPlants(areaFromTemplate(tp), []));
  };
  const plus = target === 'project' ? '+ ' : '';

  return (
    <div className="tpl-list template-cards">
      {AREA_TEMPLATES.map((tp) => (
        <button key={tp.key} type="button" className="tpl" onClick={() => void pickBuiltIn(tp.key)}>
          <b>
            {plus}
            {tp.title}
          </b>
          <small>{tp.summary}</small>
        </button>
      ))}
      {own.map((tp) => (
        <div key={tp.id} className="home-project-row template-own">
          {editing === tp.id ? (
            <form
              className="home-project-edit"
              onSubmit={(e) => {
                e.preventDefault();
                renameUserTemplate(tp.id, String(new FormData(e.currentTarget).get('name') ?? ''));
                setEditing(null);
              }}
            >
              <input name="name" defaultValue={localName(tp.name)} aria-label={t('Sablon neve', 'Template name')} autoFocus />
              <button type="submit" className="btn btn-small btn-primary">
                {t('Mentés', 'Save')}
              </button>
            </form>
          ) : (
            <button type="button" className="tpl" onClick={() => void pickOwn(tp)}>
              <b>
                {plus}
                {localName(tp.name)} <span className="tag">{t('saját', 'own')}</span>
              </b>
              <small>{summaryOf(tp)}</small>
            </button>
          )}
          <button
            type="button"
            className="icon-btn home-project-more"
            aria-label={t(`Sablon műveletei: ${tp.name}`, `Template actions: ${tp.name}`)}
            aria-expanded={menu === tp.id}
            onClick={() => setMenu(menu === tp.id ? null : tp.id)}
          >
            ⋯
          </button>
          {menu === tp.id && (
            <div className="home-project-menu">
              <button
                type="button"
                className="btn btn-small"
                onClick={() => {
                  setEditing(tp.id);
                  setMenu(null);
                }}
              >
                {t('Átnevezés', 'Rename')}
              </button>
              <button
                type="button"
                className="btn btn-small btn-danger"
                onClick={() => {
                  if (confirm(t(`Törlöd a(z) „${tp.name}” sablont? A belőle készült területek megmaradnak.`, `Delete the template “${tp.name}”? Areas made from it stay.`)))
                    deleteUserTemplate(tp.id);
                  setMenu(null);
                }}
              >
                {t('Törlés', 'Delete')}
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
