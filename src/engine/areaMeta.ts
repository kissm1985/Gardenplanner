// Area labels that name their value ("Fekvés: dél", "Napsütés: egész nap"), for the top bar, lists and print.
import { t } from '../i18n';
import { ORIENTATION_LABEL, type Area, type SunNeed } from '../model/types';
import { areaSunLevel } from './rules';

/** The derived sun level as an area property (a plant's "nap" reads "egész nap" for a place). */
export const AREA_SUN_LABEL = (s: SunNeed): string => ({ sun: t('egész nap', 'full sun'), part: t('félárnyék', 'part shade'), shade: t('árnyék', 'shade') })[s];

export const facingLabel = (a: Area) => `${t('Fekvés', 'Facing')}: ${ORIENTATION_LABEL[a.orientation]}`;

/** The sun as typed ("13:00-ig"), else the level derived from the facing. */
export const sunLabel = (a: Area) => `${t('Napsütés', 'Sun')}: ${a.sunUntil.trim() || AREA_SUN_LABEL(areaSunLevel(a))}`;
