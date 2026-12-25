/* Pages françaises hors outils : guides traduits et pages par taille, en centimètres.
   Une page par taille anglaise (au pouce) ; l'adresse française porte la taille arrondie au cm. Ne plus changer ces adresses une fois en ligne. */
import { HEIGHTS, HEIGHTS_BODY, HEIGHTS_F, cm, heightUrl, heightUrlF, reachUrl, spanUrl } from './dunk';

/** Guides : adresse anglaise -> adresse française (fichiers src/content/guides-fr/). */
export const GUIDES_FR: Record<string, string> = {
  'best-exercises-to-jump-higher': 'meilleurs-exercices-pour-sauter-plus-haut',
  'can-grab-rim-but-cant-dunk': 'accrocher-le-cercle-mais-pas-dunker',
  'how-long-does-it-take-to-dunk': 'combien-de-temps-pour-dunker',
  'how-tall-do-you-have-to-be-to-dunk': 'quelle-taille-pour-dunker',
  'how-to-dunk-if-youre-short': 'dunker-quand-on-est-petit',
  'how-to-jump-higher-at-home': 'sauter-plus-haut-a-la-maison',
  'how-to-jump-higher-for-basketball': 'sauter-plus-haut-au-basket',
  'how-to-jump-higher-for-volleyball': 'sauter-plus-haut-au-volley',
  'how-to-measure-standing-reach': 'mesurer-son-allonge-debout',
  'how-to-measure-vertical-jump-at-home': 'mesurer-sa-detente-verticale',
  'running-vertical-vs-standing-vertical': 'detente-avec-elan-ou-sans-elan',
  'vertical-jump-cues': 'detente-verticale-a-quoi-penser',
  'what-is-a-good-vertical-jump': 'bonne-detente-verticale',
};
export const guideUrlFr = (enSlug: string) => `/fr/guides/${GUIDES_FR[enSlug]}/`;

/** 70 (pouces) -> « 178-cm ». */
export const cmSlug = (h: number) => `${cm(h)}-cm`;
/** 70 -> « 1,78 m ». */
export const mLabel = (h: number) => (cm(h) / 100).toFixed(2).replace('.', ',') + ' m';
/** Longueur en cm, ex. « 91 cm ». */
export const cmLabel = (inches: number) => `${cm(inches)} cm`;
export const frDunkUrl = (h: number) => `/fr/dunk/${cmSlug(h)}/`;
export const frDunkUrlF = (h: number) => `/fr/dunk/femmes/${cmSlug(h)}/`;
export const frReachUrl = (h: number) => (HEIGHTS_BODY.includes(h) ? `/fr/allonge-debout/${cmSlug(h)}/` : '/fr/allonge-debout/');
export const frSpanUrl = (h: number) => (HEIGHTS_BODY.includes(h) ? `/fr/envergure/${cmSlug(h)}/` : '/fr/envergure/');

/** Paires anglais / français, pour hreflang et le choix de la langue. */
export const FR_PAIRS: [string, string][] = [
  ['/guides/', '/fr/guides/'], ['/dunk/', '/fr/dunk/'],
  ...Object.keys(GUIDES_FR).map((s) => [`/guides/${s}/`, guideUrlFr(s)] as [string, string]),
  ...HEIGHTS.map((h) => [heightUrl(h), frDunkUrl(h)] as [string, string]),
  ...HEIGHTS_F.map((h) => [heightUrlF(h), frDunkUrlF(h)] as [string, string]),
  ...HEIGHTS_BODY.map((h) => [reachUrl(h), frReachUrl(h)] as [string, string]),
  ...HEIGHTS_BODY.map((h) => [spanUrl(h), frSpanUrl(h)] as [string, string]),
];
