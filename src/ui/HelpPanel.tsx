import { useEffect, useMemo, useRef, useState } from 'react';
import guideEn from '../../docs/GUIDE.md?raw';
import guideHu from '../../docs/UTMUTATO.md?raw';
import { getLang, t } from '../i18n';
import { markdownToHtml } from './markdown';
import { highlight, MIN_QUERY, searchGuide } from './helpSearch';

// Screenshots of the guide, bundled (and cached offline by the service worker).
const IMAGES = import.meta.glob(['../../docs/img/*.png', '../../docs/img/en/*.png'], { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const imageUrl = (src: string) => IMAGES[`../../docs/${src}`] ?? src;

/** How many matching chapters are listed above the guide (the rest are marked in the text). */
const SHOWN = 8;

/** The user guide inside the app; opens at `section` (a heading id) when given. Searchable since 0.13.0. */
export function HelpPanel({ section }: { section?: string }) {
  const md = getLang() === 'en' ? guideEn : guideHu;
  const html = useMemo(() => markdownToHtml(md, imageUrl), [md]);
  const ref = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState('');
  const q = query.trim();
  const active = q.length >= MIN_QUERY;
  const hits = useMemo(() => (active ? searchGuide(md, q) : []), [md, q, active]);

  const go = (id: string) => {
    const el = ref.current?.querySelector(`[id="${CSS.escape(id)}"]`);
    el?.scrollIntoView({ block: 'start' });
  };

  // The guide's HTML is set here (not by React), so the search marks can be added and removed.
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    root.innerHTML = html;
    if (active) highlight(root, q);
  }, [html, q, active]);

  useEffect(() => {
    if (section) requestAnimationFrame(() => go(section));
  }, [section]);

  return (
    <div className="help">
      <div className="help-search" role="search">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t('Keresés a súgóban…', 'Search the help…')}
          aria-label={t('Keresés a súgóban', 'Search the help')}
          enterKeyHint="search"
        />
      </div>
      {active && (
        <div className="help-results">
          <p role="status" className="help-status">
            {hits.length
              ? t(`${hits.length} fejezetben található.`, `Found in ${hits.length} ${hits.length === 1 ? 'chapter' : 'chapters'}.`)
              : t(`Nincs találat erre: „${q}”.`, `No results for “${q}”.`)}
          </p>
          {hits.length > 0 && (
            <ul aria-label={t('Találatok', 'Results')}>
              {hits.slice(0, SHOWN).map((h) => (
                <li key={h.id}>
                  <button type="button" onClick={() => go(h.id)}>
                    <b>{h.title}</b>
                    <span>{h.snippet}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          {hits.length > SHOWN && (
            <p className="help-more">{t(`További ${hits.length - SHOWN} fejezetben – a szövegben kiemelve.`, `${hits.length - SHOWN} more chapters – highlighted in the text.`)}</p>
          )}
        </div>
      )}
      <div
        ref={ref}
        className="guide"
        onClick={(e) => {
          // In-page links scroll within the sheet instead of changing the address.
          const a = (e.target as Element).closest('a[data-anchor]');
          if (!a) return;
          e.preventDefault();
          go(a.getAttribute('data-anchor')!);
        }}
      />
    </div>
  );
}
