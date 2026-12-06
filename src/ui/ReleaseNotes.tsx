// Release notes (docs/VALTOZASOK.md, docs/CHANGELOG.md), bundled and shown in the app, offline too.
import { useMemo } from 'react';
import notesEn from '../../docs/CHANGELOG.md?raw';
import notesHu from '../../docs/VALTOZASOK.md?raw';
import { getLang } from '../i18n';
import { markdownToHtml } from './markdown';
import { latestSection } from './versionSeen';

/** All release notes, or only the newest version's section (the what's-new note after an update). */
export function ReleaseNotes({ latest = false }: { latest?: boolean }) {
  const html = useMemo(() => {
    const md = getLang() === 'en' ? notesEn : notesHu;
    return markdownToHtml(latest ? latestSection(md) : md, (s) => s);
  }, [latest]);
  return <div className="guide release-notes" dangerouslySetInnerHTML={{ __html: html }} />;
}
