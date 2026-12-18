/* Calculs partagés par l'outil « Can I dunk? » et les pages générées par taille.
   Tout est en pouces en interne.

   Allonge debout estimée : régressions calculées le 9 déc 2026 sur les données publiques ANSUR II
   (US Army, 4 082 hommes et 1 986 femmes, https://www.openlab.psu.edu/ansur2/).
   ANSUR II ne mesure pas l'allonge debout. On l'estime par :
   taille + (overheadfingertipreachsitting - sittingheight), soit la taille plus la distance
   que les doigts atteignent au-dessus de la tête, bras levé, en position assise.
   `sd` est l'écart type des résidus, en mm. */
export type Sex = 'male' | 'female';

const MM = 25.4;
export const COEF: Record<Sex, { a: number; h: number; sd: number; a2: number; h2: number; s2: number; sd2: number; n: number }> = {
  male: { a: -153.3, h: 1.3768, sd: 44.5, a2: -171.5, h2: 0.7516, s2: 0.6153, sd2: 33.3, n: 4082 },
  female: { a: -189.1, h: 1.3943, sd: 40.4, a2: -154.0, h2: 0.8103, s2: 0.5517, sd2: 30.7, n: 1986 },
};

/** Hauteur du bord supérieur du cercle, règlement NBA (Rule No. 1, Section II) : 10 pieds. */
export const RIM_IN = 120;
/** Marge des doigts au-dessus du cercle retenue pour un dunk. Hypothèse de travail, pas une mesure. */
export const CLEAR_IN = 6;
/** Marge pour accrocher le cercle. Hypothèse de travail aussi (même valeur que le guide « can grab rim but can't dunk »). */
export const GRAB_IN = 2;

export function reachIn(heightIn: number, sex: Sex = 'male', spanIn?: number): number {
  const c = COEF[sex];
  const mm = spanIn ? c.a2 + c.h2 * heightIn * MM + c.s2 * spanIn * MM : c.a + c.h * heightIn * MM;
  return mm / MM;
}
/** Erreur type de l'estimation, en pouces. */
export function reachErrIn(sex: Sex = 'male', withSpan = false): number {
  return (withSpan ? COEF[sex].sd2 : COEF[sex].sd) / MM;
}
export function needIn(reach: number, rim = RIM_IN, clear = 0): number {
  return Math.max(0, rim + clear - reach);
}

export const r1 = (x: number) => Math.round(x * 10) / 10;
export const cm = (inches: number) => Math.round(inches * 2.54);
/** 70 -> 5'10" ; 90.3 -> 7'6.5" (arrondi au demi-pouce). */
export function ftIn(inches: number, half = false): string {
  const v = half ? Math.round(inches * 2) / 2 : Math.round(inches);
  const ft = Math.floor(v / 12);
  const rest = v - ft * 12;
  return `${ft}'${rest}"`;
}

/* Envergure moyenne selon la taille : régression ANSUR II (span ~ stature), calculée le 14 déc 2026. */
export const SPAN: Record<Sex, { a: number; h: number; sd: number }> = {
  male: { a: 29.44, h: 1.01623, sd: 48.06 },
  female: { a: -63.59, h: 1.05859, sd: 47.61 },
};
export function spanIn(heightIn: number, sex: Sex = 'male'): number {
  const c = SPAN[sex];
  return (c.a + c.h * heightIn * MM) / MM;
}
export const spanErrIn = (sex: Sex = 'male') => SPAN[sex].sd / MM;
/** Part (en %) des personnes de même taille à l'envergure plus courte, en supposant des écarts de loi normale. */
export function spanPct(span: number, heightIn: number, sex: Sex = 'male'): number {
  const z = (span - spanIn(heightIn, sex)) / spanErrIn(sex), t = 1 / (1 + 0.2316419 * Math.abs(z));
  const tail = Math.exp((-z * z) / 2) / Math.sqrt(2 * Math.PI) * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return 100 * (z >= 0 ? 1 - tail : tail);
}

/* Mesures réelles par taille (pouce le plus proche), ANSUR II : effectif, puis 10e percentile, médiane, 90e percentile.
   Seules les tailles avec au moins 15 personnes sont gardées (src/data/ansur-bins.json). */
import BINS from '../data/ansur-bins.json';
export interface Bin { n: number; span: [number, number, number]; reach: [number, number, number] }
export function bin(heightIn: number, sex: Sex = 'male'): Bin | undefined {
  return (BINS as Record<string, Record<string, Bin>>)[sex][String(heightIn)];
}

/* Familles de pages générées. */
export const PUBLISHED = '2026-12-09';
export const UPDATED = '2026-12-14';
/** Dunk, hommes : 5'5 à 6'2 publiés le 9 déc, 5'0 à 6'6 depuis le 14 déc. */
export const HEIGHTS = Array.from({ length: 19 }, (_, i) => 60 + i);
/** Dunk, femmes : 4'11 à 6'0. */
export const HEIGHTS_F = Array.from({ length: 14 }, (_, i) => 59 + i);
/** Allonge et envergure : 5'0 à 6'8. */
export const HEIGHTS_BODY = Array.from({ length: 21 }, (_, i) => 60 + i);
export const FIRST_BATCH = [65, 66, 67, 68, 69, 70, 71, 72, 73, 74];
export const heightSlug = (h: number) => `${Math.floor(h / 12)}-${h % 12}`;
export const heightLabel = (h: number) => `${Math.floor(h / 12)}'${h % 12}`;
export const heightUrl = (h: number) => `/dunk/${heightSlug(h)}/`;
export const heightUrlF = (h: number) => `/dunk/women/${heightSlug(h)}/`;
export const reachUrl = (h: number) => (HEIGHTS_BODY.includes(h) ? `/standing-reach/${heightSlug(h)}/` : '/standing-reach/');
export const spanUrl = (h: number) => (HEIGHTS_BODY.includes(h) ? `/wingspan/${heightSlug(h)}/` : '/wingspan/');
/** Hauteurs voisines pour le maillage : 2 en dessous, 2 au-dessus. */
export function around(list: number[], h: number, k = 2): number[] {
  const i = list.indexOf(h);
  return list.slice(Math.max(0, i - k), i).concat(list.slice(i + 1, i + 1 + k));
}
