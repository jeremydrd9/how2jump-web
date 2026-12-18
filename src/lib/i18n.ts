/* Textes traduits, côté build. Le navigateur reçoit les mêmes clés par src/components/Answer.astro. */
import { IOS, RATING, RATING_FR } from '../consts';
import { TOOL_KEYS, toolUrl, type Lang } from './lang';
type Dict = Record<string, string>;
const files = import.meta.glob<Dict>('../i18n/*.json', { eager: true, import: 'default' });
export const dict = (l: Lang): Dict => files[`../i18n/${l}.json`] ?? {};
export type Vars = Record<string, string | number>;
export const fill = (s: string, v: Vars = {}) => s.replace(/\{(\w+)\}/g, (m, k) => (k in v ? String(v[k]) : m));
/** Traducteur d'une langue. Une clé absente casse le build plutôt que d'afficher de l'anglais. */
export const tx = (l: Lang) => (key: string, v?: Vars) => {
  const s = dict(l)[key];
  if (s === undefined) throw new Error(`Texte manquant : ${key} (${l})`);
  return fill(s, v);
};
export const nf = (l: Lang, x: number, min = 0, max = Math.max(min, 1)) => x.toLocaleString(l, { minimumFractionDigits: min, maximumFractionDigits: max, useGrouping: false });
export const storeUrl = (l: Lang) => (l === 'en' ? IOS : l === 'fr' ? 'https://apps.apple.com/fr/app/id6755148059' : 'https://apps.apple.com/app/id6755148059');
/** Note de l'App Store : France pour le français, États-Unis ailleurs (les textes le précisent). */
export const rating = (l: Lang) => { const r = l === 'fr' ? RATING_FR : RATING; return { v: nf(l, r.value), n: r.count }; };
export const toolCards = (l: Lang) => { const t = tx(l); return TOOL_KEYS.map((k) => ({ key: k, t: t(`tool_${k}`), d: t(`tool_${k}_d`), u: toolUrl(l, k) })); };
