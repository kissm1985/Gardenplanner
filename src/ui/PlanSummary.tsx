// The plan as text for screen readers (audit #31): the drawn plan cannot be read element by element,
// so the area's species and counts are listed here, hidden from view. The List tool has the full table.
import { useMemo } from 'react';
import { buildBom } from '../engine/bom';
import { t } from '../i18n';
import { localName } from '../i18n/names';
import { plantName } from '../model/plants';
import { selectCurrentArea, useProject } from '../store/projectStore';

export function PlanSummary() {
  const project = useProject((s) => s.project);
  const area = useProject(selectCurrentArea);
  const bom = useMemo(() => (project && area ? buildBom(project, [area.id], null, 'shown') : null), [project, area]);
  if (!area || !bom) return null;
  return (
    <section className="sr-only plan-summary" aria-labelledby="plan-summary-h">
      <h2 id="plan-summary-h">{t(`A terv szövegesen: ${localName(area.name)}`, `The plan as text: ${localName(area.name)}`)}</h2>
      <p>
        {bom.rows.length
          ? t(
              `${bom.planted} tő, ${bom.rows.length} faj, ${area.widthCm} × ${area.lengthCm} cm-es területen.`,
              `${bom.planted} plants, ${bom.rows.length} species, on a ${area.widthCm} × ${area.lengthCm} cm area.`,
            )
          : t('Még nincs növény a területen.', 'No plants in the area yet.')}
      </p>
      {bom.rows.length > 0 && (
        <ul>
          {bom.rows.map((r) => (
            <li key={r.plant.code}>{t(`${plantName(r.plant)}: ${r.planted} tő`, `${plantName(r.plant)}: ${r.planted}`)}</li>
          ))}
        </ul>
      )}
      <p>{t('A teljes lista a Lista eszközben van.', 'The full list is in the List tool.')}</p>
    </section>
  );
}
