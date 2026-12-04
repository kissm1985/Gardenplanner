// Release notes (docs/VALTOZASOK.md, docs/CHANGELOG.md), bundled and shown in the app, offline too.
import { useMemo } from 'react';
import notesEn from '../../docs/CHANGELOG.md?raw';
import notesHu from '../../docs/VALTOZASOK.md?raw';
import { getLang } from '../i18n';
import { markdownToHtml } from './markdown';

export function ReleaseNotes() {
  const html = useMemo(() => markdownToHtml(getLang() === 'en' ? notesEn : notesHu, (s) => s), []);
  return <div className="guide release-notes" dangerouslySetInnerHTML={{ __html: html }} />;
}
