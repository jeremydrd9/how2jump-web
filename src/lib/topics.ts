/* Pôles des guides : menu du haut, page /guides/ et fil d'Ariane. Visuels aux couleurs de l'app dans public/assets/topics/. */
export type Topic = 'technique' | 'physical' | 'mental';
export const TOPICS: Record<Topic, { name: string; blurb: string; image: string; alt: string }> = {
  technique: { name: 'Technique', blurb: 'Approach, takeoff, arm swing: how you turn the jump you have into height.', image: '/assets/topics/technique.webp', alt: 'How2Jump technique pillars: approach and footwork, jump mechanics, arms and timing, common mistakes' },
  physical: { name: 'Physical', blurb: 'Strength, power, training plans, and the numbers that tell you where you stand.', image: '/assets/topics/physical.webp', alt: 'How2Jump 60-day jump program, week by week schedule' },
  mental: { name: 'Mental', blurb: 'What you focus on during the jump, and how to stay consistent with training.', image: '/assets/topics/mental.webp', alt: 'An external focus cue, reach for the rim, compared with an internal cue, extend your knees' },
};
export const TOPIC_ORDER: Topic[] = ['technique', 'physical', 'mental'];

/* Outils interactifs et pages de données. */
export const TOOLS = [
  { t: 'Dunk calculator', d: 'Set your height and vertical, watch your gap to the rim.', u: '/tools/dunk-calculator/' },
  { t: 'Vertical jump calculator', d: 'Wall test or slow motion video: get your number and compare it.', u: '/tools/vertical-jump-calculator/' },
  { t: 'Standing reach calculator', d: 'Estimate your reach from your height and wingspan, with the chart by height.', u: '/standing-reach/' },
  { t: 'Wingspan and ape index', d: 'Compare your arms with people your height.', u: '/wingspan/' },
  { t: 'Can I dunk at my height?', d: 'Vertical needed to dunk, from 4\'11 to 6\'6, men and women.', u: '/dunk/' },
];
export const TOOLS_FR = [
  { t: 'Calculateur de dunk', d: 'Règle ta taille et ta détente, vois ce qu\'il te manque.', u: '/fr/calculateur-dunk/' },
  { t: 'Calculateur de détente', d: 'Test au mur ou vidéo ralentie : ton chiffre, et où tu te situes.', u: '/fr/calculateur-detente/' },
  { t: 'Allonge debout', d: 'Estime ton allonge avec ta taille et ton envergure.', u: '/fr/allonge-debout/' },
  { t: 'Envergure et ape index', d: 'Compare tes bras à ceux des gens de ta taille.', u: '/fr/envergure/' },
];
