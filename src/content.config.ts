import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/* Un fichier par guide : src/content/guides/<slug>.md (anglais seulement pour l'instant). */
const guides = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string().max(65),
    description: z.string().min(70).max(165),
    h1: z.string().optional(),
    lead: z.string(),
    summary: z.array(z.string().max(220)).min(3).max(6),
    published: z.coerce.date(),
    updated: z.coerce.date(),
    draft: z.boolean().default(false),
    sources: z.array(z.object({ title: z.string(), publisher: z.string(), url: z.string().url() })).min(2),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).min(3),
    related: z.array(z.string()).default([]),
    /* Pôle du guide, pour le menu et la page /guides/ : dunk, training (entraînement), technique, measure (mesures et repères). */
    topic: z.enum(['dunk', 'training', 'technique', 'measure']),
    /* Image d'en-tête facultative, chemin sous public/ (ex. /assets/guides/xxx.webp). */
    image: z.string().optional(),
  }),
});
/* Guides traduits en français : un fichier par guide, nom = adresse française. */
const guidesFr = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/guides-fr' }),
  schema: z.object({
    title: z.string().max(65),
    description: z.string().min(70).max(165),
    h1: z.string().optional(),
    lead: z.string(),
    summary: z.array(z.string().max(220)).min(3).max(6),
    published: z.coerce.date(),
    updated: z.coerce.date(),
    draft: z.boolean().default(false),
    sources: z.array(z.object({ title: z.string(), publisher: z.string(), url: z.string().url() })).min(2),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).min(3),
    related: z.array(z.string()).default([]),
    /* Pôle du guide, pour le menu et la page /guides/ : dunk, training (entraînement), technique, measure (mesures et repères). */
    /* Adresse du guide anglais d'origine (src/lib/fr.ts). */
    en: z.string(),
    topic: z.enum(['dunk', 'training', 'technique', 'measure']),
    /* Image d'en-tête facultative, chemin sous public/ (ex. /assets/guides/xxx.webp). */
    image: z.string().optional(),
  }),
});
export const collections = { guides, guidesFr };
