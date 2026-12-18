import { FR_PAIRS } from './fr';
/* Langues du site : les 17 d'acne-track.com. Un fichier de textes par langue dans src/i18n/.
   Traduits : accueil et 4 outils. Les guides et les pages par taille n'existent qu'en anglais.
   L'app, elle, n'existe qu'en anglais et en français : les autres langues l'affichent (clé the_app_is_available_in). */
export const LANGS = ['en', 'fr', 'de', 'es', 'it', 'pt', 'nl', 'pl', 'sv', 'da', 'nb', 'fi', 'cs', 'ro', 'el', 'he', 'ko'] as const;
export type Lang = (typeof LANGS)[number];
export const OTHER_LANGS = LANGS.filter((l) => l !== 'en');
export const APP_LANGS: readonly Lang[] = ['en', 'fr'];
export const RTL: readonly Lang[] = ['he'];
export const LANG_NAMES: Record<Lang, string> = {
  en: 'English', fr: 'Français', de: 'Deutsch', es: 'Español', it: 'Italiano', pt: 'Português', nl: 'Nederlands', pl: 'Polski', sv: 'Svenska',
  da: 'Dansk', nb: 'Norsk', fi: 'Suomi', cs: 'Čeština', ro: 'Română', el: 'Ελληνικά', he: 'עברית', ko: '한국어',
};
export const OG_LOCALE: Record<Lang, string> = {
  en: 'en_US', fr: 'fr_FR', de: 'de_DE', es: 'es_ES', it: 'it_IT', pt: 'pt_BR', nl: 'nl_NL', pl: 'pl_PL', sv: 'sv_SE',
  da: 'da_DK', nb: 'nb_NO', fi: 'fi_FI', cs: 'cs_CZ', ro: 'ro_RO', el: 'el_GR', he: 'he_IL', ko: 'ko_KR',
};
export const TOOL_KEYS = ['dunk', 'jump', 'reach', 'span'] as const;
export type ToolKey = (typeof TOOL_KEYS)[number];
const EN_URL: Record<ToolKey, string> = { dunk: '/tools/dunk-calculator/', jump: '/tools/vertical-jump-calculator/', reach: '/standing-reach/', span: '/wingspan/' };
const S = (dunk: string, jump: string, reach: string, span: string) => ({ dunk, jump, reach, span });
/** Adresses traduites. Ne pas les changer une fois en ligne. Grec, hébreu et coréen gardent l'anglais, comme sur acne-track.com. */
export const SLUGS: Record<Exclude<Lang, 'en'>, Record<ToolKey, string>> = {
  fr: S('calculateur-dunk', 'calculateur-detente', 'allonge-debout', 'envergure'),
  de: S('dunk-rechner', 'sprungkraft-rechner', 'reichhoehe', 'armspannweite'),
  es: S('calculadora-de-mates', 'calculadora-de-salto-vertical', 'alcance-de-pie', 'envergadura'),
  it: S('calcolatore-schiacciata', 'calcolatore-elevazione', 'reach-da-fermo', 'apertura-alare'),
  pt: S('calculadora-de-enterrada', 'calculadora-de-impulsao-vertical', 'alcance-em-pe', 'envergadura'),
  nl: S('dunk-calculator', 'verticale-sprong-calculator', 'reikhoogte', 'spanwijdte'),
  pl: S('kalkulator-wsadu', 'kalkulator-wyskoku', 'zasieg-stojac', 'rozpietosc-ramion'),
  sv: S('dunkkalkylator', 'hopphojd-kalkylator', 'staende-rackhojd', 'armspann'),
  da: S('dunkberegner', 'hophoejde-beregner', 'staaende-raekkehoejde', 'vingefang'),
  nb: S('dunkkalkulator', 'spenst-kalkulator', 'staende-rekkehoyde', 'vingespenn'),
  fi: S('donkkilaskuri', 'hyppykorkeuslaskuri', 'ulottuvuus', 'siipivali'),
  cs: S('kalkulacka-smece', 'kalkulacka-vyskoku', 'dosah-ve-stoje', 'rozpeti-pazi'),
  ro: S('calculator-slam-dunk', 'calculator-detenta', 'alonja-verticala', 'anvergura-bratelor'),
  el: S('dunk-calculator', 'vertical-jump-calculator', 'standing-reach', 'wingspan'),
  he: S('dunk-calculator', 'vertical-jump-calculator', 'standing-reach', 'wingspan'),
  ko: S('dunk-calculator', 'vertical-jump-calculator', 'standing-reach', 'wingspan'),
};
export const langOf = (path: string): Lang => { const l = path.split('/')[1] as Lang; return l !== 'en' && LANGS.includes(l) ? l : 'en'; };
export const homeUrl = (l: Lang) => (l === 'en' ? '/' : `/${l}/`);
export const toolUrl = (l: Lang, k: ToolKey) => (l === 'en' ? EN_URL[k] : `/${l}/${SLUGS[l][k]}/`);
const byLang = (f: (l: Lang) => string) => Object.fromEntries(LANGS.map((l) => [l, f(l)])) as Record<Lang, string>;
const GROUPS = [byLang(homeUrl), ...TOOL_KEYS.map((k) => byLang((l) => toolUrl(l, k)))];
/** La même page dans chaque langue, si elle est traduite. */
export const alternates = (path: string): Partial<Record<Lang, string>> | undefined => {
  const g = GROUPS.find((x) => x[langOf(path)] === path); if (g) return g;
  const p = FR_PAIRS.find((x) => x[0] === path || x[1] === path);
  return p && { en: p[0], fr: p[1] };
};
