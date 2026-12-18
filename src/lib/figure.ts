/* Dessins des outils, aux couleurs de l'app. Coordonnées en pouces, y vers le haut, sol à y = 0, s = pixels par pouce. */

/** Silhouette de l'icône How2Jump, vectorisée depuis assets/images/icon_no_alpha.png (1024 px). Bout de la main : y = 215. */
export const LOGO_BODY = 'M 353 216 C 324 226, 338 276, 416 448 C 461 544, 469 610, 450 704 C 439 753, 433 760, 329 838 C 297 862, 295 865, 295 882 C 295 913, 329 927, 354 908 C 358 905, 371 895, 384 886 C 443 844, 489 808, 500 797 C 508 788, 516 769, 536 715 C 540 703, 543 696, 544 696 C 544 696, 554 698, 564 700 C 575 702, 585 704, 587 705 C 591 705, 593 703, 559 743 C 523 785, 525 783, 525 794 C 525 822, 561 840, 580 822 C 590 812, 681 705, 683 701 C 687 690, 685 677, 679 668 C 672 659, 665 656, 636 646 C 621 642, 605 637, 600 635 L 591 632 590 613 C 588 581, 583 547, 579 531 C 577 527, 576 523, 577 523 C 577 523, 606 533, 644 547 C 681 561, 689 563, 695 564 C 723 566, 738 532, 717 515 C 710 509, 712 510, 559 454 C 513 438, 509 436, 515 436 C 547 436, 576 393, 566 360 C 546 294, 447 306, 447 374 C 447 402, 407 312, 390 246 C 384 222, 370 211, 353 216';
const HAND_Y = 215, FOOT_Y = 917, MID_X = 511;

/** Athlète du logo, bout des doigts exactement à la hauteur r. Le ballon n'est là que pour un dunk. */
export function jumper(r: number, s: number, ball = true): string {
  const k = (0.92 * r * s) / (FOOT_Y - HAND_Y);
  return `<g transform="translate(${(-MID_X * k).toFixed(2)} ${(-r * s - HAND_Y * k).toFixed(2)}) scale(${k.toFixed(4)})"><path d="${LOGO_BODY}"/>`
    + (ball ? '<g class="ball"><circle cx="402" cy="146" r="62"/><path d="M344 124C372 150 424 152 462 132M384 87C404 120 412 168 400 208M352 183C376 168 398 176 414 207M424 88C432 108 446 118 462 124"/></g>' : '') + '</g>';
}

const p = (pts: [number, number][], w: number, s: number) =>
  `<polyline points="${pts.map(([x, y]) => `${(x * s).toFixed(1)},${(-y * s).toFixed(1)}`).join(' ')}" stroke-width="${(w * s).toFixed(1)}"/>`;
const head = (h: number, s: number) => `<circle cx="0" cy="${(-h * 0.915 * s).toFixed(1)}" r="${(h * 0.085 * s).toFixed(1)}"/>`;
const LIMB = 0.082, TORSO = 0.17; // proportions du logo

/** Debout, un bras levé : taille h, bout des doigts à r. */
export function reachFigure(h: number, r: number, s: number): string {
  const w = h * LIMB;
  return p([[h * 0.044, h * 0.5], [h * 0.05, w / 2]], w, s) + p([[-h * 0.044, h * 0.5], [-h * 0.05, w / 2]], w, s)
    + p([[0, h * 0.72], [0, h * 0.53]], h * TORSO, s)
    + p([[h * 0.045, h * 0.76], [h * 0.14, h * 0.88], [h * 0.15, r - w / 2]], w, s)
    + p([[-h * 0.045, h * 0.765], [-h * 0.17, h * 0.63], [-h * 0.16, h * 0.49]], w, s) + head(h, s);
}
/** Debout, bras à l'horizontale. */
export function spanFigure(h: number, span: number, s: number): string {
  const w = h * LIMB;
  return p([[h * 0.044, h * 0.5], [h * 0.075, w / 2]], w, s) + p([[-h * 0.044, h * 0.5], [-h * 0.075, w / 2]], w, s)
    + p([[0, h * 0.72], [0, h * 0.53]], h * TORSO, s)
    + p([[-span / 2 + w / 2, h * 0.765], [span / 2 - w / 2, h * 0.765]], w, s) + head(h, s);
}
/** Panier vu de côté. ry : hauteur du cercle en pixels, floor : hauteur du sol. */
export function hoop(ry: number, floor: number): string {
  return `<path class="post" d="M292 ${floor}V${ry - 26}H266"/><path class="net" d="M210 ${ry}l7 34M254 ${ry}l-7 34M221 ${ry}l15 34M243 ${ry}l-15 34M214 ${ry + 18}h36"/><path class="board" d="M264 ${ry + 13}V${ry - 62}"/><path class="rim" d="M207 ${ry}H262"/>`;
}
/** Squat de profil, bras tendus devant : partie « Training ». Hauteur debout h. */
export function squatFigure(h: number, s: number): string {
  const w = h * LIMB, q = (pts: [number, number][], k = w) => p(pts.map(([x, y]) => [x * h, y * h] as [number, number]), k, s);
  return q([[0.1, 0.041], [-0.02, 0.041], [0.1, 0.27], [-0.17, 0.3]]) + q([[-0.12, 0.35], [-0.02, 0.53]], h * TORSO)
    + q([[0.02, 0.58], [0.27, 0.57]]) + `<circle cx="${(0.07 * h * s).toFixed(1)}" cy="${(-0.75 * h * s).toFixed(1)}" r="${(h * 0.085 * s).toFixed(1)}"/>`;
}
