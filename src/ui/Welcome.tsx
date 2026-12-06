import { lazy, Suspense, useEffect, useState } from 'react';
import { ConsentBanner } from './ConsentBanner';
import { roomForProject } from './Locked';
import { ProjectPage } from './ProjectPage';
import { TemplateCards } from './TemplateCards';
import { AREA_TEMPLATES } from '../data/templates';
import { getLang, setLang, t } from '../i18n';
import { localName } from '../i18n/names';
import { activeVariant, useProject } from '../store/projectStore';
import { useUi } from '../store/uiStore';
import { duplicateProject, newProject, nextProjectName, openProject, removeProject, renameProject, useProjects } from '../store/projects';
import type { ProjectMeta } from '../store/persist';
import { AUTHOR, copyrightLine } from './About';

import { Logo } from './Logo';
import { BackupReminder } from './app/bars';
import { toggleTheme, useTheme } from './theme';
import { WhatsNew } from './WhatsNew';

// The example plans (data and thumbnails) load right after the start page.
const ExamplePlans = lazy(() => import('./ExamplePlans').then((m) => ({ default: m.ExamplePlans })));
const ExampleSizeSheet = lazy(() => import('./ExampleSize').then((m) => ({ default: m.ExampleSizeSheet })));
const ReleaseNotes = lazy(() => import('./ReleaseNotes').then((m) => ({ default: m.ReleaseNotes })));
const LegalPanel = lazy(() => import('./LegalPanel').then((m) => ({ default: m.LegalPanel })));

const plants = (n: number) => t(`${n} tő`, `${n} plants`);

/** "today", "yesterday", "3 days ago", or the date. */
export function ago(ms: number, now = Date.now()): string {
  const days = Math.floor((new Date(now).setHours(0, 0, 0, 0) - new Date(ms).setHours(0, 0, 0, 0)) / 86400000);
  if (days <= 0) return t('ma', 'today');
  if (days === 1) return t('tegnap', 'yesterday');
  if (days < 14) return t(`${days} napja`, `${days} days ago`);
  return new Date(ms).toLocaleDateString(getLang() === 'en' ? 'en-GB' : 'hu-HU');
}

/**
 * Start page, on every launch and from the house icon (spec "Több követelmény" #1, #11): three separate blocks –
 * the projects (with "Continue"), the example plans and the templates. Areas are not listed or created here: a
 * project opens its own page (ProjectPage), where its areas are.
 */
