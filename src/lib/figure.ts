/* Silhouette des outils, dessinée en traits épais. Coordonnées en pouces, y vers le haut, pieds à y = 0. */
const p = (pts: [number, number][], w: number, s: number, cls = '') =>
  `<polyline class="${cls}" points="${pts.map(([x, y]) => `${(x * s).toFixed(1)},${(-y * s).toFixed(1)}`).join(' ')}" stroke-width="${(w * s).toFixed(1)}"/>`;

/** h : taille, r : hauteur du bout des doigts bras levé, air : jambes fléchies en l'air. */
export function reachFigure(h: number, r: number, s: number, air = false): string {
  const arm = h * 0.06, leg = h * 0.08;
  const foot = leg / 2;
  const legs = air
    ? p([[h * 0.03, h * 0.48], [h * 0.12, h * 0.3], [h * 0.05, h * 0.12]], leg, s) + p([[-h * 0.03, h * 0.48], [-h * 0.07, h * 0.24], [-h * 0.17, foot]], leg, s)
    : p([[h * 0.03, h * 0.48], [h * 0.05, foot]], leg, s) + p([[-h * 0.03, h * 0.48], [-h * 0.05, foot]], leg, s);
  return legs + p([[0, h * 0.75], [0, h * 0.52]], h * 0.14, s)
    + p([[h * 0.05, h * 0.78], [h * 0.11, h * 0.9], [h * 0.11, r - arm / 2]], arm, s)
    + p([[-h * 0.05, h * 0.78], [-h * 0.14, h * 0.64], [-h * 0.12, h * 0.5]], arm, s)
    + `<circle cx="0" cy="${(-h * 0.935 * s).toFixed(1)}" r="${(h * 0.065 * s).toFixed(1)}"/>`;
}
/** Bras à l'horizontale, pour l'envergure. */
export function spanFigure(h: number, span: number, s: number): string {
  const arm = h * 0.06, leg = h * 0.08;
  return p([[h * 0.03, h * 0.48], [h * 0.06, leg / 2]], leg, s) + p([[-h * 0.03, h * 0.48], [-h * 0.06, leg / 2]], leg, s)
    + p([[0, h * 0.75], [0, h * 0.52]], h * 0.14, s)
    + p([[-span / 2 + arm / 2, h * 0.79], [span / 2 - arm / 2, h * 0.79]], arm, s)
    + `<circle cx="0" cy="${(-h * 0.935 * s).toFixed(1)}" r="${(h * 0.065 * s).toFixed(1)}"/>`;
}
