/* Calculs du calculateur de détente. Temps de vol : h = g t² / 8 (Bosco 1983).
   Repères ados : Calero-Morales 2024 (Équateur, 3 705 ados non entraînés, test de Sargent au mur), en cm.
   Repères NBA : Cui 2019, saut sans élan des joueurs draftés, Vertec, en cm. */
const G = 9.81;
export const flightToM = (t: number) => (G * t * t) / 8;
export const mToFlight = (m: number) => Math.sqrt((8 * m) / G);
/** Effet d'une image d'erreur sur la hauteur, en mètres. */
export const frameErrM = (t: number, fps: number) => flightToM(t + 1 / fps) - flightToM(t);

export const PCT = [5, 25, 50, 75, 95] as const;
export const TEENS: Record<string, { label: string; cm: number[] }> = {
  b13: { label: 'Boys 13 to 14', cm: [17, 23, 30, 37, 47] },
  b15: { label: 'Boys 15 to 16', cm: [20.2, 27.7, 39, 47, 57] },
  g13: { label: 'Girls 13 to 14', cm: [15, 22, 26, 32, 40] },
  g15: { label: 'Girls 15 to 16', cm: [15.2, 22.9, 28, 33, 42] },
};
export const NBA_CM = { low: 70.8, high: 76.5 };