export function Welcome({ onHelp }: { onHelp: () => void }) {
  const project = useProject((s) => s.project);
  const [picked, setPicked] = useState<string[]>(AREA_TEMPLATES.map((tp) => tp.key));
  const [legalOpen, setLegalOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const toggle = (k: string) => setPicked((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]));
  const other = getLang() === 'hu' ? 'en' : 'hu';
  const { dark } = useTheme();
  const ui = useUi.getState();
  const st = useProject.getState();
  const open = (areaId: string) => {
    st.selectArea(areaId);
    ui.setHome(false);
  };
  const homeView = useUi((s) => s.homeView);
  /** "+ New project" first asks for the name (prefilled with the next free default); null = the form is closed. */
  const [newName, setNewName] = useState<string | null>(null);
  /** How the new project starts: '' = empty (its page opens), otherwise an area template (the planner opens on it). */
  const [startFrom, setStartFrom] = useState('');
  const askProjectName = () => {
    if (!roomForProject(useProjects.getState().list.length)) return;
    setStartFrom('');
    setNewName(nextProjectName());
  };
  const startProject = async (name: string) => {
    setNewName(null);
    await newProject(startFrom ? [startFrom] : [], name);
    const first = startFrom ? useProject.getState().project?.areas[0] : undefined;
    if (first) open(first.id);
    else ui.showProjectPage();
  };
  const projects = useProjects((s) => s.list);
  useEffect(() => {
    void useProjects.getState().refresh();
  }, []);
  const [allExamples, setAllExamples] = useState(false);
  const [pickExample, setPickExample] = useState<string | null>(null);
  const currentArea = project?.areas.find((a) => a.id === st.currentAreaId) ?? project?.areas[0];
  const returning = !!currentArea;

  return (
    <main className="welcome">
      <div className="welcome-top">
        <span />
        <span className="welcome-switches">
          <button type="button" className="btn btn-small welcome-help" onClick={onHelp} aria-label={t('Súgó: felhasználói útmutató', 'Help: user guide')}>
            ?
          </button>
          <button type="button" className="btn btn-small" onClick={toggleTheme} aria-label={dark ? t('Világos mód', 'Light mode') : t('Sötét mód', 'Dark mode')}>
            {dark ? '☀' : '☾'}
          </button>
          <button type="button" className="btn btn-small" onClick={() => setLang(other)} lang={other}>
            {other === 'en' ? 'English' : 'Magyar'}
          </button>
        </span>
      </div>
      <div className="welcome-brand">
        <Logo size={84} stacked tagline={t('KERTTERVEZŐ SZOFTVER', 'GARDEN DESIGN SOFTWARE')} />
        <p className="welcome-slogan">{t('Formáld az élő tereket.', 'Shape living spaces.')}</p>
      </div>
      {homeView !== 'project' && (
        <>
          <h1>{t('Tervezzük meg a kertet', "Let's plan the garden")}</h1>
          <p className="lead">
            {t(
              'Rajzold meg a területet, húzd rá a növényeket, és az app összeállítja a listát. Minden adat ezen a készüléken marad.',
              'Draw the area, drag the plants onto it, and the app puts the list together. All data stays on this device.',
            )}
          </p>
        </>
      )}

      <ConsentBanner />

      {homeView === 'project' && project ? (
        <ProjectPage onOpenArea={open} />
      ) : (
        <>
          {/* The same gentle backup reminder as in the planner (only when the plan has no recent backup). */}
          {returning && <BackupReminder />}
          <WhatsNew />
          {returning && currentArea && (
            // Not a project card: a shortcut back to the last area, above the blocks and styled apart (0.9.1).
            <button type="button" className="home-continue" onClick={() => open(currentArea.id)}>
              <span className="home-continue-icon" aria-hidden="true">
                ↩
              </span>
              <span className="home-continue-text">
                <b>
                  {t('Folytatás', 'Continue')}: {localName(project!.name)} › {localName(currentArea.name)}
                </b>
                <small className="mono">
                  {localName(activeVariant(currentArea).name)} · {plants(activeVariant(currentArea).items.reduce((n, it) => n + (it.kind === 'plant' ? 1 : it.count), 0))}
                  {projects.find((m) => m.id === project!.id) ? ` · ${ago(projects.find((m) => m.id === project!.id)!.updatedAt)}` : ''}
                </small>
              </span>
            </button>
          )}
          <section className="home-block home-block-projects" aria-labelledby="home-projects-h">
            <h2 className="sub-h" id="home-projects-h">
              {t('Projektjeid', 'Your projects')}
            </h2>
            {projects.length > 0 ? (
              <ProjectList list={projects} currentId={project?.id} onOpen={() => ui.showProjectPage()} />
            ) : (
              <p className="muted">
                {t(
                  'Még nincs projekted. Egy projekt a kerted: benne hozod létre a területeit (ágyások, sávok, előkert).',
                  'You have no project yet. A project is your garden: you create its areas (beds, strips, front garden) inside it.',
                )}
              </p>
            )}
            {newName == null ? (
              <button
                type="button"
                // With a Continue shortcut above, that is the main action; a new project is the secondary one.
                className={`btn ${returning && currentArea ? '' : 'btn-primary '}btn-small home-new-project`}
                onClick={askProjectName}
              >
                {t('+ Új projekt', '+ New project')}
              </button>
            ) : (
              <form
                className="home-new-project-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  void startProject(newName);
                }}
              >
                <label className="field">
                  <span>{t('Az új projekt neve', 'Name of the new project')}</span>
                  <input value={newName} onChange={(e) => setNewName(e.target.value)} autoFocus onFocus={(e) => e.target.select()} />
                </label>
                <label className="field">
                  <span>{t('Indulás', 'Start with')}</span>
                  <select value={startFrom} onChange={(e) => setStartFrom(e.target.value)}>
                    <option value="">{t('Üres projekt (területet utána adsz hozzá)', 'An empty project (add areas next)')}</option>
                    {AREA_TEMPLATES.map((tp) => (
                      <option key={tp.key} value={tp.key}>
                        {t('Sablon: ', 'Template: ')}
                        {tp.title}
                      </option>
                    ))}
                  </select>
                </label>
                <div className="form-actions">
                  <button type="button" className="btn btn-small" onClick={() => setNewName(null)}>
                    {t('Mégse', 'Cancel')}
                  </button>
                  <button type="submit" className="btn btn-small btn-primary">
                    {t('Projekt létrehozása', 'Create project')}
                  </button>
                </div>
              </form>
            )}
          </section>

          <section className="home-block home-block-examples" aria-labelledby="home-examples-h">
            <h2 className="sub-h" id="home-examples-h">
              {t('Példatervek', 'Example plans')}
            </h2>
            <p className="muted example-lead">
              {t(
                'Kész, beültetett tervek ötletnek. Koppints egyre: új projekt lesz belőle, és szabadon átalakíthatod.',
                'Finished, planted plans for inspiration. Tap one: it becomes a new project, and you can change anything.',
              )}
            </p>
            <Suspense fallback={<p className="mono muted">{t('Példatervek betöltése…', 'Loading examples…')}</p>}>
              <ExamplePlans
                strip={returning && !allExamples}
                onPick={(key) => {
                  if (!roomForProject(projects.length)) return;
                  setPickExample(key);
                }}
              />
              <ExampleSizeSheet
                exampleKey={pickExample}
                onClose={() => setPickExample(null)}
                onAdd={async (key, size) => {
                  const { addExampleArea } = await import('../store/exampleActions');
                  await newProject([]);
                  const id = addExampleArea(key, size);
                  const area = useProject.getState().project?.areas.find((a) => a.id === id);
                  if (area) useProject.getState().renameProject(localName(area.name));
                  if (id) open(id);
                }}
              />
            </Suspense>
            {returning && (
              <button type="button" className="btn btn-small example-all" onClick={() => setAllExamples((v) => !v)}>
                {allExamples ? t('Kevesebb példa', 'Fewer examples') : t('Összes példa ›', 'All examples ›')}
              </button>
            )}
          </section>

          <section className="home-block home-block-templates" aria-labelledby="home-templates-h">
            <h2 className="sub-h" id="home-templates-h">
              {t('Minták, sablonok', 'Templates')}
            </h2>
            <p className="muted example-lead">
              {t(
                'Üres területek kész méretekkel és elemekkel, növények nélkül. Koppints egyre: új projekt indul vele. Saját sablont a tervezőben, a Területek ablakban menthetsz.',
                'Empty areas with ready sizes and elements, no plants. Tap one to start a new project with it. Save your own templates in the planner, in the Areas window.',
              )}
            </p>
            {project ? (
              <TemplateCards target="newProject" onDone={open} />
            ) : (
              <>
                <div className="tpl-list">
                  {AREA_TEMPLATES.map((tp) => (
                    <label key={tp.key} className={`tpl tpl-check${picked.includes(tp.key) ? ' is-on' : ''}`}>
                      <input type="checkbox" checked={picked.includes(tp.key)} onChange={() => toggle(tp.key)} />
                      <b>{tp.title}</b>
                      <small>{tp.summary}</small>
                    </label>
                  ))}
                </div>
                <div className="form-actions">
                  <button
                    type="button"
                    className="btn btn-primary btn-wide"
                    disabled={!picked.length}
                    onClick={() => {
                      st.createProject(picked);
                      ui.setHome(false);
                    }}
                  >
                    {t('Kezdés a kiválasztott sablonokkal', 'Start with the chosen templates')}
                  </button>
                </div>
              </>
            )}
          </section>
        </>
      )}

      <p className="welcome-credit mono muted">
        {t('Készítette', 'Created by')} {AUTHOR} · {copyrightLine()}
      </p>
      <details className="welcome-legal" onToggle={(e) => setLegalOpen(e.currentTarget.open)}>
        <summary>{t('Felhasználási feltételek és adatvédelem', 'Terms of use and privacy')}</summary>
        {legalOpen && (
          <Suspense fallback={<p className="mono muted">{t('Betöltés…', 'Loading…')}</p>}>
            <LegalPanel />
          </Suspense>
        )}
      </details>
      <details className="welcome-legal welcome-version" onToggle={(e) => setNotesOpen(e.currentTarget.open)}>
        <summary>
          {t(`Verzió ${__APP_VERSION__}`, `Version ${__APP_VERSION__}`)} · {t('verziótörténet', 'release notes')}
        </summary>
        {notesOpen && (
          <Suspense fallback={<p className="mono muted">{t('Betöltés…', 'Loading…')}</p>}>
            <ReleaseNotes />
          </Suspense>
        )}
      </details>
    </main>
  );
}

