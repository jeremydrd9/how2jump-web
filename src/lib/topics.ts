/* Parties des guides : menu du haut, accueil, page /guides/ et fil d'Ariane. Illustration de chaque partie : public/assets/guides/<partie>.webp. */
export type Topic = 'dunk' | 'training' | 'technique' | 'measure';
export const TOPICS: Record<Topic, { name: string; blurb: string }> = {
  dunk: { name: 'Can you dunk?', blurb: 'Height, time and the last inches.' },
  training: { name: 'Training', blurb: 'Exercises and plans to jump higher.' },
  technique: { name: 'Technique and focus', blurb: 'The run-up, the takeoff, what to think about.' },
  measure: { name: 'Measure your jump', blurb: 'Get your number and see where you stand.' },
};
export const TOPIC_ORDER: Topic[] = ['dunk', 'training', 'technique', 'measure'];
/** « Titre court » d'une carte : première phrase de la description. */
export const firstSentence = (s: string) => s.match(/^.*?[a-z%)][.?](?= [A-Z]|$)/)?.[0] ?? s;

/* Outils interactifs et pages de données. */
export const TOOLS = [
  { t: 'Dunk calculator', d: 'Set your height and vertical, watch your gap to the rim.', u: '/tools/dunk-calculator/' },
  { t: 'Vertical jump calculator', d: 'Wall test or slow motion video: get your number and compare it.', u: '/tools/vertical-jump-calculator/' },
  { t: 'Standing reach calculator', d: 'Estimate your reach from your height and wingspan, with the chart by height.', u: '/standing-reach/' },
  { t: 'Wingspan and ape index', d: 'Compare your arms with people your height.', u: '/wingspan/' },
  { t: 'Can I dunk at my height?', d: 'Vertical needed to dunk, from 4\'11 to 6\'6, men and women.', u: '/dunk/' },
];

export const TOPICS_FR: Record<Topic, { name: string; blurb: string }> = {
  dunk: { name: 'Peux-tu dunker ?', blurb: 'La taille, le temps et les derniers centimètres.' },
  training: { name: 'Entraînement', blurb: 'Exercices et plans pour sauter plus haut.' },
  technique: { name: 'Technique et concentration', blurb: "La course d'élan, l'appel, à quoi penser." },
  measure: { name: 'Mesurer sa détente', blurb: 'Trouve ton chiffre et situe-toi.' },
};
