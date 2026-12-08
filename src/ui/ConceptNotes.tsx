// Why a concept plan may still show coloured symbols (View sheet): the season view, and plants without a drawing.
import { selectItems, useProject } from '../store/projectStore';
import { useUi } from '../store/uiStore';
import { t } from '../i18n';
import { plantsWithoutPictogram } from './pictograms';

/** Why a concept plan may still show symbols: the season view, and plants without a drawing. */
export function ConceptNotes() {
  const season = useUi((s) => s.tool === 'season');
  const items = useProject(selectItems);
  const plantDb = useProject((s) => s.project?.plantDb);
  const missing = plantsWithoutPictogram(items, plantDb ?? []);
  const names = missing.slice(0, 3).map((p) => p.nameHu);
  const more = missing.length - names.length;
  return (
    <>
      {season && (
        <p className="plan-style-note" role="note">
          {t(
            'Évszak nézetben a színes jelek látszanak, hogy a hónap színei kivehetők legyenek; a növényábrák a többi eszköznél jelennek meg.',
            'The season view shows the coloured symbols, so the month’s colours stay visible; the plant drawings appear with the other tools.',
          )}
        </p>
      )}
      {missing.length > 0 && (
        <p className="plan-style-note" role="note">
          {t(
            `${missing.length} növénynek nincs ábrája, ezek színes jellel látszanak: ${names.join(', ')}${more > 0 ? ` és még ${more}` : ''}. Ábrát a növény adatlapján, a Piktogram mezőben választhatsz.`,
            `${missing.length} ${missing.length === 1 ? 'plant has' : 'plants have'} no drawing and ${missing.length === 1 ? 'shows' : 'show'} as a coloured symbol: ${missing
              .slice(0, 3)
              .map((p) => p.nameEn ?? p.nameHu)
              .join(', ')}${more > 0 ? ` and ${more} more` : ''}. Pick a drawing in the plant’s Pictogram field.`,
          )}
        </p>
      )}
    </>
  );
}