/** The projects on this device: open (its page), rename, copy, delete. */
function ProjectList({ list, currentId, onOpen }: { list: ProjectMeta[]; currentId?: string; onOpen: () => void }) {
  const [menu, setMenu] = useState<string | null>(null);
  const [editing, setEditing] = useState<string | null>(null);
  return (
    <>
      <ul className="tpl-list home-projects">
        {list.map((m) => (
          <li key={m.id} className="home-project-row">
            {editing === m.id ? (
              <form
                className="home-project-edit"
                onSubmit={(e) => {
                  e.preventDefault();
                  const v = new FormData(e.currentTarget).get('name');
                  void renameProject(m.id, String(v ?? ''));
                  setEditing(null);
                }}
              >
                <input name="name" defaultValue={localName(m.name)} aria-label={t('Projekt neve', 'Project name')} autoFocus />
                <button type="submit" className="btn btn-small btn-primary">
                  {t('Mentés', 'Save')}
                </button>
              </form>
            ) : (
              <button
                type="button"
                className={`tpl home-project${m.id === currentId ? ' is-current' : ''}`}
                onClick={async () => {
                  if (await openProject(m.id)) onOpen();
                }}
              >
                <b>
                  {localName(m.name)}
                  {m.id === currentId ? t(' · megnyitva', ' · open') : ''}
                </b>
                <small>
                  {t(`${m.areas} terület`, `${m.areas} ${m.areas === 1 ? 'area' : 'areas'}`)} · {plants(m.plants)} · {ago(m.updatedAt)}
                </small>
              </button>
            )}
            <button
              type="button"
              className="icon-btn home-project-more"
              aria-label={t(`Műveletek: ${m.name}`, `Actions: ${m.name}`)}
              aria-expanded={menu === m.id}
              onClick={() => setMenu(menu === m.id ? null : m.id)}
            >
              ⋯
            </button>
            {menu === m.id && (
              <div className="home-project-menu">
                <button
                  type="button"
                  className="btn btn-small"
                  onClick={() => {
                    setEditing(m.id);
                    setMenu(null);
                  }}
                >
                  {t('Átnevezés', 'Rename')}
                </button>
                <button
                  type="button"
                  className="btn btn-small"
                  onClick={() => {
                    void duplicateProject(m.id, t('(másolat)', '(copy)'));
                    setMenu(null);
                  }}
                >
                  {t('Másolás', 'Duplicate')}
                </button>
                <button
                  type="button"
                  className="btn btn-small btn-danger"
                  onClick={() => {
                    if (
                      confirm(
                        t(
                          `Törlöd a(z) „${m.name}” projektet erről a készülékről? Ez nem vonható vissza.`,
                          `Delete the project “${m.name}” from this device? This cannot be undone.`,
                        ),
                      )
                    )
                      void removeProject(m.id);
                    setMenu(null);
                  }}
                >
                  {t('Törlés', 'Delete')}
                </button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
