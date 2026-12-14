/* Pôles des guides : menu du haut, page /guides/ et fil d'Ariane. Les images sont dans public/assets/topics/. */
export type Topic = 'dunk' | 'training' | 'technique' | 'measure';
export const TOPICS: Record<Topic, { name: string; menu: string; blurb: string; image: string; alt: string }> = {
  dunk: { name: 'Dunking', menu: 'Dunk guides', blurb: 'What it takes to dunk at your height, and how long it takes.', image: '/assets/topics/dunk.webp', alt: 'A player dunking on an outdoor hoop' },
  training: { name: 'Training', menu: 'Training guides', blurb: 'Exercises and programs that raise your vertical, from the studies.', image: '/assets/topics/training.webp', alt: 'An athlete doing a box jump in a gym' },
  technique: { name: 'Technique', menu: 'Technique guides', blurb: 'Approach, takeoff and arm swing: the part of the jump you can fix fastest.', image: '/assets/topics/technique.webp', alt: 'A player taking the last steps of a running approach' },
  measure: { name: 'Measure and benchmarks', menu: 'Measure your jump', blurb: 'How to measure your vertical and what counts as a good one.', image: '/assets/topics/measure.webp', alt: 'An athlete touching a vertical jump measuring device' },
};
export const TOPIC_ORDER: Topic[] = ['dunk', 'training', 'technique', 'measure'];
