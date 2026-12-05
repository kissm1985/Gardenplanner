// The project page (spec "Több követelmény" #1–3): one project's areas, and the only place to create areas: an empty
// one, from a template (built-in or own) or from an example plan. Opens from the project list on the start page.
import { lazy, Suspense, useState } from 'react';
import { t } from '../i18n';
import { localName } from '../i18n/names';
import { useProject } from '../store/projectStore';
import { useUi } from '../store/uiStore';
import { renameProject } from '../store/projects';
import { roomForArea } from './Locked';
import { TemplateCards } from './TemplateCards';

const AreaCards = lazy(() => import('./AreaCards').then((m) => ({ default: m.AreaCards })));
const ExamplePlans = lazy(() => import('./ExamplePlans').then((m) => ({ default: m.ExamplePlans })));
const ExampleSizeSheet = lazy(() => import('./ExampleSize').then((m) => ({ default: m.ExampleSizeSheet })));

export function ProjectPage({ onOpenArea }: { onOpenArea: (areaId: string) => void }) {
  const project = useProject((s) => s.project)!;
  const ui = useUi.getState();
  const [editing, setEditing] = useState(false);
  const [pickExample, setPickExample] = useState<string | null>(null);
  const [showExamples, setShowExamples] = useState(false);

  const newArea = () => {
    if (!roomForArea()) return;
    ui.setStartWithNewArea(true);
    ui.setHome(false);
  };

  return (
    <div className="project-page">
      <button type="button" className="btn btn-small project-back" onClick={() => ui.showProjects()}>
        ‹ {t('Projektek', 'Projects')}
      </button>
      <section className="home-block">
        {editing ? (
          <form
            className="home-project-edit"
            onSubmit={(e) => {
              e.preventDefault();
              void renameProject(project.id, String(new FormData(e.currentTarget).get('name') ?? ''));
              setEditing(false);
            }}
          >
            <input name="name" defaultValue={localName(project.name)} aria-label={t('Projekt neve', 'Project name')} autoFocus />
            <button type="submit" className="btn btn-small btn-primary">
              {t('Mentés', 'Save')}
            </button>
          </form>
        ) : (
          <h2 className="project-title">
            {localName(project.name)}{' '}
            <button type="button" className="btn btn-small" onClick={() => setEditing(true)}>
              {t('Átnevezés', 'Rename')}
            </button>
          </h2>
        )}
        <h3 className="sub-h">{t(`Területek (${project.areas.length})`, `Areas (${project.areas.length})`)}</h3>
        {project.areas.length ? (
          <Suspense fallback={<p className="mono muted">{t('Területek betöltése…', 'Loading areas…')}</p>}>
            <AreaCards project={project} onOpen={onOpenArea} />
          </Suspense>
        ) : (
          <p className="muted">
            {t(
              'Ebben a projektben még nincs terület. Hozz létre egyet, vagy indulj egy sablonból vagy példatervből.',
              'This project has no area yet. Create one, or start from a template or an example plan.',
            )}
          </p>
        )}
        <button type="button" className="tpl tpl-own" onClick={newArea}>
          <b>{t('+ Új terület', '+ New area')}</b>
          <small>
            {t(
              'Üres terület ebben a projektben: név, méret, fekvés, napsütés; téglalap, kör vagy a rajzon körberajzolt szabad alak.',
              'An empty area in this project: name, size, facing, sun; a rectangle, a circle or a free shape drawn on the plan.',
            )}
          </small>
        </button>
      </section>

      <section className="home-block">
        <h3 className="sub-h">{t('Új terület sablonból', 'New area from a template')}</h3>
        <TemplateCards target="project" onDone={onOpenArea} />
      </section>

      <section className="home-block">
        <h3 className="sub-h">{t('Új terület példatervből', 'New area from an example plan')}</h3>
        {showExamples ? (
          <Suspense fallback={<p className="mono muted">{t('Példatervek betöltése…', 'Loading examples…')}</p>}>
            <ExamplePlans
              onPick={(key) => {
                if (!roomForArea()) return;
                setPickExample(key);
              }}
            />
            <ExampleSizeSheet
              exampleKey={pickExample}
              onClose={() => setPickExample(null)}
              onAdd={async (key, size) => {
                const { addExampleArea } = await import('../store/exampleActions');
                const id = addExampleArea(key, size);
                if (id) onOpenArea(id);
              }}
            />
          </Suspense>
        ) : (
          <button type="button" className="btn btn-small" onClick={() => setShowExamples(true)}>
            {t('Példatervek mutatása ›', 'Show example plans ›')}
          </button>
        )}
      </section>
    </div>
  );
}
