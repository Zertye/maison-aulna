import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Un article = un fichier Markdown dans src/content/articles/fr/ ou /pl/.
// Le nom du fichier donne l'adresse de la page ; translationKey relie les deux langues.
const articles = defineCollection({
  loader: glob({ pattern: '{fr,pl}/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.enum(['produits', 'vins-accords', 'terroir', 'professionnels']),
    cover: z.string(),
    translationKey: z.string(),
    order: z.number().default(100),
    keyPoints: z.array(z.string()).default([]),
    faq: z.array(z.object({ question: z.string(), answer: z.string() })).default([]),
    collections: z.array(z.enum(['aperitif', 'la-table', 'douceurs', 'fromages', 'cave'])).default([]),
  }),
});

export const collections = { articles };
