/* Langues du site. L'app existe en anglais et en français, le site ne vise donc que ces deux langues. */
export type Lang = 'en' | 'fr';
export const langOf = (path: string): Lang => (path.startsWith('/fr/') ? 'fr' : 'en');
/** Pages qui existent dans les deux langues (anglais, français). */
export const PAIRS: [string, string][] = [
  ['/', '/fr/'],
  ['/tools/dunk-calculator/', '/fr/calculateur-dunk/'],
  ['/tools/vertical-jump-calculator/', '/fr/calculateur-detente/'],
  ['/standing-reach/', '/fr/allonge-debout/'],
  ['/wingspan/', '/fr/envergure/'],
];
export const alternates = (path: string) => PAIRS.find((x) => x.includes(path));
/** Page équivalente dans l'autre langue, sinon l'accueil de cette langue. */
export const otherLang = (path: string) => { const x = alternates(path), fr = langOf(path) === 'fr'; return x ? x[fr ? 0 : 1] : fr ? '/' : '/fr/'; };
