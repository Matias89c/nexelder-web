import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// src/content/articles/<lang>/<slug>.md ; `key` ties the translations of one article together.
const articles = defineCollection({
  loader: glob({ base: './src/content/articles', pattern: '*/*.md' }),
  schema: z.object({
    key: z.string(),
    title: z.string().max(58), // the page <title> adds " · NexElder"
    description: z.string().min(70).max(170),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    category: z.enum(['phone', 'safety', 'care', 'wellbeing', 'leisure', 'guide']),
    shot: z.enum(['inicio', 'apps', 'juegos', 'calendario', 'radio']).default('inicio'),
  }),
});

export const collections = { articles };
